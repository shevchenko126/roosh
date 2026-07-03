export default function TelegramButton() {
  return (
    <a
      href="https://t.me/roosh_transfer"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Написати в Telegram"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-black border border-white/10 flex items-center justify-center shadow-lg hover:scale-110 hover:border-accent/40 transition-all duration-200"
    >
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path
          d="M21.8 3.1L2.4 10.7c-1.3.5-1.3 1.3-.2 1.6l4.9 1.5 1.9 5.8c.2.7.4.9 1 .9.4 0 .7-.2 1-.5l2.5-2.4 5 3.7c.9.5 1.6.2 1.8-.8l3.2-15.1c.4-1.4-.5-2-1.7-1.3z"
          fill="#f0dd61"
        />
      </svg>
    </a>
  );
}
