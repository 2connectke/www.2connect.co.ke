/** Opens WhatsApp with `text` typed in: to `phone`, or to a contact the reader picks. */
export const whatsappUrl = (text: string, phone = '') =>
    `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
