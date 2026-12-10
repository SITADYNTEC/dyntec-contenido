// R2 · POV / humor — "POV: te piden factura y ya está hecha" (S5, sábado 2026-12-19)
// SIN VOZ: música (plantillas/audio/pista_pop_118bpm.mp3) + SFX; cortes en beatF(n).
// Fondo dominante OSCURO (#121a22) con banda de cine; un solo golpe teal en el cierre.
// Medios IA: 1 clip Veo 3.1 Lite (8 s, mostrador de tienda de electrónica genérica, solo una mano, sin rostros ni marcas).
// Tomas video-shotcraft (modo una toma):
//  · rhythm/speed-ramp-freeze (variante "congelar y marcar") → el número de cuadro del clip se remapea:
//    corre a ~1x, se CONGELA en seco (pendiente 0) cuando el celular toca el mostrador, plumón teal dibuja una elipse
//    en 8 f con temblor feTurbulence (scale 7) + flecha en 6 f; luego descongela a ~3x con desenfoque y corte.
//  · outro/ui-to-brand-morph (variante B input-morph-assemble) → la tarjeta "Factura lista" se encoge con un solo
//    resorte (x/y/w/h/radio) a cápsula; el isotipo cae desde fuera de cuadro y la cápsula "respira".
//  · efectos para clip IA: viñeta + leve tinte teal.
// Datos fiscales enmascarados y ficticios (RFC oculto, venta de ejemplo).
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, spring, Easing } from "remotion";
import { Audio } from "@remotion/media";
import { C, HEAD, BODY, clamp, outExpo, outCubic, beatF, pop } from "./brand";

export const FACTURA_DURATION = 590;

const Sfx: React.FC<{ at: number; src: string; vol?: number }> = ({ at, src, vol = 0.6 }) => (
  <Sequence from={at} layout="none">
    <Audio src={staticFile(`sfx/${src}.mp3`)} volume={vol} />
  </Sequence>
);

const FREEZE = beatF(8); // 122
const THAW = FREEZE + 50; // 172
const UI = beatF(12); // 183
const PUNCH = beatF(24); // 366
const MORPH = beatF(29); // 443
const CTA = beatF(33); // 504

// remapeo de cuadro del clip (30 fps extraídos, f001…f240)
const srcFrame = (f: number) => {
  if (f < FREEZE) return interpolate(f, [0, FREEZE], [8, 129]);
  if (f < THAW) return 129;
  return interpolate(f, [THAW, UI], [129, 165], clamp);
};

const Clip: React.FC<{ f: number }> = ({ f }) => {
  const sf = Math.max(1, Math.min(240, Math.round(srcFrame(f)) + 1));
  const blur = f >= THAW ? interpolate(f, [THAW, UI], [0, 10], clamp) : 0;
  const frozen = f >= FREEZE && f < THAW;
  const flash = f >= FREEZE ? interpolate(f, [FREEZE, FREEZE + 3], [0.6, 0], clamp) : 0;
  return (
    <div style={{ position: "absolute", left: 0, top: 510, width: 1080, height: 900, overflow: "hidden" }}>
      <Img src={staticFile(`img/r2frames/f${String(sf).padStart(3, "0")}.jpg`)} style={{ position: "absolute", height: 900, width: 1600, left: -335, top: 0, filter: `blur(${blur}px) ${frozen ? "saturate(.75) contrast(1.05)" : ""}` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 45%, rgba(18,26,34,.75) 100%)" }} />
      <AbsoluteFill style={{ background: "rgba(0,148,129,.10)", mixBlendMode: "color" }} />
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </div>
  );
};

// Plumón: elipse 8 f + flecha 6 f, temblor feTurbulence
const Marker: React.FC<{ f: number }> = ({ f }) => {
  const t = f - FREEZE - 4;
  const draw = interpolate(t, [0, 8], [0, 1], { ...clamp, easing: outCubic });
  const arrow = interpolate(t, [8, 14], [0, 1], { ...clamp, easing: outCubic });
  const label = pop(f, FREEZE + 18, 10);
  const out = interpolate(f, [THAW, THAW + 8], [1, 0], clamp);
  if (t < 0) return null;
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <defs>
          <filter id="wob">
            <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed={Math.floor(f / 3)} />
            <feDisplacementMap in="SourceGraphic" scale="7" />
          </filter>
        </defs>
        <g filter="url(#wob)" fill="none" stroke={C.mint} strokeWidth={12} strokeLinecap="round">
          <ellipse cx={560} cy={1150} rx={200} ry={95} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} transform="rotate(-6 560 1150)" />
          <path d="M 860 520 C 900 700, 820 900, 720 1030" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - arrow} />
          <path d="M 690 980 L 715 1040 L 775 1010" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - arrow} />
        </g>
      </svg>
      <div style={{ position: "absolute", right: 50, top: 400, rotate: "4deg", background: C.mint, color: C.dark, padding: "16px 30px", borderRadius: 18, fontFamily: HEAD, fontWeight: 700, fontSize: 54, opacity: label, scale: String(0.8 + 0.2 * label) }}>
        “¿Me da factura?”
      </div>
    </AbsoluteFill>
  );
};

