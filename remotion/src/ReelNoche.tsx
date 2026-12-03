// R10 · Escena cinematográfica IA — "Cliente escribe de noche y el asistente responde" (S4, sábado 2026-12-12)
// SIN VOZ: música (plantillas/audio/pista_pop_118bpm.mp3) + SFX; cortes en beatF(n).
// Fondo dominante oscuro (noche) → blanco (flash) → foto cálida de mañana → teal → oscuro.
// Medios IA: 1 clip Veo 3.1 Lite (6 s, 9:16, ferretería cerrada de noche) + 1 foto fija (mañana) animada con zoom/paneo.
// Tomas video-shotcraft (modo una toma):
//  · letterspace-materialize → "11:48 P.M." con trazo continuo, todos los caracteres con el mismo progreso.
//  · white-flash-logo-simplify-cut → la noche se "quema" a blanco (inQuad + pulso blur/brillo), el blanco se queda
//    y entra "9:00 A.M." plano con scale 0.96→1; luego corte duro a la mañana.
//  · ai-stream-response (versión chat) para las burbujas; odometer en "apartados anoche".
// Datos y conversación de ejemplo; negocio genérico.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { Audio, Video } from "@remotion/media";
import { C, HEAD, BODY, clamp, outExpo, outCubic, inOutCubic, beatF } from "./brand";

export const NOCHE_DURATION = 600;

const seg = (f: number, a: number, b: number, easing?: (n: number) => number) =>
  interpolate(f, [a, b], [0, 1], { ...clamp, easing });
const lerp = (k: number, a: number, b: number) => a + (b - a) * k;

const Sfx: React.FC<{ at: number; src: string; vol?: number }> = ({ at, src, vol = 0.6 }) => (
  <Sequence from={at} layout="none">
    <Audio src={staticFile(`sfx/${src}.mp3`)} volume={vol} />
  </Sequence>
);

const CLIP = beatF(4); // 61
const FLASH = beatF(15); // 229
const MORNING = beatF(19); // 290
const TEAL = beatF(27); // 413
const TEAL2 = beatF(29); // 443
const CTA = beatF(33); // 504

// ---------- Apertura: 11:48 P.M. ----------
const GLYPHS: Record<string, string> = {
  "1": "M 26 16 L 42 5 L 42 59",
  "4": "M 52 59 L 52 5 L 10 42 L 68 42",
  "8": "M 39 31 C 15 31, 15 5, 39 5 C 63 5, 63 31, 39 31 C 11 31, 11 59, 39 59 C 67 59, 67 31, 39 31",
  ":": "M 39 18 L 39 19 M 39 45 L 39 46",
  P: "M 12 59 L 12 5 L 44 5 C 64 5, 64 32, 44 32 L 12 32",
  M: "M 8 59 L 8 6 L 39 38 L 70 6 L 70 59",
};
const Clock: React.FC<{ text: string; start: number; dur: number; size: number; color: string }> = ({ text, start, dur, size, color }) => {
  const f = useCurrentFrame();
  const p = seg(f, start, start + dur);
  const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  const glow = p >= 1 ? 1 - seg(f, start + dur, start + dur + 8) : p > 0.7 ? (p - 0.7) / 0.3 : 0;
  return (
    <div style={{ display: "flex", gap: size * 0.18, alignItems: "center" }}>
      {text.split("").map((ch, i) =>
        ch === " " ? (
          <div key={i} style={{ width: size * 0.35 }} />
        ) : (
          <svg key={i} width={size * (ch === ":" ? 0.5 : 1)} height={size * 0.82} viewBox={ch === ":" ? "20 0 39 64" : "0 0 78 64"} style={{ overflow: "visible" }}>
            {p > 0 && (
              <path d={GLYPHS[ch]} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - e}
                style={{ filter: `drop-shadow(0 0 ${6 + glow * 12}px rgba(90,195,183,${0.35 + glow * 0.4}))` }} />
            )}
          </svg>
        ),
      )}
    </div>
  );
};

