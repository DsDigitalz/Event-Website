export default function Brand({ onClick }) {
  return (
    <a className="brand" href="#home" onClick={onClick} aria-label="Monks Event home">
      <svg
        className="brand-mark"
        viewBox="0 0 40 40"
        role="img"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="11" fill="#7041d9" />
        <path
          d="M9 29V14h4l7 8 7-8h4v15h-5v-8l-6 7-6-7v8z"
          fill="#f5c96b"
        />
        <circle cx="32" cy="9" r="2" fill="#f5c96b" />
      </svg>
      <span className="brand-wordmark">
        <strong>Monks</strong>
        <small>Event</small>
      </span>
    </a>
  );
}
