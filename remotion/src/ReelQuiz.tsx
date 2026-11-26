// R8 · Quiz para comentar — "¿Cuántas horas pierdes en inventario?" (S3 Sucursales, sábado 2026-12-05)
// Voz Pablo Rosete + subtítulos karaoke. Fondo teal dominante.
// Tomas video-shotcraft: chip-grid-single-select-blackout (A/B/C; 1 f de presión gris, 5 f a negro lineal,
// rebote 1→1.04→1, resto al 18 % sin moverse, luego sube y deja lugar al cálculo),
// countdown-arc (anillo de 5 s), odometer-digit-roll en el "50". Datos de ejemplo.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { Audio } from "@remotion/media";
import { C, HEAD, BODY, clamp, outExpo, outCubic, inOutCubic } from "./brand";
import { KaraokeCaptions } from "./Captions";
import captions from "./data/quiz_captions.json";
import type { Caption } from "@remotion/captions";

export const QUIZ_DURATION = 885;

const seg = (f: number, a: number, b: number, easing?: (n: number) => number) =>
  interpolate(f, [a, b], [0, 1], { ...clamp, easing });
const lerp = (k: number, a: number, b: number) => a + (b - a) * k;

const Sfx: React.FC<{ at: number; src: string; vol?: number }> = ({ at, src, vol = 0.6 }) => (
  <Sequence from={at} layout="none">
    <Audio src={staticFile(`sfx/${src}.mp3`)} volume={vol} />
  </Sequence>
);

const Q_WORDS: [string, number][] = [
  ["¿Cuántas", 39], ["horas", 50], ["a la semana", 57], ["pierde", 78], ["tu equipo", 88], ["contando", 104], ["inventario", 118], ["a mano?", 134],
];
const OPTIONS = [
  { l: "A", t: "Menos de 2 h", at: 164 },
  { l: "B", t: "Entre 2 y 5 h", at: 222 },
  { l: "C", t: "Más de 5 h", at: 300 },
];
const TIMER = 354; // "Tienes cinco segundos"
const FS = 505; // selección (fin del temporizador, "sucursales…")
const SYS = 615; // "Con un sistema…"
const CTA = 742; // "Responde en comentarios"