const Opening: React.FC = () => {
  const f = useCurrentFrame();
  const sub = seg(f, 34, 46, outExpo);
  return (
    <AbsoluteFill style={{ background: C.dark }}>
      <Img src={staticFile("img/r10_noche_first.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(18px) brightness(.45) saturate(.7)", scale: "1.1" }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 50 }}>
        <Clock text="11:48" start={3} dur={34} size={150} color="#f4faf9" />
        <Clock text="PM" start={3} dur={34} size={70} color={C.mint} />
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: "#fff", opacity: sub, translate: `0 ${(1 - sub) * 20}px`, marginTop: 40 }}>Tu negocio ya cerró.</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- Escena noche con chat ----------
type Msg = { who: "c" | "b"; text: string; at: number; meta?: string };
const CHAT: Msg[] = [
  { who: "c", text: "Buenas noches, ¿todavía tienen el taladro inalámbrico? Lo ocupo mañana temprano.", at: CLIP + 10, meta: "11:48 p.m." },
  { who: "b", text: "¡Hola! Sí, nos quedan 3. Te lo aparto y lo recoges desde las 9:00 a.m. ¿A nombre de quién?", at: CLIP + 72, meta: "11:48 p.m. · Asistente" },
  { who: "c", text: "Luis. ¡Gracias!", at: CLIP + 114, meta: "11:49 p.m." },
  { who: "b", text: "Listo, Luis. Apartado con folio A-0312.", at: CLIP + 140, meta: "11:49 p.m. · Asistente" },
];
const TYPING = CLIP + 44;

const Bubble: React.FC<{ m: Msg }> = ({ m }) => {
  const f = useCurrentFrame();
  const k = seg(f, m.at, m.at + 10, Easing.bezier(0.2, 0.75, 0.25, 1));
  const bot = m.who === "b";
  return (
    <div style={{ alignSelf: bot ? "flex-end" : "flex-start", maxWidth: "84%", opacity: k, translate: `0 ${(1 - k) * 22}px`, filter: `blur(${(1 - k) * 6}px)` }}>
      <div style={{ background: bot ? "rgba(0,148,129,.92)" : "rgba(255,255,255,.94)", color: bot ? "#fff" : C.ink, borderRadius: bot ? "28px 6px 28px 28px" : "6px 28px 28px 28px", padding: "18px 26px", fontFamily: BODY, fontSize: 36, lineHeight: 1.28, boxShadow: "0 14px 40px rgba(0,0,0,.35)" }}>
        {m.text}
      </div>
      <div style={{ fontFamily: BODY, fontSize: 22, color: "rgba(255,255,255,.75)", marginTop: 6, textAlign: bot ? "right" : "left" }}>{m.meta}</div>
    </div>
  );
};

const Night: React.FC = () => {
  const f = useCurrentFrame();
  const flashK = seg(f, FLASH, FLASH + 9, Easing.in(Easing.quad));
  const pulse = Math.sin(seg(f, FLASH, FLASH + 12) * Math.PI);
  const panel = seg(f, CLIP + 4, CLIP + 16, outExpo);
  const typingOn = f >= TYPING && f < CHAT[1].at;
  const chipK = seg(f, CHAT[3].at + 14, CHAT[3].at + 22, Easing.bezier(0.34, 1.56, 0.64, 1));
  // scroll suave del chat cuando hay muchos mensajes
  const scroll = seg(f, CHAT[2].at, CHAT[2].at + 14, outCubic) * 110 + seg(f, CHAT[3].at, CHAT[3].at + 14, outCubic) * 120;
  return (
    <AbsoluteFill style={{ background: C.dark, overflow: "hidden" }}>
      <AbsoluteFill style={{ filter: `blur(${pulse * 5}px) brightness(${1 + pulse * 1.2})` }}>
        <Sequence from={CLIP} layout="none">
          <Video src={staticFile("img/r10_noche_clip.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(.85) contrast(1.06)" }} />
        </Sequence>
        {/* duotono navy/teal suave + viñeta */}
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(18,26,34,.78) 0%, rgba(18,26,34,.35) 45%, rgba(0,148,129,.10) 100%)", mixBlendMode: "multiply" }} />
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 60%, transparent 45%, rgba(0,0,0,.55) 100%)" }} />
        <AbsoluteFill style={{ height: 620, backdropFilter: "blur(14px)", WebkitMaskImage: "linear-gradient(180deg, #000 70%, transparent 100%)", maskImage: "linear-gradient(180deg, #000 70%, transparent 100%)" }} />
        {/* chat */}
        <div style={{ position: "absolute", left: 50, right: 50, top: 150, height: 900, overflow: "hidden", opacity: panel, translate: `0 ${(1 - panel) * 30}px` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "0 10px 22px" }}>
            <div style={{ width: 64, height: 64, borderRadius: 32, background: C.teal, display: "grid", placeItems: "center", color: "#fff", fontFamily: HEAD, fontWeight: 700, fontSize: 30 }}>F</div>
            <div>
              <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: "#fff" }}>Ferretería · WhatsApp</div>
              <div style={{ fontFamily: BODY, fontSize: 24, color: C.mint }}>Cerrado · el asistente responde</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 22, translate: `0 ${-scroll}px` }}>
            {CHAT.map((m) => (f >= m.at ? <Bubble key={m.at} m={m} /> : null))}
            {typingOn && (
              <div style={{ alignSelf: "flex-end", background: "rgba(0,148,129,.92)", borderRadius: 28, padding: "18px 26px", display: "flex", gap: 10 }}>
                {[0, 1, 2].map((i) => (
                  <div key={i} style={{ width: 16, height: 16, borderRadius: 8, background: "#fff", opacity: 0.4 + 0.6 * Math.abs(Math.sin((f - TYPING) / 5 + i)) }} />
                ))}
              </div>
            )}
          </div>
        </div>
        {chipK > 0 && (
          <div style={{ position: "absolute", left: 0, right: 0, top: 1140, display: "flex", justifyContent: "center" }}>
            <div style={{ padding: "20px 36px", borderRadius: 999, background: "#fff", color: C.ink, fontFamily: HEAD, fontWeight: 700, fontSize: 44, scale: String(chipK), boxShadow: "0 20px 50px rgba(0,0,0,.4)" }}>
              <span style={{ color: C.teal }}>✓</span> Venta apartada mientras dormías
            </div>
          </div>
        )}
        <div style={{ position: "absolute", right: 50, bottom: 60, fontFamily: BODY, fontSize: 24, color: "rgba(255,255,255,.6)" }}>Escena generada con IA · conversación de ejemplo</div>
      </AbsoluteFill>
      {/* blanco que entra y se queda */}
      <AbsoluteFill style={{ background: "#fff", opacity: flashK }} />
      {f >= FLASH && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: seg(f, FLASH + 14, FLASH + 28, outCubic), scale: String(lerp(seg(f, FLASH + 14, FLASH + 34, outCubic), 0.96, 1)) }}>
          <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 210, letterSpacing: "-0.05em", color: C.teal }}>9:00</div>
          <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 48, letterSpacing: "0.4em", color: C.dark, marginTop: -10 }}>A.M.</div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ---------- Mañana ----------
