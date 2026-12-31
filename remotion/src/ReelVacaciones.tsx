// R6 · Lluvia de notificaciones — "Regreso de vacaciones: 143 WhatsApp sin leer" (S6 Arranca 2027, martes 2027-01-05)
// Voz Pablo Rosete + subtítulos karaoke. Fondo dominante oscuro → blanco (sistema) → teal (guárdalo) → oscuro (logo ≤1.5 s).
// Tomas video-shotcraft (modo una toma):
//  · ui-entrance/card-stack → los chats entran desde abajo con resorte (stagger 4 f, opacidad llena en el primer 1/4),
//    se apilan y, ya todos en su lugar, se abren UNA sola vez en abanico (k·7°, k·40 px, eje en 50% 130%).
//  · effects/impact-feedback → sellos "¿PRECIO?" "¿ENVÍO?" "¿ABIERTOS?" con golpe de escala + temblor corto.
//  · Silencio total (corte duro a blanco) cuando entra el sistema; luego lista que se palomea y contador 143 → 4.
// Datos de ejemplo; nombres genéricos.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { Audio } from "@remotion/media";
import { C, HEAD, BODY, clamp, outExpo, outCubic, inOutCubic } from "./brand";
import { KaraokeCaptions } from "./Captions";
import captions from "./data/vacaciones_captions.json";
import type { Caption } from "@remotion/captions";

export const VACACIONES_DURATION = 480;

const seg = (f: number, a: number, b: number, easing?: (n: number) => number) =>
  interpolate(f, [a, b], [0, 1], { ...clamp, easing });
const lerp = (k: number, a: number, b: number) => a + (b - a) * k;
// resorte con un rebote visible (equivalente a E.spring(t, 0.3) de la demo)
const springK = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.exp(-6 * t) * Math.cos(t * Math.PI * 2.2));

const Sfx: React.FC<{ at: number; src: string; vol?: number }> = ({ at, src, vol = 0.6 }) => (
  <Sequence from={at} layout="none">
    <Audio src={staticFile(`sfx/${src}.mp3`)} volume={vol} />
  </Sequence>
);

// tiempos (30 fps) amarrados a la voz
const T_STAMPS: [string, number, number][] = [["¿PRECIO?", 142, -5], ["¿ENVÍO?", 163, 4], ["¿ABIERTOS?", 187, -3]];
const CUT = 218; // silencio
const SYS = 226; // "Con un sistema"
const SAVE = 382; // "Guárdalo"
const LOGO = 436;

// ---------- Escena A · card-stack de chats ----------
const CHATS: [string, string, string][] = [
  ["Cliente nuevo", "Hola, ¿precio?", "26 dic"],
  ["Mariana", "¿Hacen envíos a Cholula?", "27 dic"],
  ["+52 222 ··· 18", "¿Siguen abiertos?", "28 dic"],
  ["Jorge", "Necesito factura de mi compra", "29 dic"],
  ["Proveedor", "Tu pedido de enero, ¿confirmas?", "30 dic"],
  ["Ana", "¿Me apartan dos?", "31 dic"],
  ["Cliente nuevo", "Hola?? ¿Sí me van a contestar?", "2 ene"],
];
const N = CHATS.length; // impar: la carta central queda arriba sola
const AV = [C.teal, "#e46a5e", C.mint, "#f2b84b", "#606161", C.teal, "#e46a5e"];

