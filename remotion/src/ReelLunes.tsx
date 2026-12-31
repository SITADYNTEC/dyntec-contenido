// R10 · Escena cinematográfica IA — "Primer lunes, 8 a.m.: el sistema ya contestó, cobró y apartó" (S6, jueves 2027-01-07)
// SIN VOZ: música (plantillas/audio/pista_pop_118bpm.mp3) + SFX; cortes en beatF(n).
// Clip Veo 3.1 Lite (dueño abre su local con café, 8 s) a sangre, gradación cálida + viñeta; el cartel con letras
// sin sentido del clip queda tapado por la banda del gancho y el encuadre (escala 1.18 anclada abajo).
// Tomas video-shotcraft (modo una toma):
//  · data/odometer-digit-roll → reloj "8:00" que rueda en el cuadro 1 (movimiento desde el primer frame).
//  · transition/circle-match-iris → la insignia circular "✓" late 2 veces con 2 anillos (30 f), el iris abre desde
//    SU centro (22→2100 px, 45 f inOut cubic) y la dona del nuevo plano crece en el MISMO centro (CX, CY constantes)
//    durante el iris; luego barrido + número sincronizados y ≥40 f de quietud.
// Datos de ejemplo.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { Audio, Video } from "@remotion/media";
import { C, HEAD, BODY, clamp, outExpo, outCubic, beatF } from "./brand";

export const LUNES_DURATION = 480;

const seg = (f: number, a: number, b: number, easing?: (n: number) => number) =>
  interpolate(f, [a, b], [0, 1], { ...clamp, easing });
const lerp = (k: number, a: number, b: number) => a + (b - a) * k;
const popE = Easing.bezier(0.34, 1.56, 0.64, 1);

const Sfx: React.FC<{ at: number; src: string; vol?: number }> = ({ at, src, vol = 0.6 }) => (
  <Sequence from={at} layout="none">
    <Audio src={staticFile(`sfx/${src}.mp3`)} volume={vol} />
  </Sequence>
);

// ancla del iris: un solo par de constantes para insignia, clip-path y dona
const CX = 540;
const CY = 1210;

const CHIPS: [string, string, number][] = [
  ["12 mensajes", "contestados", beatF(5)],
  ["3 pagos", "cobrados", beatF(7)],
  ["5 citas", "apartadas", beatF(9)],
];
const BADGE = beatF(11); // 168: entra la insignia
const PULSE = beatF(12); // 183: 2 latidos (30 f)
const IRIS = PULSE + 30; // 213: abre el iris
const SWEEP_END = IRIS + 80;
const TEAL = beatF(22); // 336
const LOGO = beatF(29); // 443

// odómetro de un dígito
const Digit: React.FC<{ from: number; to: number; start: number; dur: number; size: number }> = ({ from, to, start, dur, size }) => {
  const f = useCurrentFrame();
  const k = seg(f, start, start + dur, Easing.bezier(0.2, 0.9, 0.3, 1.04));
  const v = lerp(k, from, to);
  return (
    <span style={{ display: "inline-block", height: size, overflow: "hidden", lineHeight: `${size}px`, verticalAlign: "top" }}>
      <span style={{ display: "block", translate: `0 ${-v * size}px` }}>
        {Array.from({ length: 10 }, (_, d) => <span key={d} style={{ display: "block", height: size }}>{d}</span>)}
      </span>
    </span>
  );
};

