import { sendGTMEvent } from "@next/third-parties/google";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

// Clique em qualquer botão de WhatsApp do site: avisa o Google Tag Manager
// (que repassa para Google Ads/Analytics) e o pixel do Meta, como "Contact".
export function trackWhatsappClick(label: string) {
  sendGTMEvent({
    event: "whatsapp_click",
    event_category: "engagement",
    event_label: label,
    value: 1,
    currency: "BRL",
  });

  window.fbq?.("track", "Contact", { content_name: label });
}