const PovText: React.FC<{ f: number }> = ({ f }) => {
  const words = [
    { w: "POV:", at: 0, c: C.mint, s: 120 },
    { w: "te piden", at: beatF(1), c: "#fff", s: 96 },
    { w: "factura", at: beatF(2), c: "#fff", s: 96 },
  ];
  const out = interpolate(f, [FREEZE - 4, FREEZE], [1, 0.0], clamp);
  return (
    <div style={{ position: "absolute", top: 140, left: 60, right: 60, display: "flex", flexWrap: "wrap", gap: "0 28px", alignItems: "baseline", opacity: out }}>
      {words.map((w) => {
        const k = interpolate(f, [w.at, w.at + 6], [0, 1], { ...clamp, easing: outExpo });
        return (
          <span key={w.w} style={{ fontFamily: HEAD, fontWeight: 700, fontSize: w.s, color: w.c, opacity: k, translate: `0 ${(1 - k) * 40}px`, display: "inline-block" }}>
            {w.w}
          </span>
        );
      })}
      <div style={{ width: "100%", fontFamily: BODY, fontWeight: 500, fontSize: 40, color: "rgba(255,255,255,.7)", marginTop: 18, opacity: interpolate(f, [beatF(4), beatF(4) + 8], [0, 1], clamp) }}>
        Tienda de electrónica · 6:40 p.m.
      </div>
    </div>
  );
};

// ---------- Interfaz de facturación ----------
const Field: React.FC<{ f: number; at: number; label: string; value: string }> = ({ f, at, label, value }) => {
  const k = pop(f, at, 8);
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 0", borderBottom: "2px solid #eef4f3", fontFamily: BODY, fontSize: 36 }}>
      <span style={{ color: C.gray }}>{label}</span>
      <span style={{ fontWeight: 700, color: C.ink, opacity: k, translate: `${(1 - k) * 30}px 0`, display: "flex", gap: 12, alignItems: "center" }}>
        {value}
        <span style={{ color: C.teal, fontSize: 30 }}>✓</span>
      </span>
    </div>
  );
};