const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const push = lerp(seg(f, 0, IRIS, Easing.linear), 1.18, 1.26);
  const hookIn = seg(f, 0, 8, outExpo);
  const sub = seg(f, beatF(2), beatF(2) + 10, outExpo);
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: String(push), transformOrigin: "50% 100%" }}>
        <Video src={staticFile("img/r10_clip_manana.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(1.08) contrast(1.05)" }} />
      </AbsoluteFill>
      {/* gradación de marca + viñeta */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(18,26,34,.92) 0%, rgba(18,26,34,.78) 22%, rgba(18,26,34,0) 42%, rgba(18,26,34,0) 70%, rgba(18,26,34,.55) 100%)" }} />
      <AbsoluteFill style={{ boxShadow: "inset 0 0 260px rgba(0,0,0,.55)" }} />
      {/* gancho: visible y en movimiento desde el cuadro 1 */}
      <div style={{ position: "absolute", left: 70, right: 70, top: 120, color: "#fff" }}>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 70, letterSpacing: "-0.02em", color: C.mint, opacity: lerp(hookIn, 0.5, 1), translate: `${(1 - hookIn) * -50}px 0` }}>Primer lunes del año</div>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 230, lineHeight: 1, letterSpacing: "-0.05em", fontVariantNumeric: "tabular-nums", display: "flex", alignItems: "flex-start" }}>
          <Digit from={7} to={8} start={0} dur={14} size={230} />
          <span>:</span>
          <Digit from={5} to={0} start={0} dur={18} size={230} />
          <Digit from={9} to={0} start={0} dur={20} size={230} />
          <span style={{ fontSize: 90, marginTop: 30, marginLeft: 18 }}>a.m.</span>
        </div>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 62, lineHeight: 1.05, opacity: sub, translate: `0 ${(1 - sub) * 20}px` }}>Y tu negocio <span style={{ color: C.mint }}>ya trabajó.</span></div>
      </div>
      {/* chips sobre el clip */}
      <div style={{ position: "absolute", left: 70, top: 760, display: "flex", flexDirection: "column", gap: 22 }}>
        {CHIPS.map(([a, b, at], i) => {
          const k = seg(f, at, at + 10, popE);
          return (
            <div key={a} style={{ display: "flex", alignItems: "center", gap: 22, padding: "20px 34px 20px 22px", borderRadius: 999, background: "rgba(255,255,255,.95)", boxShadow: "0 18px 40px rgba(0,0,0,.35)", opacity: Math.min(1, k * 3), translate: `${(1 - k) * -120}px 0`, scale: String(lerp(k, 0.9, 1)), transformOrigin: "0% 50%", width: "fit-content", marginLeft: i * 40 }}>
              <span style={{ width: 62, height: 62, borderRadius: 31, background: C.teal, color: "#fff", display: "grid", placeItems: "center", fontSize: 34, fontWeight: 700 }}>✓</span>
              <span style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 50, color: C.ink }}>{a}</span>
              <span style={{ fontFamily: BODY, fontWeight: 500, fontSize: 42, color: "#4a5559" }}>{b}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// insignia ancla (círculo verdadero) con 2 latidos + 2 anillos
const Badge: React.FC = () => {
  const f = useCurrentFrame();
  const inK = seg(f, BADGE, BADGE + 10, popE);
  const p1 = interpolate(f, [PULSE, PULSE + 7, PULSE + 14], [1, 1.15, 1], clamp);
  const p2 = interpolate(f, [PULSE + 15, PULSE + 22, PULSE + 29], [1, 1.15, 1], clamp);
  return (
    <>
      {[PULSE, PULSE + 15].map((s) => {
        const t = seg(f, s, s + 18, outCubic);
        if (f < s || t >= 1) return null;
        const r = lerp(t, 70, 170);
        return <div key={s} style={{ position: "absolute", left: CX - r, top: CY - r, width: r * 2, height: r * 2, borderRadius: "50%", border: `5px solid ${C.mint}`, opacity: 1 - t }} />;
      })}
      <div style={{ position: "absolute", left: CX - 70, top: CY - 70, width: 140, height: 140, borderRadius: "50%", background: C.teal, color: "#fff", display: "grid", placeItems: "center", fontSize: 76, fontWeight: 700, boxShadow: "0 0 0 8px rgba(255,255,255,.9), 0 20px 50px rgba(0,0,0,.4)", opacity: inK, scale: String(lerp(inK, 0.4, 1) * p1 * p2) }}>✓</div>
    </>
  );
};

// plano nuevo dentro del iris: dona concéntrica
const Donut: React.FC = () => {
  const f = useCurrentFrame();
  const r = interpolate(f, [IRIS, IRIS + 45], [22, 2100], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const ringR = interpolate(f, [IRIS, IRIS + 45], [22, 230], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const sweep = seg(f, IRIS + 18, SWEEP_END, Easing.bezier(0.3, 0, 0.2, 1));
  const n = Math.round(sweep * 20);
  const circ = 2 * Math.PI * ringR;
  const txt = seg(f, IRIS + 30, IRIS + 44, outExpo);
  const lab = seg(f, SWEEP_END - 6, SWEEP_END + 8, outExpo);
  return (
    <AbsoluteFill style={{ clipPath: `circle(${r}px at ${CX}px ${CY}px)`, background: C.paper }}>
      <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(18,26,34,.05) 2px,transparent 2px),linear-gradient(90deg,rgba(18,26,34,.05) 2px,transparent 2px)", backgroundSize: "90px 90px" }} />
      <div style={{ position: "absolute", left: 70, right: 70, top: 200, fontFamily: HEAD, fontWeight: 700, fontSize: 96, lineHeight: 1, letterSpacing: "-0.04em", color: C.ink, opacity: txt, translate: `0 ${(1 - txt) * 30}px` }}>
        Antes de que<br />abrieras la cortina:
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <circle cx={CX} cy={CY} r={ringR} fill="none" stroke="#dbe9e6" strokeWidth={44} />
        <circle cx={CX} cy={CY} r={ringR} fill="none" stroke={C.teal} strokeWidth={44} strokeLinecap="round" strokeDasharray={`${sweep * circ} ${circ}`} transform={`rotate(-90 ${CX} ${CY})`} />
      </svg>
      <div style={{ position: "absolute", left: CX - 220, width: 440, top: CY - 110, textAlign: "center", fontFamily: HEAD, fontWeight: 700, color: C.ink, opacity: seg(f, IRIS + 20, IRIS + 32) }}>
        <div style={{ fontSize: 170, lineHeight: 1, letterSpacing: "-0.05em", fontVariantNumeric: "tabular-nums" }}>{n}</div>
        <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: 38, color: "#4a5559" }}>pendientes listos</div>
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, top: 1540, display: "flex", justifyContent: "center", gap: 18, opacity: lab, translate: `0 ${(1 - lab) * 20}px` }}>
        {["Contestó", "Cobró", "Apartó"].map((w) => (
          <span key={w} style={{ padding: "16px 30px", borderRadius: 999, background: "#fff", border: `3px solid ${C.teal}`, fontFamily: HEAD, fontWeight: 700, fontSize: 42, color: C.teal }}>✓ {w}</span>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1690, textAlign: "center", fontFamily: BODY, fontSize: 26, color: "#7b8a8f" }}>Datos de ejemplo</div>
    </AbsoluteFill>
  );
};