const DIG = "0123456789";
const Morning: React.FC = () => {
  const f = useCurrentFrame();
  const z = lerp(seg(f, MORNING, TEAL, outCubic), 1.16, 1.02);
  const px = lerp(seg(f, MORNING, TEAL, inOutCubic), -30, 20);
  const tag = seg(f, MORNING + 14, MORNING + 24, Easing.bezier(0.34, 1.56, 0.64, 1));
  const card = seg(f, MORNING + 34, MORNING + 46, outExpo);
  const roll = seg(f, MORNING + 46, MORNING + 74, Easing.bezier(0.25, 0.8, 0.25, 1)) * 3;
  const lh = 140;
  return (
    <AbsoluteFill style={{ background: "#f6efe4", overflow: "hidden" }}>
      <Img src={staticFile("img/r10_manana_tienda.png")} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(z), translate: `${px}px 0` }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(18,26,34,.0) 50%, rgba(18,26,34,.55) 100%)" }} />
      {/* etiqueta sobre la caja */}
      <div style={{ position: "absolute", left: 560, top: 1020, rotate: "-6deg", scale: String(tag), opacity: tag }}>
        <div style={{ background: "#fff", borderRadius: 14, padding: "14px 22px", fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: C.ink, boxShadow: "0 12px 30px rgba(0,0,0,.3)", border: `4px solid ${C.teal}` }}>
          Apartado · Luis<br /><span style={{ fontFamily: BODY, fontWeight: 500, fontSize: 26, color: C.teal }}>Folio A-0312</span>
        </div>
      </div>
      {/* contador */}
      <div style={{ position: "absolute", left: 60, right: 60, top: 1450, borderRadius: 34, background: "rgba(18,26,34,.88)", padding: "30px 40px", display: "flex", alignItems: "center", gap: 30, opacity: card, translate: `0 ${(1 - card) * 40}px` }}>
        <div style={{ height: lh, overflow: "hidden" }}>
          <div style={{ translate: `0 ${-roll * lh}px` }}>
            {DIG.split("").map((d) => (
              <div key={d} style={{ height: lh, lineHeight: `${lh}px`, fontFamily: HEAD, fontWeight: 700, fontSize: 150, color: C.mint, fontVariantNumeric: "tabular-nums" }}>{d}</div>
            ))}
          </div>
        </div>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 52, lineHeight: 1.05, color: "#fff" }}>ventas apartadas<br /><span style={{ color: C.mint }}>anoche</span></div>
      </div>
      <div style={{ position: "absolute", right: 60, bottom: 50, fontFamily: BODY, fontSize: 24, color: "rgba(255,255,255,.75)" }}>Foto generada con IA · datos de ejemplo</div>
    </AbsoluteFill>
  );
};