const Invoice: React.FC<{ f: number }> = ({ f }) => {
  const enter = interpolate(f, [UI, UI + 10], [0, 1], { ...clamp, easing: outExpo });
  const press = interpolate(f, [beatF(13), beatF(13) + 3, beatF(13) + 7], [1, 0.9, 1], clamp);
  const formK = interpolate(f, [beatF(13) + 6, beatF(14)], [0, 1], { ...clamp, easing: outCubic });
  const prog = interpolate(f, [beatF(18), beatF(20)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const done = pop(f, beatF(20), 12);
  const chips = [pop(f, beatF(22), 10), pop(f, beatF(22) + 8, 10)];
  const out = interpolate(f, [PUNCH - 6, PUNCH], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: C.dark, opacity: out }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(90,195,183,.12) 2px, transparent 2.5px)", backgroundSize: "40px 40px" }} />
      <div style={{ position: "absolute", top: 140, width: "100%", textAlign: "center", fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: "#fff", opacity: enter }}>
        Mientras tanto, en tu sistema…
      </div>
      <div style={{ position: "absolute", left: 80, width: 920, top: 300, background: "#fff", borderRadius: 40, padding: "40px 46px", boxShadow: "0 40px 90px rgba(0,0,0,.45)", opacity: enter, translate: `0 ${(1 - enter) * 120}px` }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: BODY, fontSize: 32, color: C.gray }}>
          <span>Venta #2318</span>
          <span>Hoy · 18:40</span>
        </div>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 52, color: C.ink, marginTop: 10 }}>Audífonos inalámbricos</div>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 60, color: C.teal, marginTop: 4 }}>$899.00</div>
        {f < beatF(13) + 6 ? (
          <div style={{ marginTop: 30, background: C.teal, color: "#fff", borderRadius: 999, textAlign: "center", padding: "24px 0", fontFamily: HEAD, fontWeight: 700, fontSize: 46, scale: String(press) }}>Facturar</div>
        ) : (
          <div style={{ marginTop: 20, opacity: formK }}>
            <div style={{ fontFamily: BODY, fontSize: 28, color: C.teal, fontWeight: 700, marginBottom: 6 }}>Cliente frecuente · datos guardados</div>
            <Field f={f} at={beatF(14)} label="RFC" value="•••• ••••• K21" />
            <Field f={f} at={beatF(15)} label="Régimen" value="612" />
            <Field f={f} at={beatF(16)} label="Uso de CFDI" value="G03" />
            <Field f={f} at={beatF(17)} label="C.P." value="72000" />
            <div style={{ marginTop: 28, height: 22, borderRadius: 11, background: "#e3efed", overflow: "hidden", opacity: f >= beatF(18) ? 1 : 0 }}>
              <div style={{ width: `${prog * 100}%`, height: "100%", background: C.teal }} />
            </div>
            <div style={{ fontFamily: BODY, fontSize: 30, color: C.gray, marginTop: 10, opacity: f >= beatF(18) && f < beatF(20) ? 1 : 0 }}>Timbrando…</div>
          </div>
        )}
      </div>
      <div style={{ position: "absolute", left: 80, width: 920, top: 1330, background: C.teal, borderRadius: 34, padding: "34px 40px", opacity: done, scale: String(0.85 + 0.15 * done), display: "flex", alignItems: "center", gap: 24, boxShadow: "0 30px 70px rgba(0,148,129,.35)" }}>
        <div style={{ width: 84, height: 84, borderRadius: 999, background: "#fff", color: C.teal, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 54, fontWeight: 700 }}>✓</div>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 62, color: "#fff" }}>Factura lista</div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 10 }}>
          {["PDF", "XML"].map((b) => (
            <span key={b} style={{ background: C.dark, color: "#fff", borderRadius: 12, padding: "8px 16px", fontFamily: BODY, fontWeight: 700, fontSize: 28 }}>{b}</span>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", top: 1560, width: "100%", display: "flex", justifyContent: "center", gap: 20 }}>
        {["Enviada por WhatsApp", "y por correo"].map((c, i) => (
          <span key={c} style={{ opacity: chips[i], translate: `0 ${(1 - chips[i]) * 30}px`, background: "#fff", color: C.ink, borderRadius: 999, padding: "16px 30px", fontFamily: BODY, fontWeight: 700, fontSize: 34 }}>
            {c}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Golpes de texto ----------
const LINES = [
  { t: "Sin capturar.", at: PUNCH },
  { t: "Sin esperar.", at: beatF(25) + 4 },
  { t: "Sin “se la mando mañana”.", at: beatF(26) + 8 },
];
const Punch: React.FC<{ f: number }> = ({ f }) => {
  const cur = [...LINES].reverse().find((l) => f >= l.at)!;
  const k = interpolate(f, [cur.at, cur.at + 5], [1.15, 1], { ...clamp, easing: outExpo });
  const last = cur === LINES[2];
  return (
    <AbsoluteFill style={{ background: C.dark, alignItems: "center", justifyContent: "center", padding: 80 }}>
      <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: last ? 110 : 150, lineHeight: 1.05, color: last ? C.mint : "#fff", textAlign: "center", scale: String(k) }}>{cur.t}</div>
    </AbsoluteFill>
  );
};

// ---------- Cierre ui-to-brand-morph B ----------
const Morph: React.FC = () => {
  const f = useCurrentFrame(); // local
  const { fps } = useVideoConfig();
  const sp = spring({ frame: f - 2, fps, config: { damping: 13, stiffness: 90 } });
  const w = interpolate(sp, [0, 1], [920, 300]);
  const h = interpolate(sp, [0, 1], [150, 108]);
  const r = interpolate(sp, [0, 1], [34, 54]);
  const y = interpolate(sp, [0, 1], [1330, 1040]);
  const textOut = interpolate(f, [0, 8], [1, 0], clamp);
  const drop = spring({ frame: f - 16, fps, config: { damping: 12 } });
  const breathe = f > 40 ? 1 + 0.03 * Math.sin((f - 40) * 0.18) : 1;
  const tag = interpolate(f, [beatF(31) - MORPH, beatF(31) - MORPH + 10], [0, 1], { ...clamp, easing: outExpo });
  const cta = interpolate(f, [CTA - MORPH, CTA - MORPH + 12], [0, 1], { ...clamp, easing: outExpo });
  const bgTeal = interpolate(f, [0, 10], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: C.dark }}>
      <AbsoluteFill style={{ background: C.teal, opacity: bgTeal, clipPath: `circle(${bgTeal * 120}% at 50% 60%)` }} />
      <div style={{ position: "absolute", left: 540 - w / 2, top: y - (h - 150) / 2, width: w, height: h, borderRadius: r, background: sp > 0.5 ? "#fff" : C.teal, border: "5px solid #fff", boxSizing: "border-box", scale: String(breathe), display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 62, color: "#fff", opacity: textOut }}>✓ Factura lista</span>
        <span style={{ position: "absolute", fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: C.teal, opacity: interpolate(sp, [0.6, 0.9], [0, 1], clamp) }}>dyntec.com.mx</span>
      </div>
      <Img src={staticFile("img/iso_blanco.png")} style={{ position: "absolute", left: 540 - 85, top: interpolate(drop, [0, 1], [-500, 520]), height: 450, opacity: drop > 0.01 ? 1 : 0, scale: String(breathe) }} />
      <div style={{ position: "absolute", top: 1230, width: "100%", textAlign: "center", fontFamily: HEAD, fontWeight: 700, fontSize: 84, color: "#fff", lineHeight: 1.1, opacity: tag, translate: `0 ${(1 - tag) * 30}px` }}>
        Tu negocio,<br />en automático.
      </div>
      <div style={{ position: "absolute", top: 1500, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", opacity: cta }}>
        <div style={{ background: C.dark, color: "#fff", borderRadius: 999, padding: "20px 42px", fontFamily: HEAD, fontWeight: 700, fontSize: 48 }}>WhatsApp 222 352 6054</div>
        <div style={{ marginTop: 20, fontFamily: BODY, fontWeight: 500, fontSize: 36, color: C.dark }}>Diagnóstico de 30 min sin costo · dyntec.com.mx</div>
      </div>
    </AbsoluteFill>
  );
};

export const ReelFactura: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.dark }}>
      {f < UI && (
        <>
          <Clip f={f} />
          <PovText f={f} />
          <Marker f={f} />
        </>
      )}
      {f >= UI && f < PUNCH && <Invoice f={f} />}
      {f >= PUNCH && f < MORPH && <Punch f={f} />}
      <Sequence from={MORPH}>
        <Morph />
      </Sequence>

      <Audio src={staticFile("audio/pista_pop_118bpm.mp3")} volume={(fr) => interpolate(fr, [0, 4, 550, 590], [0.75, 0.8, 0.8, 0], clamp)} />
      <Sequence durationInFrames={FREEZE} layout="none">
        <Audio src={staticFile("img/r2_clip_mostrador.mp4")} volume={0.3} />
      </Sequence>
      <Sfx at={0} src="whoosh-fast" vol={0.4} />
      <Sfx at={FREEZE} src="camera-shutter-hard" vol={0.6} />
      <Sfx at={FREEZE + 4} src="swoosh-quick" vol={0.3} />
      <Sfx at={FREEZE + 18} src="ui-popup-dry" vol={0.45} />
      <Sfx at={THAW} src="air-whoosh-powerful" vol={0.45} />
      <Sfx at={beatF(13)} src="ui-select-click" vol={0.6} />
      {[14, 15, 16, 17].map((b) => (
        <Sfx key={b} at={beatF(b)} src="clock-tick-single" vol={0.45} />
      ))}
      <Sfx at={beatF(20)} src="sparkle-touch" vol={0.5} />
      <Sfx at={beatF(22)} src="ui-message-pop" vol={0.5} />
      <Sfx at={beatF(22) + 8} src="ui-message-pop" vol={0.45} />
      {LINES.map((l) => (
        <Sfx key={l.t} at={l.at} src="transition-snap" vol={0.4} />
      ))}
      <Sfx at={MORPH} src="whoosh-fast" vol={0.45} />
      <Sfx at={MORPH + 30} src="bass-hit-short" vol={0.55} />
      <Sfx at={CTA} src="swoosh-quick" vol={0.4} />
    </AbsoluteFill>
  );
};
