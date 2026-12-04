export default function HUD({ found, total, soundOn, onToggleSound }) {
  return (
    <div className="hud">
      <div className="hud-memories pixel-panel">
        BLAUWTJES: {found} / {total}
      </div>
      <button
        type="button"
        className="hud-sound pixel-panel"
        onClick={onToggleSound}
        aria-label={soundOn ? "Geluid uit" : "Geluid aan"}
        aria-pressed={!soundOn}
      >
        {soundOn ? "🔊" : "🔇"}
      </button>
    </div>
  );
}