const Quiz: React.FC = () => {
  const f = useCurrentFrame();
  const stamp = seg(f, 0, 8, Easing.bezier(0.2, 1.6, 0.4, 1));
  const qUp = seg(f, FS + 40, FS + 58, inOutCubic);
  // chip grid
  const flash = f === FS ? 1 : 0;
  const inv = seg(f, FS + 1, FS + 6);
  const bounce = 1 + Math.sin(seg(f, FS + 1, FS + 12) * Math.PI) * 0.04;
  const dim = seg(f, FS + 1, FS + 12, outCubic);
  const lift = seg(f, FS + 45, FS + 63, inOutCubic);
  // temporizador
  const tk = seg(f, TIMER, TIMER + 150);
  const tIn = seg(f, TIMER, TIMER + 10, outExpo) * (1 - seg(f, FS, FS + 10));
  const secs = Math.max(0, 5 - Math.floor((f - TIMER) / 30));
  // cálculo
  const c1 = seg(f, 447, 458, outExpo);
  const c2 = seg(f, 499, 510, outExpo);
  const c3 = seg(f, 559, 568, Easing.bezier(0.34, 1.56, 0.64, 1));
  const roll = seg(f, 559, 585, outCubic);
  const out = seg(f, SYS - 8, SYS + 4, Easing.in(Easing.quad));
  return (
    <AbsoluteFill style={{ background: C.teal, overflow: "hidden", opacity: 1 - out }}>
      {/* sello */}
      <div style={{ position: "absolute", left: 70, top: 120, padding: "14px 26px", borderRadius: 14, background: C.dark, color: "#fff", fontFamily: BODY, fontWeight: 700, fontSize: 38, letterSpacing: "0.12em", scale: String(lerp(stamp, 1.8, 1)), rotate: "-3deg", opacity: stamp, transformOrigin: "0% 50%" }}>
        PREGUNTA RÁPIDA
      </div>
      {/* pregunta */}
      <div style={{ position: "absolute", left: 70, right: 70, top: lerp(qUp, 250, 230), fontFamily: HEAD, fontWeight: 700, fontSize: lerp(qUp, 92, 64), lineHeight: 1.02, letterSpacing: "-0.03em", color: "#fff", opacity: 1 - seg(f, FS + 30, FS + 45) * 0.0 }}>
        {Q_WORDS.map(([w, at], i) => {
          const k = seg(f, at, at + 6, outExpo);
          return (
            <span key={i} style={{ display: "inline-block", marginRight: "0.25em", opacity: k, translate: `0 ${(1 - k) * 30}px`, color: w === "inventario" || w === "horas" ? C.dark : "#fff" }}>
              {w}
            </span>
          );
        })}
      </div>
      {/* temporizador */}
      <div style={{ position: "absolute", right: 70, top: 92, width: 150, height: 150, opacity: tIn, scale: String(lerp(tIn, 0.6, 1)) }}>
        <svg width="150" height="150" viewBox="0 0 150 150">
          <circle cx="75" cy="75" r="64" stroke="rgba(255,255,255,0.25)" strokeWidth="12" fill="none" />
          <circle cx="75" cy="75" r="64" stroke={C.dark} strokeWidth="12" fill="none" strokeLinecap="round" strokeDasharray={2 * Math.PI * 64} strokeDashoffset={2 * Math.PI * 64 * tk} transform="rotate(-90 75 75)" />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: "#fff" }}>{secs}</div>
      </div>
      {/* chips */}
      <div style={{ position: "absolute", left: 70, right: 70, top: 690 }}>
        {OPTIONS.map((o, i) => {
          const k = seg(f, o.at, o.at + 8, outExpo);
          const sel = i === 2;
          const op = sel ? 1 : lerp(dim, 1, 0.18) * (1 - lift);
          const bg = sel ? (inv > 0 ? `color-mix(in srgb, ${C.dark} ${inv * 100}%, #ffffff)` : "#fff") : "#fff";
          const fg = sel && inv > 0.5 ? "#fff" : C.ink;
          return (
            <div
              key={o.l}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                gap: 30,
                height: 124,
                marginBottom: 20,
                padding: "0 40px",
                borderRadius: 62,
                background: bg,
                color: fg,
                opacity: k * op,
                translate: sel ? `0 ${-lift * 288}px` : `${(1 - k) * 90}px 0`,
                scale: String(sel ? bounce * lerp(lift, 1, 0.86) : 1),
                boxShadow: "0 14px 30px rgba(18,26,34,0.18)",
              }}
            >
              <div style={{ width: 84, height: 84, borderRadius: 42, background: sel && inv > 0.5 ? C.teal : C.dark, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 700, fontSize: 54 }}>{o.l}</div>
              <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 58 }}>{o.t}</div>
              <div style={{ position: "absolute", inset: 0, borderRadius: 62, background: "rgba(120,120,120,0.5)", opacity: sel ? flash : 0 }} />
            </div>
          );
        })}
      </div>
      {/* cálculo */}
      <div style={{ position: "absolute", left: 70, right: 70, top: lerp(lift, 1150, 860), fontFamily: HEAD, fontWeight: 700, color: "#fff" }}>
        <div style={{ fontSize: 40, fontFamily: BODY, fontWeight: 700, letterSpacing: "0.1em", color: C.dark, opacity: c1 * (1 - seg(f, FS + 40, FS + 50)) }}>HAZ LA CUENTA</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 24, marginTop: 6, fontSize: 86, letterSpacing: "-0.03em" }}>
          <span style={{ opacity: c1, translate: `0 ${(1 - c1) * 30}px` }}>5 h</span>
          <span style={{ opacity: c2, translate: `0 ${(1 - c2) * 30}px`, fontSize: 60 }}>× 10 sucursales</span>
        </div>
        <div style={{ marginTop: 20, display: "flex", alignItems: "baseline", gap: 20, opacity: c3, scale: String(lerp(c3, 0.8, 1)), transformOrigin: "0% 50%" }}>
          <span style={{ fontSize: 80 }}>=</span>
          <span style={{ fontSize: 250, lineHeight: 0.9, color: C.dark, letterSpacing: "-0.05em", fontVariantNumeric: "tabular-nums" }}>{Math.round(50 * roll)}</span>
          <span style={{ fontSize: 60 }}>h a la<br />semana</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const INV = [
  { p: "Taladro 1/2\"", s: 34, c: 29 },
  { p: "Pintura 19 L", s: 12, c: 15 },
  { p: "Manguera 15 m", s: 48, c: 41 },
  { p: "Candado 40 mm", s: 70, c: 66 },
];