const Teal: React.FC = () => {
  const f = useCurrentFrame();
  const a = seg(f, TEAL, TEAL + 7, popE);
  const b = seg(f, beatF(24), beatF(24) + 8, popE);
  const c = seg(f, beatF(26), beatF(26) + 10, outExpo);
  return (
    <AbsoluteFill style={{ background: C.teal, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 70, right: 70, top: 470, fontFamily: HEAD, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 0.98 }}>
        <div style={{ fontSize: 132, color: "#fff", opacity: a, scale: String(lerp(a, 1.4, 1)), transformOrigin: "0% 50%" }}>Tu negocio,</div>
        <div style={{ fontSize: 132, color: C.dark, opacity: b, scale: String(lerp(b, 1.4, 1)), transformOrigin: "0% 50%" }}>en automático.</div>
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, top: 900, fontFamily: BODY, fontWeight: 500, fontSize: 48, lineHeight: 1.3, color: "#fff", opacity: c, translate: `0 ${(1 - c) * 24}px` }}>
        Mándaselo a tu socio para que este lunes sea el último a mano.
      </div>
    </AbsoluteFill>
  );
};

const Logo: React.FC = () => {
  const f = useCurrentFrame();
  const l = seg(f, LOGO, LOGO + 12, outExpo);
  return (
    <AbsoluteFill style={{ background: C.dark, alignItems: "center", justifyContent: "center" }}>
      <Img src={staticFile("img/imago_blanco.png")} style={{ width: 380, opacity: l, scale: String(lerp(l, 0.9, 1)) }} />
    </AbsoluteFill>
  );
};

export const ReelLunes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {f < IRIS + 45 && <Scene />}
      {f >= BADGE && f < IRIS + 45 && <Badge />}
      {f >= IRIS && f < TEAL && <Donut />}
      {f >= TEAL && f < LOGO && <Teal />}
      {f >= LOGO && <Logo />}
      <Audio src={staticFile("audio/pista_pop_118bpm.mp3")} volume={(fr) => interpolate(fr, [0, 6, 440, 480], [0.5, 0.55, 0.55, 0], clamp)} />
      <Sfx at={0} src="clock-tick-single" vol={0.5} />
      {CHIPS.map(([a, , at]) => <Sfx key={a} at={at} src="ui-message-pop" vol={0.45} />)}
      <Sfx at={BADGE} src="ui-popup-dry" vol={0.4} />
      <Sfx at={IRIS - 2} src="air-whoosh-powerful" vol={0.4} />
      <Sfx at={SWEEP_END} src="sparkle-touch" vol={0.45} />
      <Sfx at={TEAL} src="transition-snap" vol={0.45} />
      <Sfx at={LOGO} src="swoosh-quick" vol={0.4} />
    </AbsoluteFill>
  );
};
