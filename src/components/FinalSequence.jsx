import { useEffect, useState } from "react";
import { surpriseConfig } from "../config/surpriseConfig.js";
import { audioManager } from "../engine/audio.js";
import Confetti from "./Confetti.jsx";

export default function FinalSequence() {
  const [index, setIndex] = useState(0);
  const [stage, setStage] = useState("lines");
  const lines = surpriseConfig.finalIntroLines;

  useEffect(() => {
    if (stage !== "lines") return undefined;
    function handleKey(e) {
      if (e.code !== "Space" && e.code !== "Enter") return;
      e.preventDefault();
      if (index < lines.length - 1) {
        setIndex((i) => i + 1);
      } else {
        setStage("message");
        audioManager.celebrate();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [stage, index, lines.length]);

  function handleLineClick() {
    if (index < lines.length - 1) {
      setIndex((i) => i + 1);
    } else {
      setStage("message");
      audioManager.celebrate();
    }
  }

  if (stage === "lines") {
    return (
      <div className="intro-sequence" onClick={handleLineClick}>
        <p className="intro-line">{lines[index]}</p>
        <p className="intro-prompt">▼ [SPATIE]</p>
      </div>
    );
  }

  return (
    <div className="final-sequence">
      <Confetti />
      <div className="final-content">
        <h1 className="final-heading">
          FIJNE SINTERKLAAS, {surpriseConfig.name.toUpperCase()}! 🎅
        </h1>
        <pre className="final-message">{surpriseConfig.finalMessage}</pre>
      </div>
    </div>
  );
}
