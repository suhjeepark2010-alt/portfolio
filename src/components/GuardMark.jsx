// An épée guard seen from the front. Marks the active menu item.
export default function GuardMark({ className = "" }) {
  return (
    <svg viewBox="0 0 12 12" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M6 0a6 6 0 1 1 0 12A6 6 0 0 1 6 0Zm0 4.25a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5Z"
      />
    </svg>
  );
}
