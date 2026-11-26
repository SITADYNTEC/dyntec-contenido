// R4 · Producto en acción 2.5D — "Pedido sugerido vs. Excel" (S3 Sucursales, martes 2026-12-01)
// Voz Pablo Rosete + subtítulos karaoke. Fondo claro dominante.
// Tomas video-shotcraft: steep-tilt-glide (Excel inclinado), depth-layer-moves · multiplane
// (CRM en 3 capas de profundidad 0.35/0.7/1.4), cursor-flyover + crash-zoom-punch (clic en Aprobar),
// cierre ui-strip-away-outro (la UI se evapora y sólo queda el botón, que se vuelve CTA).
// Todos los datos son ficticios.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { Audio } from "@remotion/media";
import { C, HEAD, BODY, clamp, outExpo, outCubic, inOutCubic } from "./brand";
import { KaraokeCaptions } from "./Captions";
import captions from "./data/pedido_captions.json";
import type { Caption } from "@remotion/captions";

export const PEDIDO_DURATION = 765;

const seg = (f: number, a: number, b: number, easing?: (n: number) => number) =>
  interpolate(f, [a, b], [0, 1], { ...clamp, easing });
const lerp = (k: number, a: number, b: number) => a + (b - a) * k;
const rnd = (a: number) => {
  const x = Math.sin(a * 127.3) * 43758.5453;
  return x - Math.floor(x);
};

const Sfx: React.FC<{ at: number; src: string; vol?: number }> = ({ at, src, vol = 0.6 }) => (
  <Sequence from={at} layout="none">
    <Audio src={staticFile(`sfx/${src}.mp3`)} volume={vol} />
  </Sequence>
);

// ---------- Escena A: el Excel de los lunes (0–195) ----------
const XL_COLS = ["Producto", "Centro", "Norte", "Sur", "Oriente"];
const XL_ROWS = ["Tornillo 1/4", "Pintura 4 L", "Cinta teflón", "Brocha 3\"", "Silicón", "Lija 120", "Foco LED", "Cable #12", "Taquete 5/16"];