const ChatCard: React.FC<{ i: number }> = ({ i }) => {
  const [n, m, d] = CHATS[i];
  return (
    <div style={{ width: 720, height: 210, borderRadius: 34, background: "#fff", boxShadow: "0 24px 60px rgba(0,0,0,.45)", padding: "30px 34px", boxSizing: "border-box", display: "flex", gap: 24 }}>
      <div style={{ width: 84, height: 84, borderRadius: 42, background: AV[i], color: "#fff", fontFamily: HEAD, fontWeight: 700, fontSize: 38, display: "grid", placeItems: "center", flex: "none" }}>
        {n.startsWith("+") ? "#" : n[0]}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: BODY, fontWeight: 700, fontSize: 34, color: C.ink }}>
          <span>{n}</span>
          <span style={{ fontWeight: 500, fontSize: 26, color: "#e46a5e" }}>{d}</span>
        </div>
        <div style={{ fontFamily: BODY, fontSize: 36, color: "#4a5559", marginTop: 10, lineHeight: 1.2 }}>{m}</div>
        <div style={{ marginTop: 14, display: "flex", justifyContent: "flex-end" }}>
          <span style={{ minWidth: 44, height: 44, borderRadius: 22, background: "#25a36a", color: "#fff", fontFamily: BODY, fontWeight: 700, fontSize: 24, display: "grid", placeItems: "center", padding: "0 10px" }}>{3 + ((i * 7) % 19)}</span>
        </div>
      </div>
    </div>
  );
};

