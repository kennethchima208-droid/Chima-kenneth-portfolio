// Simple CK monogram + wordmark.
export default function Logo() {
  return (
    <span className="logo">
      <svg className="logo__mark" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect width="36" height="36" rx="10" fill="#800000" />
        <path d="M19.2 13.2a7 7 0 1 0 0 9.6" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        <path
          d="M24 11v14M31 11l-7 7 7 7"
          stroke="#fff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="logo__text">CHIMA KENNETH</span>
    </span>
  );
}