// ---------- Teal tipográfico ----------
const Lines: React.FC = () => {
  const f = useCurrentFrame();
  const a = seg(f, TEAL, TEAL + 6, Easing.bezier(0.2, 1.6, 0.4, 1));
  const b = seg(f, TEAL2, TEAL2 + 6, Easing.bezier(0.2, 1.6, 0.4, 1));
  return (
    <AbsoluteFill style={{ background: C.teal, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,.06) 0 2px, transparent 2px 9px)" }} />
      <div style={{ position: "absolute", left: 70, right: 60, top: 470, fontFamily: HEAD, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 0.98 }}>
        <div style={{ fontSize: 100, color: C.dark, opacity: a, translate: `${(1 - a) * -80}px 0`, position: "relative", display: "inline-block" }}>
          Cerraste a las 8.
        </div>
        <div style={{ fontSize: 150, color: "#fff", marginTop: 50, opacity: b, scale: String(lerp(b, 1.4, 1)), transformOrigin: "0% 50%" }}>
          Tu asistente siguió vendiendo.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const l = seg(f, CTA, CTA + 16, outExpo);
  const t1 = seg(f, CTA + 10, CTA + 22, outExpo);
  const t2 = seg(f, CTA + 22, CTA + 34, outExpo);
  return (
    <AbsoluteFill style={{ background: C.dark }}>
      <Img src={staticFile("img/imago_blanco.png")} style={{ position: "absolute", left: 420, top: 300, width: 240, opacity: l, scale: String(lerp(l, 0.9, 1)) }} />
      <div style={{ position: "absolute", left: 70, right: 70, top: 690, textAlign: "center", fontFamily: HEAD, fontWeight: 700, fontSize: 70, lineHeight: 1.08, letterSpacing: "-0.03em", color: "#fff", opacity: t1 }}>
        Asistentes de WhatsApp<br /><span style={{ color: C.mint }}>para tu negocio</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 940, textAlign: "center", fontFamily: BODY, fontSize: 44, color: "rgba(255,255,255,.85)", opacity: t2 }}>Diagnóstico de 30 min sin costo</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1030, display: "flex", justifyContent: "center", opacity: t2 }}>
        <div style={{ padding: "24px 44px", borderRadius: 999, background: C.teal, color: "#fff", fontFamily: HEAD, fontWeight: 700, fontSize: 54 }}>WhatsApp 222 352 6054</div>
      </div>
    </AbsoluteFill>
  );
};

export const ReelNoche: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.dark }}>
      {f < CLIP && <Opening />}
      {f >= CLIP && f < MORNING && <Night />}
      {f >= MORNING && f < TEAL && <Morning />}
      {f >= TEAL && f < CTA && <Lines />}
      {f >= CTA && <Cta />}

      <Audio src={staticFile("audio/pista_pop_118bpm.mp3")} volume={(fr) => interpolate(fr, [0, 15, NOCHE_DURATION - 30, NOCHE_DURATION], [0, 0.55, 0.55, 0], clamp)} />
      <Sfx at={2} src="clock-tick-single" vol={0.5} />
      <Sfx at={CLIP - 4} src="air-whoosh-powerful" vol={0.35} />
      {CHAT.map((m) => <Sfx key={m.at} at={m.at} src={m.who === "c" ? "ui-message-pop" : "ui-popup-dry"} vol={0.5} />)}
      <Sfx at={CHAT[3].at + 14} src="sparkle-touch" vol={0.4} />
      <Sfx at={FLASH - 2} src="whoosh-fast" vol={0.5} />
      <Sfx at={FLASH + 8} src="bass-hit-short" vol={0.45} />
      <Sfx at={MORNING} src="camera-shutter-hard" vol={0.35} />
      <Sfx at={MORNING + 14} src="ui-select-click" vol={0.45} />
      <Sfx at={MORNING + 74} src="lock-quick" vol={0.35} />
      <Sfx at={TEAL} src="transition-snap" vol={0.5} />
      <Sfx at={TEAL2} src="bass-hit-short" vol={0.4} />
      <Sfx at={CTA} src="swoosh-quick" vol={0.45} />
    </AbsoluteFill>
  );
};
