// R6 · Lluvia de notificaciones — "El Copiloto redacta la respuesta" (S4 WhatsApp/CRM, jueves 2026-12-10)
// Voz Pablo Rosete + subtítulos karaoke. Fondo dominante claro (papel → blanco), cierre teal y oscuro.
// Tomas video-shotcraft (modo una toma):
//  · list-stack-press → notificaciones que caen y presionan la pila (pulso 6 px / 8 f), con cues que aceleran
//    como deck-deal-flyin (intervalo 9 f → ~1 f) y contador que salta con cada una.
//  · rhythm-interrupt-moves B (jump-cut-punch-in) → "uno por uno": 1.0 → 1.6 → 2.6, origen fijo, tick de 2 f.
//  · Silencio total (corte duro a blanco, sin SFX ni subtítulo) cuando entra el sistema.
//  · ai-stream-response → panel del Copiloto: resumen primero, filas de evidencia con íconos que llegan 3 f después,
//    pulso de completado único y ≥15 f de quietud.
// Datos de ejemplo; nombres genéricos.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { Audio } from "@remotion/media";
import { C, HEAD, BODY, clamp, outExpo, outCubic, inOutCubic } from "./brand";
import { KaraokeCaptions } from "./Captions";
import captions from "./data/copiloto_captions.json";
import type { Caption } from "@remotion/captions";

export const COPILOTO_DURATION = 780;

const seg = (f: number, a: number, b: number, easing?: (n: number) => number) =>
  interpolate(f, [a, b], [0, 1], { ...clamp, easing });
const lerp = (k: number, a: number, b: number) => a + (b - a) * k;

const Sfx: React.FC<{ at: number; src: string; vol?: number }> = ({ at, src, vol = 0.6 }) => (
  <Sequence from={at} layout="none">
    <Audio src={staticFile(`sfx/${src}.mp3`)} volume={vol} />
  </Sequence>
);

// ---------- Escena A · lluvia ----------
const MSGS: [string, string][] = [
  ["Mariana", "¿Precio?"], ["+52 222 ··· 18", "Hola, ¿tienen envío?"], ["Jorge", "¿Siguen abiertos?"], ["Cliente nuevo", "Info por favor"],
  ["Ana", "¿Aceptan tarjeta?"], ["+52 246 ··· 03", "Hola??"], ["Luis", "¿Me pasan ubicación?"], ["Sofía", "¿Hay en blanco?"],
  ["Pedro", "¿Precio de mayoreo?"], ["Cliente nuevo", "¿Cuánto tarda el envío?"], ["Fer", "¿Hacen factura?"], ["+52 222 ··· 71", "Precio"],
  ["Diana", "¿Lo tienen hoy?"], ["Raúl", "Hola, buenas tardes"], ["Karla", "¿Sí me van a contestar?"], ["Cliente nuevo", "¿Tienen catálogo?"],
  ["Iván", "¿Abren domingo?"], ["+52 238 ··· 44", "Info"], ["Paty", "¿Me apartan uno?"], ["Mariana", "Hola??"],
  ["Beto", "¿Cuánto cuesta?"], ["Cliente nuevo", "Precio y envío"], ["Lupita", "¿Siguen ahí?"], ["Toño", "¿Hay descuento?"],
  ["+52 222 ··· 90", "Hola"], ["Rocío", "¿Envían a Cholula?"],
];
const CUES = MSGS.map((_, k) => Math.round(4 + 9.2 * k - 0.17 * k * (k - 1)));
const ROW = 138;
const TOP0 = 470;
const AV = [C.teal, C.dark, C.mint, "#e46a5e", "#606161"];
const STAMPS: [string, number, number][] = [["¿PRECIO?", 65, -5], ["¿ENVÍO?", 89, 4], ["¿ABIERTOS?", 120, -3]];
const JUMP = [160, 186, 206]; // "Y tú" · "contestando" · "uno por uno"
const CUT = 228; // silencio total

const Notif: React.FC<{ name: string; msg: string; i: number }> = ({ name, msg, i }) => (
  <div style={{ width: 940, height: 118, borderRadius: 26, background: "#fff", boxShadow: "0 10px 28px rgba(18,26,34,0.10)", display: "flex", alignItems: "center", gap: 24, padding: "0 30px" }}>
    <div style={{ width: 70, height: 70, borderRadius: 35, background: AV[i % AV.length], color: "#fff", fontFamily: HEAD, fontWeight: 700, fontSize: 32, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
      {name.startsWith("+") ? "#" : name[0]}
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.ink }}>
        <span>{name}</span>
        <span style={{ fontWeight: 500, fontSize: 24, color: C.teal }}>ahora</span>
      </div>
      <div style={{ fontFamily: BODY, fontSize: 32, color: "#4a5559", whiteSpace: "nowrap", overflow: "hidden" }}>{msg}</div>
    </div>
    <div style={{ width: 22, height: 22, borderRadius: 11, background: C.teal, flex: "none" }} />
  </div>
);

