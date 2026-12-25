import { WhatsAppIcon } from './BrandIcons';

const WHATSAPP_NUMBER = '918004856745';
const DEFAULT_MESSAGE = 'Hi Ashwani, I saw your portfolio and would like to connect!';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat with Ashwani on WhatsApp"
      title="Message me on WhatsApp"
    >
      <span className="whatsapp-float__tooltip" aria-hidden="true">
        Chat on WhatsApp
      </span>
      <span className="whatsapp-float__pulse" aria-hidden="true" />
      <WhatsAppIcon size={28} className="whatsapp-float__icon" />
    </a>
  );
}
