import { ReplenishmentRequest } from "../types";

export function formatWhatsAppMessage(request: ReplenishmentRequest): string {
  const { category, item, urgency, quantityScale, customQuantity, observation, responsible } = request;

  const emoji = urgency === "URGENTE" ? "🚨" : urgency === "MÉDIO" ? "⚠️" : "✅";
  
  let message = `*SOLICITAÇÃO DE REPOSIÇÃO - BUFFET*\n\n`;
  message += `${emoji} *URGÊNCIA:* ${urgency}\n\n`;
  message += `📂 *Categoria:* ${category?.name}\n`;
  message += `🍽️ *Item:* ${item}\n`;
  message += `📦 *Quantidade:* ${customQuantity || quantityScale}\n`;
  message += `👤 *Responsável:* ${responsible}\n`;
  
  if (observation) {
    message += `\n💬 *Obs:* ${observation}`;
  }

  return encodeURIComponent(message);
}

export function sendToWhatsApp(request: ReplenishmentRequest) {
  const formattedMessage = formatWhatsAppMessage(request);
  // Using a generic way to call WhatsApp, user can fill the number later if needed
  // Or we just provide the link to open WhatsApp
  window.open(`https://wa.me/?text=${formattedMessage}`, "_blank");
}