const Sistema: React.FC = () => {
  const g = useCurrentFrame();
  const f = g; // local 0 = SYS
  const card = seg(f, 0, 14, outExpo);
  return (
    <AbsoluteFill style={{ background: C.dark, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 70, top: 170, fontFamily: HEAD, fontWeight: 700, fontSize: 104, lineHeight: 0.95, letterSpacing: "-0.04em", color: "#fff", opacity: card }}>
        Con inventario<br />
        <span style={{ color: C.mint }}>en línea:</span>
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, top: 520, borderRadius: 34, background: "#fff", padding: "34px 36px", fontFamily: BODY, translate: `0 ${(1 - card) * 300}px`, rotate: `${(1 - card) * 4}deg`, opacity: card }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 0.6fr", fontSize: 28, color: C.gray, fontWeight: 700, paddingBottom: 16, borderBottom: "2px solid #e6eeed" }}>
          <div>Producto</div>
          <div style={{ textAlign: "right" }}>Sistema</div>
          <div style={{ textAlign: "right" }}>Conteo</div>
          <div />
        </div>
        {INV.map((r, i) => {
          const fix = seg(f, 30 + i * 14, 48 + i * 14, outCubic);
          const shown = Math.round(lerp(fix, r.c, r.s));
          const ok = fix >= 1;
          return (
            <div key={r.p} style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 0.6fr", alignItems: "center", fontSize: 40, padding: "28px 0", borderBottom: "1px solid #eef3f2", color: C.ink }}>
              <div style={{ fontWeight: 500 }}>{r.p}</div>
              <div style={{ textAlign: "right", fontFamily: HEAD, fontWeight: 700 }}>{r.s}</div>
              <div style={{ textAlign: "right", fontFamily: HEAD, fontWeight: 700, color: ok ? C.teal : C.red, fontVariantNumeric: "tabular-nums" }}>{shown}</div>
              <div style={{ textAlign: "right", fontSize: 44, color: ok ? C.teal : C.red }}>{ok ? "✓" : "!"}</div>
            </div>
          );
        })}
        <div style={{ marginTop: 22, fontSize: 26, color: C.gray }}>Datos de ejemplo</div>
      </div>
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame(); // local 0 = CTA
  const a = seg(f, 0, 12, outExpo);
  const pills = [
    { l: "A", at: 44 },
    { l: "B", at: 58 },
    { l: "C", at: 74 },
  ];
  const tail = seg(f, 90, 104, outExpo);
  return (
    <AbsoluteFill style={{ background: C.teal, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 70, right: 70, top: 250, padding: "48px 46px", borderRadius: "48px 48px 48px 10px", background: "#fff", opacity: a, translate: `0 ${(1 - a) * 120}px`, boxShadow: "0 24px 60px rgba(18,26,34,0.2)" }}>
        <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.gray }}>Responde en comentarios</div>
        <div style={{ display: "flex", gap: 28, marginTop: 30 }}>
          {pills.map((p) => {
            const k = seg(f, p.at, p.at + 9, Easing.bezier(0.34, 1.56, 0.64, 1));
            return (
              <div key={p.l} style={{ width: 230, height: 230, borderRadius: 40, background: C.dark, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 700, fontSize: 150, scale: String(k), opacity: k }}>
                {p.l}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, top: 830, fontFamily: HEAD, fontWeight: 700, color: "#fff", opacity: tail, translate: `0 ${(1 - tail) * 40}px` }}>
        <div style={{ fontSize: 74, lineHeight: 1.02, letterSpacing: "-0.02em" }}>¿Quieres recuperar<br />esas horas?</div>
        <div style={{ fontSize: 40, fontFamily: BODY, fontWeight: 500, marginTop: 20 }}>
          Diagnóstico de 30 min sin costo<br />WhatsApp <b>222 352 6054</b> · dyntec.com.mx
        </div>
        <Img src={staticFile("img/imago_blanco.png")} style={{ width: 300, marginTop: 50 }} />
      </div>
    </AbsoluteFill>
  );
};

export const ReelQuiz: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.teal }}>
      <Sequence durationInFrames={SYS + 4}>
        <Quiz />
      </Sequence>
      <Sequence from={SYS} durationInFrames={CTA - SYS}>
        <Sistema />
      </Sequence>
      <Sequence from={CTA}>
        <Cta />
      </Sequence>
      <KaraokeCaptions captions={captions as Caption[]} top={1580} />
      <Audio src={staticFile("audio/reel_sab_quiz_voz.mp3")} volume={1} />
      <Audio src={staticFile("audio/pista_pop_118bpm.mp3")} volume={(fr) => interpolate(fr, [0, 15, TIMER - 10, TIMER, FS, FS + 15, 840, 885], [0, 0.08, 0.08, 0.02, 0.02, 0.08, 0.08, 0], clamp)} />
      <Sfx at={0} src="camera-shutter-hard" vol={0.4} />
      {OPTIONS.map((o) => (
        <Sfx key={o.l} at={o.at} src="ui-message-pop" vol={0.45} />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <Sfx key={`t${i}`} at={TIMER + i * 30} src="clock-tick-single" vol={0.55} />
      ))}
      <Sfx at={FS} src="ui-select-click" vol={0.7} />
      <Sfx at={559} src="bass-hit-short" vol={0.5} />
      <Sfx at={SYS} src="whoosh-fast" vol={0.4} />
      {[0, 1, 2].map((i) => (
        <Sfx key={`c${i}`} at={SYS + 48 + i * 14} src="sparkle-touch" vol={0.25} />
      ))}
      <Sfx at={CTA + 44} src="ui-popup-dry" vol={0.4} />
      <Sfx at={CTA + 58} src="ui-popup-dry" vol={0.4} />
      <Sfx at={CTA + 74} src="ui-popup-dry" vol={0.4} />
    </AbsoluteFill>
  );
};
