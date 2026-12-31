"use client";

import { useState } from "react";
import Image from "next/image";
import { LocateIcon, MapPinIcon, PhoneIcon, StarIcon } from "@/components/Icons";
import { useLanguage } from "@/components/LanguageProvider";
import { SHOWROOM_LOCATIONS } from "@/data/translations";

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
}

export default function LocationsSection() {
  const { lang, t } = useLanguage();
  const [detecting, setDetecting] = useState(false);
  const [distances, setDistances] = useState<Record<string, number> | null>(null);
  const [nearestId, setNearestId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleDetect = () => {
    setErrorMsg(null);
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      setErrorMsg(t.locations.errorUnavailable);
      return;
    }

    setDetecting(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nextDistances: Record<string, number> = {};
        let closestId = SHOWROOM_LOCATIONS[0].id;
        let minKm = Number.POSITIVE_INFINITY;

        for (const loc of SHOWROOM_LOCATIONS) {
          const km = haversineKm(pos.coords.latitude, pos.coords.longitude, loc.lat, loc.lng);
          nextDistances[loc.id] = km;
          if (km < minKm) {
            minKm = km;
            closestId = loc.id;
          }
        }

        setDistances(nextDistances);
        setNearestId(closestId);
        setDetecting(false);
      },
      (err) => {
        setDetecting(false);
        if (err.code === err.PERMISSION_DENIED) {
          setErrorMsg(t.locations.errorDenied);
        } else {
          setErrorMsg(t.locations.errorUnavailable);
        }
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  };

  const nearestLocation = nearestId
    ? SHOWROOM_LOCATIONS.find((loc) => loc.id === nearestId) ?? null
    : null;

  return (
    <section className="locations-section" id="locations">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{t.locations.eyebrow}</span>
          <h2>{t.locations.heading}</h2>
          <p>{t.locations.subtitle}</p>
        </div>

        <button
          type="button"
          className="button-primary locate-btn"
          onClick={handleDetect}
          disabled={detecting}
        >
          <LocateIcon />
          <span>{detecting ? t.locations.detectingBtn : t.locations.detectBtn}</span>
        </button>
      </div>

      {nearestLocation && distances && (
        <p className="location-status is-success" role="status" aria-live="polite">
          <MapPinIcon />
          <span>
            {t.locations.detectedMsg(nearestLocation.name[lang], distances[nearestLocation.id])}
          </span>
        </p>
      )}

      {errorMsg && (
        <p className="location-status is-error" role="status" aria-live="polite">
          {errorMsg}
        </p>
      )}

      <div className="location-grid">
        {SHOWROOM_LOCATIONS.map((loc) => {
          const isNearest = nearestId === loc.id;
          const km = distances?.[loc.id];
          return (
            <article
              key={loc.id}
              className={`location-card${isNearest ? " is-nearest" : ""}`}
            >
              <div className="location-map-wrap">
                <iframe
                  src={loc.embedUrl}
                  title={loc.name[lang]}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="location-map-overlay">
                  <span className="location-pin-pill">
                    <Image src="/logo.png" alt="" width={24} height={24} />
                    <span>{loc.name[lang]}</span>
                  </span>
                  {isNearest && (
                    <span className="location-nearest-pill">{t.locations.nearestBadge}</span>
                  )}
                </div>
                <a
                  href={loc.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="location-open-pill"
                >
                  {t.locations.openMaps}
                </a>
              </div>

              <div className="location-card-body">
                <div className="location-card-head">
                  <div>
                    <h3>{loc.name[lang]}</h3>
                    <p>{loc.region[lang]}</p>
                  </div>
                  {km !== undefined && (
                    <span className="location-distance-tag">
                      {t.locations.distanceAway(km)}
                    </span>
                  )}
                </div>

                <div className="location-card-actions">
                  <a
                    href={loc.directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="button-primary"
                  >
                    <MapPinIcon />
                    <span>{t.locations.directions}</span>
                  </a>
                  <a href={loc.phoneHref} className="button-secondary">
                    <PhoneIcon />
                    <span>{loc.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="review-banner">
        <div className="review-banner-copy">
          <span className="review-stars" aria-hidden="true">
            <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
          </span>
          <div>
            <strong>{t.locations.reviewTitle}</strong>
            <p>{t.locations.reviewSubtitle}</p>
          </div>
        </div>
        <div className="review-banner-actions">
          <a href={SHOWROOM_LOCATIONS[0].mapUrl} target="_blank" rel="noreferrer">
            {t.locations.reviewBranch1Btn}
          </a>
          <a href={SHOWROOM_LOCATIONS[1].mapUrl} target="_blank" rel="noreferrer">
            {t.locations.reviewBranch2Btn}
          </a>
        </div>
      </div>
    </section>
  );
}