const SceneExcel: React.FC = () => {
  const f = useCurrentFrame();
  const push = seg(f, 0, 195, Easing.bezier(0.33, 0, 0.2, 1));
  const tilt = lerp(push, 24, 12);
  const yaw = lerp(push, -18, -8);
  const sc = lerp(push, 0.92, 1.18);
  const clockIn = seg(f, 0, 14, outExpo);
  const guessOn = f >= 135;
  const out = seg(f, 183, 195, Easing.in(Easing.quad));
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      {/* reloj tipográfico asimétrico */}
      <div style={{ position: "absolute", left: 70, top: 170, fontFamily: HEAD, fontWeight: 700, color: C.ink, opacity: clockIn * (1 - out), translate: `${(1 - clockIn) * -80}px 0` }}>
        <div style={{ fontSize: 54, letterSpacing: "0.12em", color: C.gray }}>LUNES</div>
        <div style={{ fontSize: 190, lineHeight: 0.95, letterSpacing: "-0.04em" }}>
          8:00<span style={{ fontSize: 70, color: C.teal }}> a.m.</span>
        </div>
      </div>
      {/* hoja inclinada */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", perspective: 1400 }}>
        <div
          style={{
            width: 900,
            background: "#fff",
            borderRadius: 14,
            boxShadow: "0 40px 80px rgba(18,26,34,0.18)",
            transform: `scale(${sc * (1 + out * 0.6)}) rotateX(${tilt}deg) rotateY(${yaw}deg)`,
            transformOrigin: "50% 30%",
            opacity: seg(f, 20, 34) * (1 - out),
            overflow: "hidden",
            fontFamily: BODY,
          }}
        >
          <div style={{ background: "#1f6f43", color: "#fff", padding: "14px 22px", fontSize: 26, fontWeight: 500 }}>pedido_semana_FINAL_v3 (2).xlsx</div>
          <div style={{ display: "grid", gridTemplateColumns: "240px repeat(4, 1fr)", fontSize: 26 }}>
            {XL_COLS.map((c) => (
              <div key={c} style={{ background: "#eef1f0", padding: "12px 14px", borderRight: "1px solid #d8dcdb", borderBottom: "1px solid #d8dcdb", fontWeight: 700, color: "#3b4a46" }}>
                {c}
              </div>
            ))}
            {XL_ROWS.map((r, i) => (
              <React.Fragment key={r}>
                <div style={{ padding: "12px 14px", borderRight: "1px solid #e3e6e5", borderBottom: "1px solid #e3e6e5", color: "#2b3633" }}>{r}</div>
                {[0, 1, 2, 3].map((j) => {
                  const k = i * 4 + j;
                  const flick = f > 60 && rnd(k + Math.floor(f / 6)) > 0.72;
                  const isGuess = guessOn && i === 2 && j === 1;
                  const typed = "¿120? ¿80?".slice(0, Math.max(0, Math.floor((f - 140) / 3)));
                  const err = f > 95 && (k === 6 || k === 19 || k === 29);
                  return (
                    <div
                      key={j}
                      style={{
                        padding: "12px 14px",
                        borderRight: "1px solid #e3e6e5",
                        borderBottom: "1px solid #e3e6e5",
                        textAlign: "right",
                        color: err ? "#c0392b" : "#55605d",
                        background: isGuess ? "#fff4c2" : err ? "#fdecea" : flick ? "#f5f7f6" : "#fff",
                        outline: isGuess ? `3px solid ${C.ink}` : undefined,
                        fontWeight: isGuess ? 700 : 400,
                      }}
                    >
                      {isGuess ? typed : err ? "#¡REF!" : flick ? "¿?" : String(10 + Math.floor(rnd(k * 3.1) * 90))}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
      {/* nota adhesiva */}
      <div
        style={{
          position: "absolute",
          right: 60,
          top: 470,
          width: 280,
          padding: "26px 24px",
          background: "#ffe98a",
          fontFamily: HEAD,
          fontWeight: 700,
          fontSize: 40,
          color: C.ink,
          rotate: `${lerp(seg(f, 62, 76, outExpo), -30, 6)}deg`,
          scale: String(seg(f, 62, 76, Easing.bezier(0.34, 1.56, 0.64, 1))),
          boxShadow: "0 18px 30px rgba(0,0,0,0.15)",
          opacity: 1 - out,
        }}
      >
        ¿cuánto pido esta semana?
      </div>
    </AbsoluteFill>
  );
};

// ---------- Escenas B–E: el CRM en capas ----------
const BRANCHES = [
  { n: "Sucursal Centro", q: 148 },
  { n: "Sucursal Norte", q: 96 },
  { n: "Sucursal Sur", q: 122 },
  { n: "Sucursal Oriente", q: 74 },
  { n: "Sucursal Poniente", q: 110 },
];

const Chip: React.FC<{ label: string; on: number; f: number }> = ({ label, on, f }) => {
  const k = seg(f, on, on + 8, outCubic);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "12px 20px",
        borderRadius: 40,
        fontFamily: BODY,
        fontWeight: 700,
        fontSize: 28,
        background: k > 0.5 ? C.teal : "#eef4f3",
        color: k > 0.5 ? "#fff" : "#7b8a88",
        scale: String(1 + Math.sin(k * Math.PI) * 0.08),
      }}
    >
      <span style={{ fontSize: 26 }}>{k > 0.5 ? "✓" : "○"}</span>
      {label}
    </div>
  );
};

// reloj local: f = frame global; strip = 0..1 por capa
const stripStyle = (f: number, start: number, dx: number, dy: number) => {
  const p = seg(f, start, start + 14, Easing.in(Easing.quad));
  return { opacity: 1 - p, translate: `${dx * p}px ${dy * p}px` };
};

const CLICK = 461; // 15.36 s "clic"
const STRIP = 566; // 18.9 s "Agenda"

const SceneCrm: React.FC = () => {
  const g = useCurrentFrame(); // local 0 = 192
  const f = g + 192;
  // multiplane drive (B) → se asienta en C
  const drive = interpolate(f, [192, 330, 400], [380, 60, 0], { ...clamp, easing: Easing.bezier(0.35, 0, 0.25, 1) });
  const enter = seg(f, 192, 206, outExpo);
  // cursor flyover hacia "Aprobar"
  const cur = seg(f, 398, CLICK - 4, Easing.bezier(0.45, 0, 0.2, 1));
  const curX = lerp(cur, 980, 700) + Math.sin(cur * Math.PI) * -120;
  const curY = lerp(cur, 1620, 1338) + Math.sin(cur * Math.PI) * 90;
  const press = interpolate(f, [CLICK, CLICK + 3, CLICK + 9], [1, 0.9, 1], clamp);
  const approved = f >= CLICK + 2;
  // crash-zoom punch al clic (único golpe de cámara del reel)
  const punch = interpolate(f, [CLICK, CLICK + 4, CLICK + 22], [1, 1.09, 1.03], { ...clamp, easing: outCubic });
  const camY = interpolate(f, [CLICK, CLICK + 22], [0, -40], { ...clamp, easing: outCubic });
  // KPI (D)
  const k1 = seg(f, 483, 503, outExpo);
  const k2 = seg(f, 519, 539, outExpo);
  // botón → CTA (E)
  const mv = seg(f, STRIP + 18, STRIP + 40, inOutCubic);
  const ctaText = seg(f, STRIP + 34, STRIP + 46);
  const after = seg(f, STRIP + 44, STRIP + 60, outExpo);
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      {/* capa fondo 0.35x: tablero desenfocado */}
      <div style={{ position: "absolute", inset: -200, translate: `${-drive * 0.35}px 0`, filter: "blur(3px) saturate(0.9)", opacity: 0.55 * (1 - seg(f, STRIP, STRIP + 16)) }}>
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} style={{ position: "absolute", left: 120 + (i % 4) * 360, top: 160 + Math.floor(i / 4) * 420, width: 300, height: 340, borderRadius: 20, background: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,0.06)" }}>
            <div style={{ margin: 24, height: 18, width: 160, borderRadius: 9, background: "#d9e7e5" }} />
            <div style={{ margin: 24, height: 160, borderRadius: 12, background: i % 3 ? "#e8f3f1" : "#cfe9e5" }} />
          </div>
        ))}
      </div>
      {/* capa media 0.7x: la pantalla del CRM (lectura principal) */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, translate: `${-drive * 0.7}px ${camY}px`, scale: String(punch * lerp(enter, 0.94, 1)), opacity: enter }}>
        <div style={{ position: "absolute", left: 60, top: 290, width: 960, borderRadius: 30, background: `rgba(255,255,255,${1 - seg(f, STRIP + 22, STRIP + 36)})`, boxShadow: `0 30px 70px rgba(18,26,34,${0.14 * (1 - seg(f, STRIP + 22, STRIP + 36))})`, fontFamily: BODY, overflow: "visible" }}>
          {/* encabezado */}
          <div style={{ ...stripStyle(f, STRIP + 4, 0, -60), display: "flex", alignItems: "center", gap: 16, padding: "30px 36px", borderBottom: "1px solid #e6eeed" }}>
            <Img src={staticFile("img/iso_color.png")} style={{ width: 54 }} />
            <div>
              <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.ink }}>Pedido sugerido</div>
              <div style={{ fontSize: 24, color: C.gray }}>Semana 49 · 5 sucursales · datos de ejemplo</div>
            </div>
          </div>
          {/* fuentes de datos */}
          <div style={{ ...stripStyle(f, STRIP + 8, -120, 0), display: "flex", gap: 14, padding: "26px 36px 10px" }}>
            <Chip label="Ventas" on={245} f={f} />
            <Chip label="Existencias" on={262} f={f} />
            <Chip label="Temporada" on={290} f={f} />
          </div>
          {/* tabla por sucursal */}
          <div style={{ padding: "10px 36px 20px" }}>
            {BRANCHES.map((b, i) => {
              const on = 318 + i * 9;
              const rk = seg(f, on, on + 12, outExpo);
              const num = Math.round(b.q * seg(f, on + 4, on + 30, outCubic));
              const s = stripStyle(f, STRIP + 12 + i * 3, i % 2 ? 90 : -90, 0);
              return (
                <div key={b.n} style={{ ...s, opacity: rk * s.opacity, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 0", borderBottom: "1px solid #eef3f2", translate: `${(1 - rk) * 60 + parseFloat(String(s.translate))}px 0` }}>
                  <div style={{ fontSize: 32, color: C.ink, fontWeight: 500 }}>{b.n}</div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                    <span style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.teal, fontVariantNumeric: "tabular-nums" }}>{num}</span>
                    <span style={{ fontSize: 24, color: C.gray }}>piezas</span>
                  </div>
                </div>
              );
            })}
          </div>
          {/* KPI */}
          <div style={{ display: "flex", gap: 18, padding: "6px 36px 24px" }}>
            {[
              { t: "Faltantes", k: k1, from: 0.9, to: 0.28, st: STRIP + 30, on: 483 },
              { t: "Producto parado", k: k2, from: 0.8, to: 0.3, st: STRIP + 26, on: 519 },
            ].map((m) => {
              const s = stripStyle(f, m.st, 0, 60);
              return (
                <div key={m.t} style={{ ...s, opacity: m.k * s.opacity, flex: 1, padding: "18px 20px", borderRadius: 18, background: "#f4faf9" }}>
                  <div style={{ fontSize: 26, color: C.ink, fontWeight: 700 }}>{m.t} ↓</div>
                  <div style={{ marginTop: 12, height: 18, borderRadius: 9, background: "#e2ecea" }}>
                    <div style={{ height: 18, borderRadius: 9, width: `${lerp(seg(f, m.on + 8, m.on + 30, outCubic), m.from, m.to) * 100}%`, background: f > m.on + 20 ? C.mint : C.red }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ height: 120 }} />
        </div>
        {/* botón Aprobar: sobrevive al strip y se vuelve CTA */}
        <div
          style={{
            position: "absolute",
            left: lerp(mv, 560, 90),
            top: lerp(mv, 1290, 900),
            width: lerp(mv, 420, 900),
            height: lerp(mv, 96, 190),
            borderRadius: lerp(mv, 48, 40),
            background: approved ? C.teal : C.ink,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            fontFamily: HEAD,
            fontWeight: 700,
            fontSize: lerp(mv, 34, 54),
            scale: String(press),
            boxShadow: `0 ${lerp(mv, 16, 30)}px ${lerp(mv, 30, 70)}px rgba(0,148,129,${approved ? 0.35 : 0.15})`,
            opacity: seg(f, 380, 392),
            textAlign: "center",
            lineHeight: 1.1,
          }}
        >
          {ctaText > 0 ? (
            <span style={{ opacity: ctaText }}>Diagnóstico de 30 min<br />sin costo</span>
          ) : (
            <span style={{ opacity: 1 - seg(f, STRIP + 18, STRIP + 30) }}>{approved ? "✓ Pedido aprobado" : "Aprobar pedido"}</span>
          )}
        </div>
      </div>
      {/* capa frontal 1.4x: datos flotando, desenfocados */}
      <div style={{ position: "absolute", inset: 0, translate: `${-drive * 1.4}px 0`, filter: "blur(2.5px)", opacity: enter * (1 - seg(f, 380, 400)) }}>
        <div style={{ position: "absolute", left: 640, top: 240, padding: "16px 26px", borderRadius: 18, background: C.ink, color: "#fff", fontFamily: BODY, fontWeight: 700, fontSize: 30, boxShadow: "0 18px 40px rgba(0,0,0,0.25)" }}>+18% temporada</div>
        <div style={{ position: "absolute", left: 980, top: 1120, padding: "16px 26px", borderRadius: 18, background: C.mint, color: C.ink, fontFamily: BODY, fontWeight: 700, fontSize: 30 }}>Existencia: 42</div>
      </div>
      {/* cursor */}
      <div style={{ position: "absolute", left: curX, top: curY, opacity: seg(f, 398, 408) * (1 - seg(f, CLICK + 8, CLICK + 18)), scale: String(press) }}>
        <svg width="56" height="56" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill={C.ink} stroke="#fff" strokeWidth="1.5" /></svg>
      </div>
      {/* cierre: contacto bajo el CTA */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1140, textAlign: "center", fontFamily: HEAD, fontWeight: 700, color: C.ink, opacity: after, translate: `0 ${(1 - after) * 40}px` }}>
        <div style={{ fontSize: 40, color: C.gray, fontFamily: BODY, fontWeight: 500 }}>Escríbenos por WhatsApp</div>
        <div style={{ fontSize: 76, letterSpacing: "-0.01em", marginTop: 6 }}>222 352 6054</div>
        <div style={{ fontSize: 38, color: C.teal, marginTop: 14 }}>dyntec.com.mx</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", justifyContent: "center", opacity: seg(f, STRIP + 52, STRIP + 66), translate: `0 ${(1 - seg(f, STRIP + 52, STRIP + 70, outExpo)) * -40}px` }}>
        <Img src={staticFile("img/imago_color.png")} style={{ width: 360 }} />
      </div>
    </AbsoluteFill>
  );
};

