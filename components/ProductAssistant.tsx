"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPinIcon,
  MicIcon,
  PhoneIcon,
  SendIcon,
  SparkleChatIcon,
  VolumeIcon
} from "@/components/Icons";
import { useLanguage } from "@/components/LanguageProvider";
import { AssistantResponse, buildAssistantReply } from "@/data/assistant";
import { Product, formatPrice, getLocalizedProduct } from "@/data/products";
import { SHOWROOM_LOCATIONS } from "@/data/translations";

type ChatMessage = {
  id: string;
  role: "user" | "bot";
  text: string;
  speechText?: string;
  products?: Product[];
  showLocations?: boolean;
  showContacts?: boolean;
  suggestions?: string[];
};

type SpeechRecognitionResultEvent = {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
};

type SpeechRecognitionErrorEvent = {
  error?: string;
};

type SpeechRecognitionInstance = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

export default function ProductAssistant() {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [calloutVisible, setCalloutVisible] = useState(true);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [recognitionSupported, setRecognitionSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [micWarning, setMicWarning] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const idCounter = useRef(0);

  const nextId = () => {
    idCounter.current += 1;
    return `msg-${idCounter.current}`;
  };

  useEffect(() => {
    setSpeechSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    setRecognitionSupported(Boolean(win.SpeechRecognition || win.webkitSpeechRecognition));
  }, []);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }, []);

  const speakText = useCallback(
    (text: string, id: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      const synth = window.speechSynthesis;
      synth.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      const targetLang = lang === "hi" ? "hi-IN" : "en-IN";
      utterance.lang = targetLang;
      utterance.rate = lang === "hi" ? 0.96 : 1;

      const voices = synth.getVoices();
      const preferred =
        voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase()) ??
        voices.find((v) => v.lang.toLowerCase().startsWith(lang)) ??
        (lang === "en" ? voices.find((v) => v.lang.toLowerCase().startsWith("en")) : undefined);
      if (preferred) {
        utterance.voice = preferred;
      }

      utterance.onend = () => setSpeakingId((cur) => (cur === id ? null : cur));
      utterance.onerror = () => setSpeakingId((cur) => (cur === id ? null : cur));
      setSpeakingId(id);
      synth.speak(utterance);
    },
    [lang]
  );

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // Ignore stop errors.
      }
      recognitionRef.current = null;
    }
    setListening(false);
  }, []);

  useEffect(() => {
    return () => {
      stopSpeaking();
      stopListening();
    };
  }, [stopSpeaking, stopListening]);

  useEffect(() => {
    if (!open) {
      stopSpeaking();
      stopListening();
    }
  }, [open, stopSpeaking, stopListening]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  const submitQuery = useCallback(
    (queryText: string) => {
      const trimmed = queryText.trim();
      if (!trimmed) return;
      setMicWarning(null);

      const userId = nextId();
      const botId = nextId();
      const reply: AssistantResponse = buildAssistantReply(trimmed, lang);

      setMessages((prev) => [
        ...prev,
        { id: userId, role: "user", text: trimmed },
        {
          id: botId,
          role: "bot",
          text: reply.text,
          speechText: reply.speechText,
          products: reply.products,
          showLocations: reply.showLocations,
          showContacts: reply.showContacts,
          suggestions: reply.suggestions
        }
      ]);
      setInput("");

      if (voiceEnabled && speechSupported) {
        speakText(reply.speechText, botId);
      }
    },
    [lang, speechSupported, speakText, voiceEnabled]
  );

  const handleMicToggle = () => {
    if (listening) {
      stopListening();
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Ctor) return;

    stopSpeaking();
    setMicWarning(null);

    try {
      const recognition = new Ctor();
      recognition.lang = lang === "hi" ? "hi-IN" : "en-IN";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript ?? "";
        setListening(false);
        recognitionRef.current = null;
        if (transcript.trim()) {
          submitQuery(transcript);
        }
      };

      recognition.onerror = (event) => {
        setListening(false);
        recognitionRef.current = null;
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          setMicWarning(t.assistant.micDeniedHint);
        }
      };

      recognition.onend = () => {
        setListening(false);
        recognitionRef.current = null;
      };

      recognitionRef.current = recognition;
      setListening(true);
      recognition.start();
    } catch {
      setListening(false);
      setMicWarning(t.assistant.micDeniedHint);
    }
  };

  const toggleVoiceMode = () => {
    if (voiceEnabled) {
      stopSpeaking();
      setVoiceEnabled(false);
    } else {
      setVoiceEnabled(true);
    }
  };

  const handleListenButton = (id: string, text: string) => {
    if (speakingId === id) {
      stopSpeaking();
    } else {
      speakText(text, id);
    }
  };

  const welcomeMessage: ChatMessage = {
    id: "welcome",
    role: "bot",
    text: t.assistant.welcome,
    speechText: t.assistant.welcomeSpeech,
    suggestions: [...t.assistant.quickChips]
  };

  const displayedMessages = messages.length > 0 ? messages : [welcomeMessage];

  return (
    <>
      {open && (
        <section
          className="assistant-panel"
          role="dialog"
          aria-modal="false"
          aria-label={t.assistant.title}
        >
          <header className="assistant-header">
            <div className="assistant-brand">
              <Image src="/logo.png" alt="" width={36} height={36} />
              <div>
                <strong>{t.assistant.title}</strong>
                <span>{t.assistant.subtitle}</span>
              </div>
            </div>
            <div className="assistant-header-actions">
              {speechSupported && (
                <button
                  type="button"
                  className={`assistant-voice-toggle${voiceEnabled ? " is-on" : ""}`}
                  onClick={toggleVoiceMode}
                  aria-pressed={voiceEnabled}
                  title={voiceEnabled ? t.assistant.voiceOn : t.assistant.voiceOff}
                >
                  <VolumeIcon muted={!voiceEnabled} />
                  <span>{voiceEnabled ? t.assistant.voiceOn : t.assistant.voiceOff}</span>
                </button>
              )}
              <button
                type="button"
                className="assistant-close"
                onClick={() => setOpen(false)}
                aria-label={t.assistant.closeAria}
              >
                ×
              </button>
            </div>
          </header>

          <div className="assistant-messages">
            {displayedMessages.map((msg) => (
              <div key={msg.id} className={`assistant-msg is-${msg.role}`}>
                <div className="assistant-bubble">
                  <p>{msg.text}</p>
                  {msg.role === "bot" && speechSupported && msg.speechText && (
                    <button
                      type="button"
                      className={`assistant-listen-btn${speakingId === msg.id ? " is-playing" : ""}`}
                      onClick={() => handleListenButton(msg.id, msg.speechText!)}
                    >
                      <VolumeIcon muted={false} />
                      <span>
                        {speakingId === msg.id ? t.assistant.stopBtn : t.assistant.listenBtn}
                      </span>
                    </button>
                  )}
                </div>

                {msg.products && msg.products.length > 0 && (
                  <div className="assistant-products">
                    {msg.products.map((product) => {
                      const loc = getLocalizedProduct(product, lang);
                      const waMsg = encodeURIComponent(t.card.whatsappMsg(loc.name));
                      const prodSpeechId = `${msg.id}-${product.slug}`;
                      const prodSpeech =
                        lang === "en"
                          ? `${loc.name}, ${loc.material}, size ${loc.size ?? ""}, weight ${product.weight ?? ""}`
                          : `${loc.name}, मटेरियल ${loc.material}, साइज ${loc.size ?? ""}, वजन ${product.weight ?? ""}`;

                      return (
                        <article key={product.slug} className="assistant-product-card">
                          <Link
                            href={`/products/${product.slug}`}
                            className="assistant-product-thumb"
                            onClick={() => setOpen(false)}
                          >
                            <Image src={product.image} alt={loc.name} fill sizes="84px" />
                          </Link>
                          <div className="assistant-product-body">
                            <strong>{loc.name}</strong>
                            <span>
                              {loc.material}
                              {product.weight ? ` · ${product.weight}` : ""}
                            </span>
                            <small>
                              {loc.size}
                              {product.price !== undefined ? ` · ${formatPrice(product.price)}` : ""}
                            </small>
                            <div className="assistant-product-links">
                              <Link
                                href={`/products/${product.slug}`}
                                className="assistant-detail-link"
                                onClick={() => setOpen(false)}
                              >
                                {t.assistant.viewDetails}
                              </Link>
                              <a
                                href={`https://wa.me/919992342590?text=${waMsg}`}
                                target="_blank"
                                rel="noreferrer"
                                className="assistant-wa-link"
                              >
                                {t.assistant.whatsappBtn}
                              </a>
                              {speechSupported && (
                                <button
                                  type="button"
                                  className={`assistant-mini-speak${speakingId === prodSpeechId ? " is-playing" : ""}`}
                                  onClick={() => handleListenButton(prodSpeechId, prodSpeech)}
                                  aria-label={`${t.assistant.listenBtn}: ${loc.name}`}
                                >
                                  <VolumeIcon muted={false} />
                                </button>
                              )}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}

                {(msg.showLocations || msg.showContacts) && (
                  <div className="assistant-quick-actions">
                    {msg.showContacts &&
                      SHOWROOM_LOCATIONS.map((loc) => (
                        <a key={loc.id} href={loc.phoneHref} className="assistant-action-pill">
                          <PhoneIcon />
                          <span>
                            {loc.name[lang]} · {loc.phoneDisplay}
                          </span>
                        </a>
                      ))}
                    {msg.showLocations &&
                      SHOWROOM_LOCATIONS.map((loc) => (
                        <a
                          key={`${loc.id}-map`}
                          href={loc.mapUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="assistant-action-pill"
                        >
                          <MapPinIcon />
                          <span>
                            {loc.name[lang]} Maps ↗
                          </span>
                        </a>
                      ))}
                  </div>
                )}

                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="assistant-chips">
                    {msg.suggestions.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => submitQuery(chip)}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {(listening || micWarning) && (
            <p className={`assistant-mic-status${micWarning ? " is-warn" : ""}`} role="status">
              {micWarning ?? t.assistant.listeningHint}
            </p>
          )}

          <form
            className="assistant-form"
            onSubmit={(e) => {
              e.preventDefault();
              submitQuery(input);
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.assistant.inputPlaceholder}
              aria-label={t.assistant.inputAria}
            />
            {recognitionSupported && (
              <button
                type="button"
                className={`assistant-mic-btn${listening ? " is-listening" : ""}`}
                onClick={handleMicToggle}
                aria-label={listening ? t.assistant.micStopAria : t.assistant.micStartAria}
                aria-pressed={listening}
              >
                <MicIcon />
              </button>
            )}
            <button
              type="submit"
              className="assistant-send-btn"
              aria-label={t.assistant.sendAria}
              disabled={!input.trim()}
            >
              <SendIcon />
            </button>
          </form>
        </section>
      )}

      <div className="assistant-launcher-wrap">
        {!open && calloutVisible && (
          <div className="assistant-callout">
            <button
              type="button"
              className="assistant-callout-btn"
              onClick={() => {
                setCalloutVisible(false);
                setOpen(true);
              }}
            >
              <SparkleChatIcon />
              <span>{t.assistant.callout}</span>
            </button>
            <button
              type="button"
              className="assistant-callout-close"
              onClick={() => setCalloutVisible(false)}
              aria-label={t.assistant.dismissCallout}
            >
              ×
            </button>
          </div>
        )}

        <button
          type="button"
          className={`assistant-trigger${open ? " is-open" : ""}`}
          onClick={() => {
            setCalloutVisible(false);
            setOpen((prev) => !prev);
          }}
          aria-expanded={open}
          aria-label={t.assistant.triggerAria}
        >
          <Image src="/logo.png" alt="" width={24} height={24} className="assistant-trigger-logo" />
          <MicIcon />
          <span>{t.assistant.triggerLabel}</span>
        </button>
      </div>
    </>
  );
}
