"use client";

import { useEffect, useRef } from "react";

import type { ServiceDefinition } from "@/engine/scene/types";
import { animatePopupIn } from "@/features/popup/popup.animations";
import { useWorldStore } from "@/store/worldStore";

interface ServicePopupProps {
  service: ServiceDefinition;
  onClose: () => void;
}

export function ServicePopup({ service, onClose }: ServicePopupProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useWorldStore((state) => state.prefersReducedMotion);

  useEffect(() => {
    if (!cardRef.current) {
      return;
    }

    animatePopupIn(cardRef.current, prefersReducedMotion);
  }, [prefersReducedMotion, service.id]);

  return (
    <div className="fixed inset-0 z-[120] flex items-end justify-center bg-black/55 p-4 md:items-center">
      <button
        aria-label="Close service details"
        className="absolute inset-0"
        onClick={onClose}
        type="button"
      />
      <article
        ref={cardRef}
        data-testid="service-popup"
        role="dialog"
        aria-modal="true"
        aria-label={service.title}
        className="relative z-[121] w-full max-w-xl rounded-sm border-2 border-[#2f3558] bg-[#f5f3ec] p-5 text-[#1f1733] shadow-[0_0_0_4px_rgba(27,31,48,0.3)]"
      >
        <div className="mb-3 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#6b5d85]">{service.category}</p>
            <h3 className="text-xl font-bold leading-tight">{service.title}</h3>
          </div>
          <button
            className="rounded-sm border border-[#2f3558] px-2 py-1 text-xs font-semibold hover:bg-[#2f3558] hover:text-[#f5f3ec]"
            onClick={onClose}
            type="button"
          >
            Close
          </button>
        </div>
        <p className="mb-4 text-sm leading-relaxed">{service.details}</p>
        <ul className="flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-sm border border-[#56447a] bg-[#e6def8] px-2 py-1 text-xs font-semibold"
            >
              {tag}
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}