export const ReelPedido: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <Sequence durationInFrames={195}>
        <SceneExcel />
      </Sequence>
      <Sequence from={192}>
        <SceneCrm />
      </Sequence>
      <KaraokeCaptions captions={captions as Caption[]} top={1560} />
      <Audio src={staticFile("audio/reel_mar_pedido_voz.mp3")} volume={1} />
      <Audio src={staticFile("audio/pista_electrofunk_124bpm.mp3")} volume={(fr) => interpolate(fr, [0, 15, 720, 765], [0, 0.07, 0.07, 0], clamp)} />
      <Sfx at={62} src="ui-popup-dry" vol={0.5} />
      <Sfx at={140} src="clock-tick-single" vol={0.5} />
      <Sfx at={186} src="air-whoosh-powerful" vol={0.55} />
      <Sfx at={245} src="ui-select-click" vol={0.4} />
      <Sfx at={262} src="ui-select-click" vol={0.4} />
      <Sfx at={290} src="ui-select-click" vol={0.4} />
      <Sfx at={318} src="swoosh-quick" vol={0.35} />
      <Sfx at={CLICK} src="lock-quick" vol={0.7} />
      <Sfx at={CLICK + 2} src="bass-hit-short" vol={0.45} />
      <Sfx at={STRIP + 2} src="whoosh-fast" vol={0.45} />
      <Sfx at={STRIP + 46} src="sparkle-touch" vol={0.5} />
    </AbsoluteFill>
  );
};
