import { useCallback, useMemo, useState } from "react";
import GameCanvas from "./components/GameCanvas.jsx";
import DialogueBox from "./components/DialogueBox.jsx";
import HUD from "./components/HUD.jsx";
import TitleScreen from "./components/TitleScreen.jsx";
import IntroSequence from "./components/IntroSequence.jsx";
import FinalSequence from "./components/FinalSequence.jsx";
import TouchControls from "./components/TouchControls.jsx";
import { useGameState, SCREENS } from "./hooks/useGameState.js";
import { GIRLS, TOTAL_BLAUWTJES } from "./data/girls.js";
import { DIALOGUE } from "./data/dialogue.js";
import { SECRETS } from "./data/secrets.js";
import { FINAL_GIFT } from "./data/finalArea.js";
import { drawNoteIcon, drawHeartIcon, drawSignIcon, drawGiftIcon } from "./engine/renderer.js";
import { createProgress, withBlauwtje, withGiftRevealed, withSecretFound } from "./engine/progress.js";
import { audioManager } from "./engine/audio.js";
import "./styles/pixel-ui.css";

const SECRET_ICON_RENDERERS = {
  note: drawNoteIcon,
  heart: drawHeartIcon,
  sign: (ctx, sx, sy, size) => drawSignIcon(ctx, sx, sy, size),
};

export default function App() {
  const { screen, start, finishIntro, triggerFinal } = useGameState();
  const [nearby, setNearby] = useState(null);
  const [activeItem, setActiveItem] = useState(null);
  const [progress, setProgress] = useState(createProgress());
  const [soundOn, setSoundOn] = useState(true);

  const secretInteractables = useMemo(
    () =>
      SECRETS.map((s) => {
        const base = {
          id: s.id,
          tileX: s.tileX,
          tileY: s.tileY,
          dialogueId: s.dialogueId,
          blocking: s.blocking,
          isSecret: true,
        };
        if (s.kind === "icon") {
          const renderFn = SECRET_ICON_RENDERERS[s.icon];
          return { ...base, render: (ctx, sx, sy, size, t) => renderFn(ctx, sx, sy, size, t, s.tileX * 3 + s.tileY) };
        }
        return base;
      }),
    []
  );

  const finalGiftInteractable = useMemo(
    () => ({
      id: FINAL_GIFT.id,
      tileX: FINAL_GIFT.tileX,
      tileY: FINAL_GIFT.tileY,
      blocking: true,
      isFinalGift: true,
      render: (ctx, sx, sy, size, t) => drawGiftIcon(ctx, sx, sy, size, t, 7),
    }),
    []
  );

  const interactables = useMemo(
    () => [...GIRLS, ...secretInteractables, finalGiftInteractable],
    [secretInteractables, finalGiftInteractable]
  );

  const handleInteract = useCallback(
    (item) => {
      if (item.isFinalGift) {
        const unlocked = progress.blauwtjes.length >= FINAL_GIFT.requiresBlauwtjes;
        if (unlocked) {
          triggerFinal();
        } else {
          setActiveItem({ id: "final_gift_locked", dialogueId: "final_locked" });
        }
        return;
      }
      audioManager.interact();
      if (item.dialogueId) {
        setActiveItem(item);
      }
    },
    [progress.blauwtjes, triggerFinal]
  );

  const handleDialogueAdvance = useCallback(() => {
    setProgress((p) => {
      let next = p;
      if (activeItem?.giftId) next = withGiftRevealed(next, activeItem.giftId);
      if (activeItem?.isSecret) next = withSecretFound(next, activeItem.id);
      if (activeItem?.girlType && !activeItem?.isGuide) next = withBlauwtje(next, activeItem.id);
      return next;
    });
    if (activeItem?.girlType && !activeItem?.isGuide) {
      audioManager.rejection();
    }
    setActiveItem(null);
  }, [activeItem]);

  const activeDialogue = activeItem ? DIALOGUE[activeItem.dialogueId] : null;
  const inputDisabled = !!activeDialogue;

  if (screen === SCREENS.TITLE) {
    return <TitleScreen onStart={start} />;
  }

  if (screen === SCREENS.INTRO) {
    return <IntroSequence onComplete={finishIntro} />;
  }

  if (screen === SCREENS.FINAL) {
    return <FinalSequence />;
  }

  return (
    <div className="game-shell">
      <GameCanvas
        interactables={interactables}
        onInteract={handleInteract}
        onNearbyChange={setNearby}
        inputDisabled={inputDisabled}
      >
        <HUD
          found={progress.blauwtjes.length}
          total={TOTAL_BLAUWTJES}
          soundOn={soundOn}
          onToggleSound={() =>
            setSoundOn((s) => {
              const next = !s;
              audioManager.setEnabled(next);
              if (next) audioManager.menuBlip();
              return next;
            })
          }
        />
        {nearby && !inputDisabled && <div className="interact-prompt">[SPATIE] Praten</div>}
        {activeDialogue && <DialogueBox dialogue={activeDialogue} onAdvance={handleDialogueAdvance} />}
      </GameCanvas>
      <TouchControls />
    </div>
  );
}