const Rain: React.FC = () => {
  const f = useCurrentFrame();
  // contador del gancho: visible desde el cuadro 1, sube 128 → 143 en 1.3 s
  const cnt = 143;
  const pulse = 1 + 0.06 * Math.sin(f * 0.5) * (1 - seg(f, 40, 70));
  // temblor tras los sellos
  let shake = 0;
  for (const [, at] of T_STAMPS) shake = Math.max(shake, interpolate(f, [at, at + 3, at + 10], [0, 1, 0], clamp));
  const sx = Math.sin(f * 2.7) * 14 * shake;
  const sy = Math.cos(f * 3.3) * 10 * shake;
  // abanico: un solo reloj, después de que todas aterrizan
  const fan = seg(f, 104, 134, inOutCubic);
  return (
    <AbsoluteFill style={{ background: C.dark, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(90,195,183,.16) 2px,transparent 2.5px)", backgroundSize: "60px 60px" }} />
      <AbsoluteFill style={{ translate: `${sx}px ${sy}px` }}>
        {/* gancho */}
        <div style={{ position: "absolute", left: 70, right: 70, top: 120 }}>
          <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: C.mint, letterSpacing: "-0.02em", opacity: interpolate(f, [0, 6], [0.6, 1], clamp), translate: `${(1 - seg(f, 0, 10, outExpo)) * -40}px 0` }}>
            Regreso de vacaciones:
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 26, marginTop: 6 }}>
            <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 250, lineHeight: 0.95, letterSpacing: "-0.06em", color: "#fff", fontVariantNumeric: "tabular-nums", scale: String(pulse), transformOrigin: "0% 60%" }}>{cnt}</div>
            <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 70, lineHeight: 1, color: "#fff" }}>
              WhatsApp<br /><span style={{ color: "#e46a5e" }}>sin leer</span>
            </div>
          </div>
        </div>
        {/* pila → abanico */}
        <div style={{ position: "absolute", inset: 0, perspective: "1800px" }}>
          {CHATS.map((_, i) => {
            const start = -6 + i * 4; // la primera ya va volando en el cuadro 1
            const inT = seg(f, start, start + 30);
            const y = lerp(springK(inT), 1400, 0) + (N - 1 - i) * -16;
            const k = i - (N - 1) / 2;
            const rot = k * 7 * fan;
            const tx = k * 40 * fan;
            const tz = -14 * Math.abs(k) * fan;
            return (
              <div key={i} style={{ position: "absolute", left: 180, top: 940, transformOrigin: "50% 130%", transform: `translate3d(${tx}px,${y}px,${tz}px) rotate(${rot + (i % 2 ? 1.5 : -1.5) * (1 - fan)}deg)`, opacity: Math.min(1, inT * 4), zIndex: fan > 0.5 ? 20 - Math.abs(k * 2) : i }}>
                <ChatCard i={i} />
              </div>
            );
          })}
        </div>
        {/* sellos (impact-feedback) */}
        {T_STAMPS.map(([w, at, r]) => {
          const k = seg(f, at, at + 5, Easing.bezier(0.2, 1.6, 0.4, 1));
          const out = seg(f, at + 18, at + 22);
          if (f < at || out >= 1) return null;
          return (
            <div key={w} style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", zIndex: 40 }}>
              <div style={{ padding: "18px 46px", borderRadius: 18, background: "#e46a5e", color: "#fff", fontFamily: HEAD, fontWeight: 700, fontSize: 128, letterSpacing: "-0.04em", rotate: `${r}deg`, scale: String(lerp(k, 2, 1)), opacity: k * (1 - out), boxShadow: "0 20px 50px rgba(0,0,0,.4)" }}>{w}</div>
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- Escena B · el sistema ya contestó ----------
const ROWS: [string, string][] = [
  ["Cliente nuevo", "Precio enviado"], ["Mariana", "Envío cotizado"], ["+52 222 ··· 18", "Horario enviado"],
  ["Jorge", "Factura enviada"], ["Ana", "2 apartados"], ["Cliente nuevo", "Catálogo enviado"], ["Proveedor", "Revisar tú"],
];
const System: React.FC = () => {
  const f = useCurrentFrame();
  const title = seg(f, SYS + 2, SYS + 14, outExpo);
  const left = Math.round(lerp(seg(f, SYS + 30, SYS + 112, inOutCubic), 143, 4));
  const cam = lerp(seg(f, SYS, SAVE, outCubic), 1.05, 1);
  return (
    <AbsoluteFill style={{ background: "#fff", overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 25%, #e6f6f3 0%, #fff 60%)" }} />
      <AbsoluteFill style={{ scale: String(cam) }}>
        <div style={{ position: "absolute", left: 70, right: 70, top: 110, fontFamily: HEAD, fontWeight: 700, fontSize: 86, lineHeight: 1, letterSpacing: "-0.04em", color: C.ink, opacity: title, translate: `0 ${(1 - title) * 26}px` }}>
          Día 2 de enero:<br /><span style={{ color: C.teal }}>ya estaban contestados</span>
        </div>
        <div style={{ position: "absolute", left: 60, right: 60, top: 360, borderRadius: 36, background: "#fff", boxShadow: "0 30px 80px rgba(18,26,34,.14)", border: "2px solid #e3eeec", overflow: "hidden" }}>
          <div style={{ height: 92, display: "flex", alignItems: "center", padding: "0 34px", borderBottom: "2px solid #eef3f2", fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: C.ink, gap: 16 }}>
            <span style={{ width: 44, height: 44, borderRadius: 12, background: C.teal, display: "grid", placeItems: "center", color: "#fff", fontSize: 26 }}>✦</span>
            Bandeja · CRM
            <span style={{ marginLeft: "auto", fontFamily: BODY, fontWeight: 500, fontSize: 24, color: "#7b8a8f" }}>Datos de ejemplo</span>
          </div>
          {ROWS.map(([n, s], i) => {
            const at = SYS + 22 + i * 11;
            const inK = seg(f, at, at + 10, Easing.bezier(0.2, 0.75, 0.25, 1));
            const ok = seg(f, at + 6, at + 12, outExpo);
            const mine = i === ROWS.length - 1;
            return (
              <div key={i} style={{ height: 104, display: "flex", alignItems: "center", gap: 22, padding: "0 34px", borderBottom: "2px solid #f1f5f4", opacity: inK, translate: `${(1 - inK) * 60}px 0`, background: mine && ok > 0.5 ? "#fff6e5" : "transparent" }}>
                <div style={{ width: 60, height: 60, borderRadius: 30, background: AV[i], color: "#fff", fontFamily: HEAD, fontWeight: 700, fontSize: 28, display: "grid", placeItems: "center" }}>{n.startsWith("+") ? "#" : n[0]}</div>
                <div style={{ flex: 1, fontFamily: BODY, fontWeight: 700, fontSize: 32, color: C.ink }}>{n}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: BODY, fontWeight: 700, fontSize: 28, color: mine ? "#c4861b" : C.teal, opacity: ok, scale: String(lerp(ok, 0.8, 1)) }}>
                  {mine ? "●" : "✓✓"} {s}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ position: "absolute", left: 70, right: 70, top: 1200, display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 150, letterSpacing: "-0.05em", color: left <= 4 ? C.teal : "#e46a5e", fontVariantNumeric: "tabular-nums", minWidth: 290 }}>{left}</div>
          <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 54, lineHeight: 1.05, color: C.ink }}>por revisar<br /><span style={{ color: "#7b8a8f", fontSize: 40 }}>solo los que importan</span></div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- Escena C · guárdalo (teal) ----------
const Save: React.FC = () => {
  const f = useCurrentFrame();
  const a = seg(f, SAVE, SAVE + 7, Easing.bezier(0.2, 1.6, 0.4, 1));
  const b = seg(f, SAVE + 14, SAVE + 22, Easing.bezier(0.2, 1.6, 0.4, 1));
  const mark = seg(f, SAVE + 6, SAVE + 20, outExpo);
  return (
    <AbsoluteFill style={{ background: C.teal, overflow: "hidden" }}>
      <svg width="420" height="520" viewBox="0 0 24 30" style={{ position: "absolute", right: -40, top: 120, opacity: 0.16, translate: `0 ${(1 - mark) * -200}px` }}>
        <path d="M2 1h20v28l-10-7-10 7z" fill="#fff" />
      </svg>
      <div style={{ position: "absolute", left: 70, right: 70, top: 520, fontFamily: HEAD, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 0.98 }}>
        <div style={{ fontSize: 150, color: "#fff", opacity: a, scale: String(lerp(a, 1.4, 1)), transformOrigin: "0% 50%" }}>Guárdalo</div>
        <div style={{ fontSize: 96, color: C.dark, marginTop: 16, opacity: b, scale: String(lerp(b, 1.4, 1)), transformOrigin: "0% 50%" }}>para tu próximo puente.</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Escena D · logo (≤1.5 s) ----------
const Logo: React.FC = () => {
  const f = useCurrentFrame();
  const l = seg(f, LOGO, LOGO + 12, outExpo);
  return (
    <AbsoluteFill style={{ background: C.dark, alignItems: "center", justifyContent: "center" }}>
      <Img src={staticFile("img/imago_blanco.png")} style={{ width: 380, opacity: l, scale: String(lerp(l, 0.9, 1)) }} />
      <div style={{ marginTop: 40, fontFamily: BODY, fontSize: 40, color: "rgba(255,255,255,.75)", opacity: l }}>Tu negocio, en automático.</div>
    </AbsoluteFill>
  );
};

export const ReelVacaciones: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.dark }}>
      {f < CUT && <Rain />}
      {f >= CUT && f < SYS && <AbsoluteFill style={{ background: "#fff" }} />}
      {f >= SYS && f < SAVE && <System />}
      {f >= SAVE && f < LOGO && <Save />}
      {f >= LOGO && <Logo />}
      {(f < CUT || (f >= SYS && f < LOGO)) && <KaraokeCaptions captions={captions as Caption[]} top={1560} />}

      <Audio src={staticFile("audio/reel_mar_vacaciones_voz.mp3")} volume={1} />
      {CHATS.map((_, i) => <Sfx key={i} at={Math.max(0, -6 + i * 4 + 6)} src={i % 2 ? "ui-popup-dry" : "ui-message-pop"} vol={0.42 - i * 0.03} />)}
      <Sfx at={104} src="swoosh-quick" vol={0.4} />
      {T_STAMPS.map(([w, at]) => <Sfx key={w} at={at} src="bass-hit-short" vol={0.45} />)}
      {/* CUT–SYS: silencio total */}
      <Sfx at={SYS + 2} src="sparkle-touch" vol={0.4} />
      {ROWS.slice(0, 4).map((_, i) => <Sfx key={i} at={SYS + 28 + i * 11} src="ui-select-click" vol={0.25} />)}
      <Sfx at={SAVE} src="transition-snap" vol={0.5} />
      <Sfx at={LOGO} src="swoosh-quick" vol={0.4} />
      <Sequence from={SYS} layout="none">
        <Audio src={staticFile("audio/pista_electrofunk_124bpm.mp3")} volume={(fr) => interpolate(fr, [0, 30, 210, 248], [0, 0.08, 0.08, 0], clamp)} />
      </Sequence>
    </AbsoluteFill>
  );
};
