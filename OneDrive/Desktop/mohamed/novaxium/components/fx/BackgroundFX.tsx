export function BackgroundFX() {
  return (
    <div
      aria-hidden="true"
      className="bg-fx pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Layer 1: Aurora mesh — slow drifting gradient blobs */}
      <div className="bg-fx-aurora absolute inset-0" />

      {/* Layer 2: Dot grid — faint, masked to center */}
      <div className="bg-fx-grid absolute inset-0" />

      {/* Layer 3: Grain — noise texture for analog warmth */}
      <div className="bg-fx-grain absolute inset-0" />
    </div>
  );
}