const Rain: React.FC = () => {
  const f = useCurrentFrame();
  const landed = CUES.filter((c) => f >= c + 6).length;
  const count = 47 + landed;
  const lastLand = Math.max(...CUES.filter((c) => f >= c + 6).map((c) => c + 6), -99);
  const bump = 1 + 0.12 * (1 - seg(f, lastLand, lastLand + 7, outCubic));
  // presión de la pila: cada llegada empuja 6 px y regresa en 8 f
  let press = 0;
  for (const c of CUES) press = Math.max(press, interpolate(f, [c, c + 4, c + 8], [0, 6, 0], clamp));
  // temblor creciente determinista
  const shakeK = seg(f, 60, 150);
  const sx = Math.sin(f * 2.3) * 5 * shakeK;
  const sy = Math.cos(f * 3.1) * 4 * shakeK;
  // jump-cut punch-in: escalones sin interpolación + tick de 2 f
  const step = f >= JUMP[2] ? 2.6 : f >= JUMP[1] ? 1.6 : 1;
  const tick = JUMP.some((j) => f >= j && f < j + 2) ? 0.9 : 1;
  const jumpOn = f >= JUMP[0];
  const typed = "Hola, sí, el precio…".slice(0, Math.max(0, Math.floor((f - JUMP[0]) / 2)));
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden", filter: `brightness(${tick})` }}>
      <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(18,26,34,.05) 2px,transparent 2px),linear-gradient(90deg,rgba(18,26,34,.05) 2px,transparent 2px)", backgroundSize: "90px 90px" }} />
      <AbsoluteFill style={{ transformOrigin: "540px 1305px", scale: String(step), translate: `${sx}px ${sy}px` }}>
        {/* contador */}
        <div style={{ position: "absolute", left: 70, top: 110, display: "flex", alignItems: "center", gap: 26 }}>
          <div style={{ minWidth: 200, height: 170, padding: "0 30px", borderRadius: 85, background: "#e46a5e", color: "#fff", fontFamily: HEAD, fontWeight: 700, fontSize: 120, letterSpacing: "-0.04em", display: "flex", alignItems: "center", justifyContent: "center", scale: String(bump), fontVariantNumeric: "tabular-nums" }}>
            {count}
          </div>
          <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 58, lineHeight: 1, color: C.ink, letterSpacing: "-0.03em" }}>mensajes<br /><span style={{ color: "#e46a5e" }}>sin leer</span></div>
        </div>
        {/* feed */}
        {MSGS.map(([n, m], k) => {
          const c = CUES[k];
          if (f < c) return null;
          const t = seg(f, c, c + 7, Easing.bezier(0.45, 0.05, 0.25, 1.12));
          const newer = CUES.filter((cc, j) => j > k && f >= cc).length;
          // empuje hacia abajo por cada mensaje más nuevo (animado)
          let push = 0;
          for (let j = k + 1; j < CUES.length; j++) push += seg(f, CUES[j], CUES[j] + 7, outCubic);
          const y = TOP0 + push * ROW + (1 - t) * -160 + (newer > 0 ? press : 0);
          if (y > 2000) return null;
          const tilt = (k % 2 ? 2 : -2) * (1 - t);
          return (
            <div key={k} style={{ position: "absolute", left: 70, top: y, opacity: t, rotate: `${tilt}deg`, scale: String(1.06 - 0.06 * t) }}>
              <Notif name={n} msg={m} i={k} />
            </div>
          );
        })}
        {/* sellos de la voz */}
        {STAMPS.map(([w, at, r]) => {
          const k = seg(f, at, at + 5, Easing.bezier(0.2, 1.6, 0.4, 1));
          const out = seg(f, at + 20, at + 26);
          if (f < at || out >= 1) return null;
          return (
            <div key={w} style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", zIndex: 5 }}>
              <div style={{ padding: "18px 44px", borderRadius: 18, background: C.dark, color: "#fff", fontFamily: HEAD, fontWeight: 700, fontSize: 130, letterSpacing: "-0.04em", rotate: `${r}deg`, scale: String(lerp(k, 1.9, 1)), opacity: k * (1 - out) }}>
                {w}
              </div>
            </div>
          );
        })}
        {/* "uno por uno": burbuja que se escribe a mano */}
        {jumpOn && (
          <div style={{ position: "absolute", left: 330, width: 420, top: 1262, zIndex: 6 }}>
            <div style={{ background: "#d8f3ee", border: `4px solid ${C.teal}`, borderRadius: "30px 30px 6px 30px", padding: "16px 22px", fontFamily: BODY, fontSize: 30, color: C.ink, boxShadow: "0 16px 40px rgba(0,0,0,.15)" }}>
              {typed}
              <span style={{ opacity: Math.floor(f / 8) % 2 ? 1 : 0, color: C.teal }}>|</span>
            </div>
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- Escena B · Copiloto ----------
const ROWS: [string, string, number][] = [
  ["Leyó la conversación", "3 mensajes", 334],
  ["Revisó el historial", "2 compras previas", 380],
  ["Consultó inventario", "4 en blanco", 427],
  ["Calculó el envío", "Cholula · 2 días", 445],
];
const DRAFT: [string, number][] = [["¡Hola, Mariana! Sí tenemos 4 en blanco.", 462], [" El envío a Cholula tarda 2 días.", 478], [" ¿Te mando el link de pago?", 494]];
const DONE = 512;
const CLICK = 552;

const Check: React.FC<{ p: number }> = ({ p }) => (
  <div style={{ position: "relative", width: 40, height: 40, flex: "none" }}>
    <div style={{ position: "absolute", inset: 3, borderRadius: 99, border: "4px solid #cfdcd9", borderTopColor: C.teal, rotate: `${p * 140}deg`, opacity: interpolate(p, [0, 0.45, 0.75], [0.4, 1, 0], clamp) }} />
    <div style={{ position: "absolute", inset: 1, borderRadius: 99, background: C.teal, display: "grid", placeItems: "center", opacity: seg(p, 0.62, 1), scale: String(lerp(seg(p, 0.62, 1, outExpo), 0.72, 1)) }}>
      <svg width="22" height="22" viewBox="0 0 16 16" fill="none"><path d="M3.4 8.3 6.6 11l6-6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>
  </div>
);

const Copilot: React.FC = () => {
  const f = useCurrentFrame();
  const panelIn = seg(f, 242, 258, outExpo);
  const title = seg(f, 264, 276, outExpo);
  const summary = seg(f, 327, 339, outExpo);
  const cam = lerp(seg(f, 242, 520, outCubic), 1.04, 1);
  const pulse = interpolate(f, [DONE, DONE + 5, DONE + 10], [0.25, 0.9, 0.25], clamp);
  // cursor y envío
  const cur = seg(f, 520, CLICK - 2, inOutCubic);
  const pressK = f >= CLICK && f < CLICK + 5 ? 0.94 : 1;
  const sent = seg(f, CLICK + 2, CLICK + 14, outExpo);
  const exitK = seg(f, 567, 575, Easing.in(Easing.quad));
  return (
    <AbsoluteFill style={{ background: "#fff", overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #e9f7f4 0%, #fff 60%)" }} />
      <AbsoluteFill style={{ scale: String(cam), opacity: 1 - exitK }}>
        <div style={{ position: "absolute", left: 70, top: 120, fontFamily: HEAD, fontWeight: 700, fontSize: 92, lineHeight: 1, letterSpacing: "-0.04em", color: C.ink, opacity: title, translate: `0 ${(1 - title) * 24}px` }}>
          Entra el <span style={{ color: C.teal }}>Copiloto</span>
        </div>
        <div style={{ position: "absolute", left: 50, right: 50, top: 290, borderRadius: 40, background: "#fff", border: `3px solid rgba(0,148,129,${pulse})`, boxShadow: "0 40px 90px rgba(18,26,34,.14)", opacity: panelIn, translate: `0 ${(1 - panelIn) * 20}px`, overflow: "hidden" }}>
          <div style={{ height: 96, display: "flex", alignItems: "center", gap: 18, padding: "0 36px", borderBottom: "2px solid #eef3f2" }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: C.teal, display: "grid", placeItems: "center", color: "#fff", fontSize: 28 }}>✦</div>
            <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: C.ink }}>Copiloto · CRM</div>
            <div style={{ marginLeft: "auto", fontFamily: BODY, fontSize: 24, color: "#7b8a8f" }}>Datos de ejemplo</div>
          </div>
          <div style={{ padding: "26px 36px 34px" }}>
            <div style={{ background: "#f3f6f5", borderRadius: "6px 26px 26px 26px", padding: "18px 24px", fontFamily: BODY, fontSize: 32, color: C.ink, lineHeight: 1.3 }}>
              <b style={{ color: C.teal }}>Mariana:</b> Hola, ¿tienen la mesa plegable en blanco? ¿Cuánto tarda el envío a Cholula?
            </div>
            <div style={{ marginTop: 26, minHeight: 104, opacity: summary, clipPath: `inset(0 ${100 * (1 - summary)}% 0 0)` }}>
              <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 22, letterSpacing: "0.18em", color: "#7b8a8f" }}>LO QUE PIDE</div>
              <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 38, color: C.ink, lineHeight: 1.2, marginTop: 6 }}>Precio y envío de la mesa plegable blanca.</div>
            </div>
            <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 12 }}>
              {ROWS.map(([t, m, cue]) => {
                const b = seg(f, cue, cue + 12, Easing.bezier(0.2, 0.75, 0.25, 1));
                const s = seg(f, cue + 3, cue + 11, Easing.bezier(0.2, 0.75, 0.25, 1));
                return (
                  <div key={t} style={{ height: 72, borderRadius: 16, background: "#f7faf9", border: "2px solid #eef3f2", display: "flex", alignItems: "center", gap: 18, padding: "0 22px", opacity: b, translate: `0 ${18 * (1 - b)}px`, filter: `blur(${6 * (1 - b)}px)` }}>
                    <Check p={s} />
                    <div style={{ flex: 1, fontFamily: BODY, fontWeight: 500, fontSize: 32, color: C.ink }}>{t}</div>
                    <div style={{ fontFamily: BODY, fontSize: 28, color: s > 0.78 ? C.teal : "#9aa6a9", fontWeight: 700 }}>{m}</div>
                  </div>
                );
              })}
            </div>
            {/* borrador */}
            <div style={{ marginTop: 26, position: "relative", minHeight: 210 }}>
              {f >= DRAFT[0][1] && (
                <div style={{ marginLeft: 90, background: sent > 0 ? "#d8f3ee" : "#effaf8", border: sent > 0 ? `3px solid ${C.teal}` : `3px dashed ${C.teal}`, borderRadius: "30px 6px 30px 30px", padding: "20px 26px", fontFamily: BODY, fontSize: 34, color: C.ink, lineHeight: 1.3, translate: `0 ${-40 * sent}px` }}>
                  <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 20, letterSpacing: "0.18em", color: C.teal, marginBottom: 6 }}>{sent > 0.5 ? "ENVIADO ✓✓" : "BORRADOR DEL COPILOTO"}</div>
                  {DRAFT.map(([t, at]) => {
                    const k = seg(f, at, at + 10, outExpo);
                    return <span key={at} style={{ opacity: k, filter: `blur(${4 * (1 - k)}px)` }}>{t}</span>;
                  })}
                </div>
              )}
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 18, marginTop: 6, opacity: seg(f, DONE, DONE + 8) }}>
              <div style={{ padding: "16px 30px", borderRadius: 999, border: "3px solid #cfdcd9", fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: "#606161" }}>Editar</div>
              <div style={{ padding: "16px 34px", borderRadius: 999, background: C.teal, color: "#fff", fontFamily: HEAD, fontWeight: 700, fontSize: 30, scale: String(pressK) }}>Enviar ➜</div>
            </div>
          </div>
        </div>
        {/* cursor */}
        {f >= 520 && (
          <svg width="56" height="56" viewBox="0 0 24 24" style={{ position: "absolute", left: lerp(cur, 620, 905), top: lerp(cur, 1560, 1352) }}>
            <path d="M4 2l16 9-7 2-3 7z" fill={C.dark} stroke="#fff" strokeWidth="1.5" />
          </svg>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- Escena C · "Tu WhatsApp, en automático." (teal) ----------
const Auto: React.FC = () => {
  const f = useCurrentFrame();
  const a = seg(f, 575, 581, Easing.bezier(0.2, 1.6, 0.4, 1));
  const b = seg(f, 604, 611, Easing.bezier(0.2, 1.6, 0.4, 1));
  const sweep = seg(f, 612, 632, inOutCubic);
  return (
    <AbsoluteFill style={{ background: C.teal, overflow: "hidden" }}>
      <div style={{ position: "absolute", right: -140, top: -80, fontFamily: HEAD, fontWeight: 700, fontSize: 900, lineHeight: 1, color: "rgba(255,255,255,.07)" }}>&gt;</div>
      <div style={{ position: "absolute", left: 70, right: 60, top: 430, fontFamily: HEAD, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 0.95 }}>
        <div style={{ fontSize: 124, color: "#fff", opacity: a, scale: String(lerp(a, 1.5, 1)), transformOrigin: "0% 50%" }}>Tu WhatsApp,</div>
        <div style={{ fontSize: 140, marginTop: 20, opacity: b, scale: String(lerp(b, 1.5, 1)), transformOrigin: "0% 50%", backgroundImage: `linear-gradient(90deg, ${C.dark} ${sweep * 100}%, #fff ${sweep * 100 + 8}%)`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
          en automático.
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Escena D · CTA oscuro ----------
const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const l = seg(f, 636, 652, outExpo);
  const t1 = seg(f, 648, 660, outExpo);
  const t2 = seg(f, 664, 676, outExpo);
  return (
    <AbsoluteFill style={{ background: C.dark, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(90,195,183,.18) 2px,transparent 2.5px)", backgroundSize: "54px 54px", opacity: 0.6 }} />
      <Img src={staticFile("img/imago_blanco.png")} style={{ position: "absolute", left: 390, top: 260, width: 300, opacity: l, scale: String(lerp(l, 0.9, 1)) }} />
      <div style={{ position: "absolute", left: 70, right: 70, top: 720, textAlign: "center", fontFamily: HEAD, fontWeight: 700, fontSize: 76, lineHeight: 1.05, letterSpacing: "-0.03em", color: "#fff", opacity: t1, translate: `0 ${(1 - t1) * 30}px` }}>
        Diagnóstico de<br /><span style={{ color: C.mint }}>30 min</span> sin costo
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 940, display: "flex", justifyContent: "center", opacity: t2, translate: `0 ${(1 - t2) * 30}px` }}>
        <div style={{ padding: "24px 44px", borderRadius: 999, background: C.teal, color: "#fff", fontFamily: HEAD, fontWeight: 700, fontSize: 56 }}>WhatsApp 222 352 6054</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1100, textAlign: "center", fontFamily: BODY, fontSize: 40, color: "rgba(255,255,255,.75)", opacity: t2 }}>dyntec.com.mx</div>
    </AbsoluteFill>
  );
};

export const ReelCopiloto: React.FC = () => {
  const f = useCurrentFrame();
  // pops de notificación: alternan 2 muestras, volumen escalonado; cuando se amontonan se funden en un whoosh
  const pops = CUES.filter((c) => c < 95);
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      {f < CUT && <Rain />}
      {f >= CUT && f < 242 && <AbsoluteFill style={{ background: "#fff" }} />}
      {f >= 242 && f < 575 && <Copilot />}
      {f >= 575 && f < 635 && <Auto />}
      {f >= 635 && <Cta />}
      {f < CUT || f >= 242 ? <KaraokeCaptions captions={captions as Caption[]} top={1590} /> : null}

      <Audio src={staticFile("audio/reel_jue_copiloto_voz.mp3")} volume={1} />
      {pops.map((c, i) => (
        <Sfx key={c} at={c + 5} src={i % 2 ? "ui-popup-dry" : "ui-message-pop"} vol={Math.max(0.18, 0.5 - i * 0.025)} />
      ))}
      <Sfx at={96} src="whoosh-fast" vol={0.35} />
      <Sfx at={126} src="whoosh-fast" vol={0.4} />
      {STAMPS.map(([w, at]) => <Sfx key={w} at={at} src="bass-hit-short" vol={0.45} />)}
      {JUMP.map((j) => <Sfx key={j} at={j} src="camera-shutter-hard" vol={0.35} />)}
      {/* 228–242: silencio total */}
      <Sfx at={262} src="sparkle-touch" vol={0.45} />
      {ROWS.slice(0, 3).map(([, , c], i) => <Sfx key={c} at={c + 2} src="ui-message-pop" vol={0.3 - i * 0.05} />)}
      <Sfx at={DONE} src="lock-quick" vol={0.3} />
      <Sfx at={CLICK} src="ui-select-click" vol={0.6} />
      <Sfx at={573} src="transition-snap" vol={0.5} />
      <Sfx at={604} src="bass-hit-short" vol={0.4} />
      <Sfx at={633} src="swoosh-quick" vol={0.45} />
      <Sequence from={300} layout="none">
        <Audio src={staticFile("audio/pista_electrofunk_124bpm.mp3")} volume={(fr) => interpolate(fr, [0, 40, 440, 480], [0, 0.09, 0.09, 0], clamp)} />
      </Sequence>
    </AbsoluteFill>
  );
};
