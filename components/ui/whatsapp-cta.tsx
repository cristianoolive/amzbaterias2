"use client";

import Link from "next/link";
import { trackWhatsappClick } from "@/lib/track";

import { whatsappUrl } from "@/lib/content";

type WhatsappCtaProps = {
  label?: string;
  eventLabel: string;
  message?: string;
  className?: string;
};

export function WhatsappCta({
  label = "Pedir agora",
  eventLabel,
  message,
  className = "",
}: WhatsappCtaProps) {
  return (
    <Link
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`w-fit rounded-lg bg-green-secondary px-6 py-3 text-base font-semibold uppercase tracking-wide text-white transition-colors hover:bg-green-tertiary ${className}`}
      onClick={() =>
        trackWhatsappClick(eventLabel)
      }
    >
      {label}
    </Link>
  );
}
