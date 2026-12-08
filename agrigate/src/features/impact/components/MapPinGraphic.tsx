/** Map marker. `variant="head"` is the green head-office marker with the Agrigate clover. */
export function MapPinGraphic({ variant = "zone" }: { variant?: "zone" | "head" }) {
  const isHead = variant === "head";
  return (
    <svg viewBox="0 0 24 34" aria-hidden="true" focusable="false">
      <path
        d="M12 0C5.4 0 0 5.2 0 11.7 0 20.6 12 34 12 34s12-13.4 12-22.3C24 5.2 18.6 0 12 0z"
        fill={isHead ? "#3a7d32" : "#e53b3b"}
      />
      {isHead ? (
        <g fill="#fff">
          <circle cx="8.9" cy="8.6" r="3.2" />
          <circle cx="15.1" cy="8.6" r="3.2" />
          <circle cx="8.9" cy="14.8" r="3.2" />
          <circle cx="15.1" cy="14.8" r="3.2" />
          <circle cx="12" cy="11.7" r="1.7" fill="#3a7d32" />
        </g>
      ) : (
        <circle cx="12" cy="11.7" r="4.4" fill="#b3141a" />
      )}
    </svg>
  );
}
