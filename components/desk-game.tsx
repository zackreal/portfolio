"use client";

import SectionTitle from "@/components/section-title";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { DeskGame as Engine, GAME_SECONDS, MAX_MISTAKES, TRAYS, type GameState } from "@/lib/desk-game";
import { useLang, useTheme } from "@/lib/preferences";
import { GameSound } from "@/lib/sound";
import { game } from "@/lib/ui-text";

const BEST_SCORE_KEY = "skor-terbaik";
const KEYS: Record<string, number> = { "1": 0, "2": 1, "3": 2, ArrowLeft: 0, ArrowDown: 1, ArrowRight: 2 };
const initialState: GameState = { score: 0, combo: 0, mistakes: 0, secondsLeft: GAME_SECONDS, isOver: false };

function readBest() {
  try {
    return Number(localStorage.getItem(BEST_SCORE_KEY)) || 0;
  } catch {
    return 0;
  }
}

function saveBest(score: number) {
  try {
    localStorage.setItem(BEST_SCORE_KEY, String(score));
  } catch {
    // Penyimpanan diblokir browser. Skor terbaik hanya berlaku di kunjungan ini.
  }
}

export default function DeskGame() {
  const { t } = useLang();
  const { theme } = useTheme();
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<Engine | null>(null);
  const sound = useRef<GameSound | null>(null);
  const [status, setStatus] = useState<"ready" | "playing" | "over">("ready");
  const [state, setState] = useState(initialState);
  const [best, setBest] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const target = canvas.current;
    if (!target) return;
    const audio = new GameSound();
    sound.current = audio;
    let sizes: ResizeObserver | undefined;
    let visibility: IntersectionObserver | undefined;
    let isGone = false;

    document.fonts.ready.then(() => {
      if (isGone) return;
      const instance = new Engine(target, {
        onChange: setState,
        onCorrect: (combo) => audio.correct(combo - 1),
        onWrong: () => audio.wrong(),
        onFinish: (result) => {
          audio.finish();
          const previous = readBest();
          if (result.score > previous) saveBest(result.score);
          setBest(Math.max(previous, result.score));
          setStatus("over");
        },
      });
      engine.current = instance;
      sizes = new ResizeObserver(() => instance.resize());
      sizes.observe(target);
      visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? instance.resume() : instance.stop()));
      visibility.observe(target);
    });

    return () => {
      isGone = true;
      sizes?.disconnect();
      visibility?.disconnect();
      engine.current?.stop();
      audio.close();
    };
  }, []);

  useEffect(() => engine.current?.setTheme(), [theme]);

  useEffect(() => {
    if (status !== "playing") return;
    const press = (event: KeyboardEvent) => {
      const tray = KEYS[event.key];
      if (tray === undefined || event.repeat) return;
      event.preventDefault();
      engine.current?.send(tray);
    };
    addEventListener("keydown", press);
    return () => removeEventListener("keydown", press);
  }, [status]);

  function play() {
    setStatus("playing");
    engine.current?.start();
  }

  function toggleSound() {
    if (sound.current) sound.current.isMuted = !isMuted;
    setIsMuted(!isMuted);
  }

  const rank = state.score >= 420 ? game.rankTop : state.score >= 180 ? game.rankMiddle : game.rankLow;

  return (
    <section id="game" aria-labelledby="game-title" className="wide pt-24">
      <div className="wide-head">
        <SectionTitle id="game-title" text={t(game.title)} />
        <p className="mt-3 max-w-[42em]">{t(game.lead)}</p>
      </div>
      <div className="game">
        <canvas ref={canvas} aria-label={t(game.canvas)} role="img" className="absolute inset-0 size-full" />

        <div className="game-bar">
          <p><span className="text-sm">{t(game.score)}</span> <strong className="text-2xl tabular-nums">{state.score}</strong></p>
          {state.combo > 1 && <p key={state.combo} className="game-combo">x{state.combo}</p>}
          <p className="ml-auto"><span className="text-sm">{t(game.time)}</span> <strong className="text-2xl tabular-nums">{state.secondsLeft}</strong></p>
          <p aria-label={`${MAX_MISTAKES - state.mistakes} ${t(game.lives)}`} className="flex gap-1.5">
            {Array.from({ length: MAX_MISTAKES }, (_, index) => <span key={index} className="game-life" data-left={index < MAX_MISTAKES - state.mistakes} />)}
          </p>
          <button type="button" onClick={toggleSound} aria-label={t(isMuted ? game.soundOn : game.soundOff)} className="grid size-11 place-items-center">
            {isMuted ? <VolumeX aria-hidden="true" className="size-5" /> : <Volume2 aria-hidden="true" className="size-5" />}
          </button>
        </div>

        {status === "playing" && (
          <div className="game-trays">
            {TRAYS.map((tray, index) => (
              <button key={tray.kind} type="button" onPointerDown={() => engine.current?.send(index)} onClick={(event) => event.detail === 0 && engine.current?.send(index)}>
                <span className="sr-only">{tray.project}</span>
              </button>
            ))}
          </div>
        )}

        {status !== "playing" && (
          <div className="game-panel world">
            {status === "ready" ? (
              <>
                <h3 className="text-3xl font-extrabold leading-9">{t(game.readyTitle)}</h3>
                <ul className="mt-3 grid gap-1">
                  {[game.ruleOrder, game.ruleLaundry, game.rulePrice].map((rule) => <li key={rule.id}>{t(rule)}</li>)}
                </ul>
                <p className="mt-3 text-sm leading-6">{t(game.controls)}</p>
              </>
            ) : (
              <div role="status">
                <h3 className="text-3xl font-extrabold leading-9">{t(rank)}</h3>
                <p className="mt-2 text-6xl font-extrabold leading-none tabular-nums">{state.score}</p>
                <p className="mt-2">{t(game.best)} {best}</p>
              </div>
            )}
            <div className="mt-5 flex flex-wrap items-center gap-x-4">
              <button type="button" onClick={play} className="button button-primary">{t(status === "ready" ? game.play : game.again)}</button>
              {status === "over" && <a href="#contact" className="plain-link">{t(game.hire)}</a>}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
