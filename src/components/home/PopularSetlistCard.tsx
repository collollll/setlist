"use client";

import Link from "next/link";
import type { PopularSetlistCard } from "@/types/home";
import styles from "./PopularSetlistCard.module.css";

const PLACEHOLDER_IMAGE = "/images/artist-placeholder.svg";

export interface PopularSetlistCardProps {
  setlist: PopularSetlistCard;
}

export function PopularSetlistCardItem({ setlist }: PopularSetlistCardProps) {
  const backgroundImage = setlist.imageUrl ?? PLACEHOLDER_IMAGE;

  return (
    <Link
      href={`/setlist/${encodeURIComponent(setlist.id)}`}
      data-testid={`popular-setlist-card-${setlist.id}`}
      className={styles.card}
      style={{ backgroundImage: `url("${backgroundImage}")` }}
    >
      <div className={styles.overlay} aria-hidden="true" />
      <div className={styles.content}>
        <span className={styles.category}>{setlist.countryName.toUpperCase()}</span>
        <strong className={styles.title}>{setlist.artistName}</strong>
        <p className={styles.meta}>
          <span data-testid={`setlist-card-date-${setlist.id}`}>{setlist.eventDate}</span>
          {" · "}
          <span data-testid={`setlist-card-venue-${setlist.id}`}>{setlist.venueName}</span>
          {" · "}
          <span data-testid={`setlist-card-city-${setlist.id}`}>{setlist.cityName}</span>
        </p>
      </div>
    </Link>
  );
}
