"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Artist } from "@/types/search";
import styles from "./ArtistImageButton.module.css";

const PLACEHOLDER_IMAGE = "/images/artist-placeholder.svg";

export interface ArtistImageButtonProps {
  artist: Pick<Artist, "mbid" | "name" | "imageUrl">;
  onSelect?: (artist: Artist) => void;
  href?: string;
  variant?: "button" | "card";
  testIdPrefix?: string;
}

export function ArtistImageButton({
  artist,
  onSelect,
  href,
  variant = "button",
  testIdPrefix = "artist",
}: ArtistImageButtonProps) {
  const [imageSrc, setImageSrc] = useState(artist.imageUrl ?? PLACEHOLDER_IMAGE);

  useEffect(() => {
    if (artist.imageUrl) {
      setImageSrc(artist.imageUrl);
      return;
    }

    let cancelled = false;
    const params = new URLSearchParams({
      mbid: artist.mbid,
      name: artist.name,
    });

    fetch(`/api/artist-image?${params}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { imageUrl?: string } | null) => {
        if (!cancelled && data?.imageUrl) {
          setImageSrc(data.imageUrl);
        }
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, [artist.imageUrl, artist.mbid, artist.name]);

  const className = variant === "card" ? styles.card : styles.button;
  const imageClassName = variant === "card" ? styles.cardImage : styles.image;
  const nameClassName = variant === "card" ? styles.cardName : styles.name;

  const content = (
    <>
      <img
        data-testid={`${testIdPrefix}-image-${artist.mbid}`}
        className={imageClassName}
        src={imageSrc}
        alt={artist.name}
        width={80}
        height={80}
        onError={() => setImageSrc(PLACEHOLDER_IMAGE)}
      />
      <span data-testid={`${testIdPrefix}-name-${artist.mbid}`} className={nameClassName}>
        {artist.name}
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        data-testid={`${testIdPrefix}-card-${artist.mbid}`}
        className={className}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      data-testid={`${testIdPrefix}-button-${artist.mbid}`}
      className={className}
      onClick={() => onSelect?.(artist as Artist)}
    >
      {content}
    </button>
  );
}
