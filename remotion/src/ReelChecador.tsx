// R1 · Texto cinético — "Checador con QR" (S3 Sucursales, jueves 2026-12-03). SIN VOZ.
// Pista propia plantillas/audio/pista_electrofunk_124bpm.mp3 (124 BPM, fase 0.035 s), arrancada
// 15 tiempos adentro para que la entrada del bajo (15.0 s de la pista) caiga en el "Ahora:".
// Tomas video-shotcraft: split-flap-title (apertura, 1 vez), beat-cut-moves A (acelerando de cortes
// 16→12→8→6→4 f antes del "Ahora:"), cortes en tiempo con fondos oscuro/teal/claro alternados.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { Audio } from "@remotion/media";
import { C, HEAD, BODY, clamp, outExpo, outCubic } from "./brand";

const FPS = 30;
const P = 60 / 124;
const OFFSET_BEATS = 15;
export const B = (n: number) => Math.round((0.035 + P * n) * FPS); // tiempo n del video
export const CHECADOR_DURATION = B(40);

const seg = (f: number, a: number, b: number, easing?: (n: number) => number) =>
  interpolate(f, [a, b], [0, 1], { ...clamp, easing });
const rnd = (a: number) => {
  const x = Math.sin(a * 127.3) * 43758.5453;
  return x - Math.floor(x);
};

const Sfx: React.FC<{ at: number; src: string; vol?: number }> = ({ at, src, vol = 0.6 }) => (
  <Sequence from={at} layout="none">
    <Audio src={staticFile(`sfx/${src}.mp3`)} volume={vol} />
  </Sequence>
);

// ---------- Apertura: split-flap "CHECADOR" ----------
const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&";
const garble = (i: number, k: number) => CHARSET[Math.floor(rnd(i * 7.13 + k * 3.71 + 1) * CHARSET.length)];
const CW = 112;
const CH = 150;
const FLIP = 5;
const NFLIP = 3;
const STAG = 4;
const F_START = 18;

const Half: React.FC<{ ch: string; part: "top" | "bottom" }> = ({ ch, part }) => (
  <div style={{ position: "absolute", left: 0, top: part === "top" ? 0 : CH / 2, width: CW, height: CH / 2, overflow: "hidden", background: C.dark2, borderRadius: part === "top" ? "10px 10px 0 0" : "0 0 10px 10px" }}>
    <div style={{ position: "absolute", left: 0, top: part === "top" ? 0 : -CH / 2, width: CW, height: CH, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 700, fontSize: 96, color: "#fff" }}>{ch}</div>
  </div>
);

const FlapCell: React.FC<{ target: string; i: number; f: number }> = ({ target, i, f }) => {
  const seq = [garble(i, 0), garble(i, 1), garble(i, 2), target];
  const local = f - (F_START + i * STAG);
  const done = local >= NFLIP * FLIP;
  const clickY = done ? interpolate(local, [15, 17, 19, 22], [0, 6, -1.5, 0], { ...clamp, easing: Easing.out(Easing.quad) }) : 0;
  let topCh = seq[0];
  let botCh = seq[0];
  let flap: React.ReactNode = null;
  if (done) {
    topCh = target;
    botCh = target;
  } else if (local > 0) {
    const k = Math.min(NFLIP - 1, Math.floor(local / FLIP));
    const from = seq[k];
    const to = seq[k + 1];
    const p = Easing.in(Easing.quad)((local - k * FLIP) / FLIP);
    topCh = to;
    botCh = from;
    if (p < 0.5) {
      flap = (
        <div style={{ position: "absolute", inset: 0, transform: `rotateX(${-p * 180}deg)`, transformOrigin: `center ${CH / 2}px`, backfaceVisibility: "hidden", filter: `brightness(${1 - p * 0.9})`, zIndex: 2 }}>
          <Half ch={from} part="top" />
        </div>
      );
    } else {
      flap = (
        <div style={{ position: "absolute", inset: 0, transform: `rotateX(${90 - (p - 0.5) * 180}deg)`, transformOrigin: `center ${CH / 2}px`, backfaceVisibility: "hidden", filter: `brightness(${0.55 + (p - 0.5) * 0.9})`, zIndex: 2 }}>
          <Half ch={to} part="bottom" />
        </div>
      );
    }
  }
  const isTeal = i >= 8;
  return (
    <div style={{ position: "relative", width: CW, height: CH, transform: `translateY(${clickY}px)`, perspective: 420, borderRadius: 10, boxShadow: "0 8px 22px rgba(0,0,0,0.45)", outline: isTeal && done ? `3px solid ${C.teal}` : undefined }}>
      <Half ch={topCh} part="top" />
      <Half ch={botCh} part="bottom" />
      {flap}
      <div style={{ position: "absolute", left: 0, top: CH / 2 - 2, width: CW, height: 4, background: "#0b1015", zIndex: 3 }} />
    </div>
  );
};

const Opening: React.FC = () => {
  const f = useCurrentFrame();
  const row1 = "CHECA";
  const row2 = "DOR";
  const sub = seg(f, B(5), B(5) + 10, outExpo);
  return (
    <AbsoluteFill style={{ background: C.dark, alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: 36, letterSpacing: "0.3em", color: C.mint, marginBottom: 40, opacity: seg(f, 0, 10) }}>SUCURSALES · ENTRADA</div>
      <div style={{ display: "flex", gap: 12 }}>
        {row1.split("").map((c, i) => (
          <FlapCell key={i} target={c} i={i} f={f} />
        ))}
      </div>
      <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
        {row2.split("").map((c, i) => (
          <FlapCell key={i} target={c} i={i + 5} f={f} />
        ))}
      </div>
      <div style={{ marginTop: 50, fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: "#fff", opacity: sub, translate: `0 ${(1 - sub) * 30}px` }}>
        ¿todavía en <span style={{ color: C.red, textDecoration: "line-through", textDecorationThickness: 6 }}>papel</span>?
      </div>
    </AbsoluteFill>
  );
};

// ---------- Tarjetas de palabra (un corte por tiempo) ----------
type Bg = "dark" | "teal" | "light";
const BG: Record<Bg, { bg: string; fg: string; acc: string }> = {
  dark: { bg: C.dark, fg: "#fff", acc: C.mint },
  teal: { bg: C.teal, fg: "#fff", acc: C.dark },
  light: { bg: C.paper, fg: C.ink, acc: C.teal },
};

const WordCard: React.FC<{ bg: Bg; top: string; big: string; strike?: boolean; align?: "left" | "center" | "right"; size?: number }> = ({ bg, top, big, strike, align = "left", size = 200 }) => {
  const f = useCurrentFrame();
  const t = BG[bg];
  const k = seg(f, 0, 7, outExpo);
  const s = seg(f, 8, 14, outCubic);
  return (
    <AbsoluteFill style={{ background: t.bg, justifyContent: "center", padding: "0 80px", alignItems: align === "left" ? "flex-start" : align === "right" ? "flex-end" : "center", textAlign: align }}>
      <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 46, color: t.acc, letterSpacing: "0.04em", opacity: k }}>{top}</div>
      <div style={{ position: "relative", fontFamily: HEAD, fontWeight: 700, fontSize: size, lineHeight: 0.92, letterSpacing: "-0.045em", color: t.fg, scale: String(1.25 - 0.25 * k), transformOrigin: align === "left" ? "0% 50%" : align === "right" ? "100% 50%" : "50% 50%", whiteSpace: "pre-line", marginTop: 12 }}>
        {big}
        {strike ? <div style={{ position: "absolute", left: -10, right: -10, top: "48%", height: 22, background: C.red, transformOrigin: "0% 50%", scale: `${s} 1` }} /> : null}
      </div>
    </AbsoluteFill>
  );
};

// beat-cut-moves A: cuadros 16→12→8→6→4 f con flash de 1 f
const Accel: React.FC = () => {
  const f = useCurrentFrame();
  const cuts = [0, 16, 28, 36, 42, 46];
  const words = ["12 sucursales", "12 listas", "12 versiones", "¿quién llegó?", "¿a qué hora?", "¿?"];
  let idx = 0;
  cuts.forEach((c, i) => {
    if (f >= c) idx = i;
  });
  const bgs: Bg[] = ["teal", "light", "dark", "teal", "light", "dark"];
  const t = BG[bgs[idx]];
  const flash = cuts.includes(f) && f > 0 ? 0.08 : 0;
  return (
    <AbsoluteFill style={{ background: t.bg, alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: idx === 5 ? 420 : 150, letterSpacing: "-0.04em", color: t.fg, textAlign: "center", padding: "0 60px", lineHeight: 0.95, rotate: `${(rnd(idx + 3) - 0.5) * 8}deg` }}>{words[idx]}</div>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </AbsoluteFill>
  );
};

// "Ahora:" — el golpe del reel
const Ahora: React.FC = () => {
  const f = useCurrentFrame();
  const k = seg(f, 0, 6, Easing.bezier(0.2, 1.6, 0.4, 1));
  const shake = f < 8 ? (rnd(f) - 0.5) * 16 : 0;
  return (
    <AbsoluteFill style={{ background: C.dark, alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 300, color: C.mint, letterSpacing: "-0.05em", scale: String(2.2 - 1.2 * k), translate: `${shake}px ${-shake}px` }}>Ahora:</div>
    </AbsoluteFill>
  );
};

// Escaneo QR en celular
const qrCell = (x: number, y: number) => {
  const finder = (cx: number, cy: number) => x >= cx && x < cx + 7 && y >= cy && y < cy + 7 && (x === cx || x === cx + 6 || y === cy || y === cy + 6 || (x >= cx + 2 && x <= cx + 4 && y >= cy + 2 && y <= cy + 4));
  const inFinder = (cx: number, cy: number) => x >= cx && x < cx + 8 && y >= cy && y < cy + 8;
  if (inFinder(0, 0) || inFinder(17, 0) || inFinder(0, 17)) return finder(0, 0) || finder(18, 0) || finder(0, 18);
  return rnd(x * 31 + y * 17 + 5) > 0.52;
};

const Scan: React.FC = () => {
  const f = useCurrentFrame();
  const phone = seg(f, 0, 10, outExpo);
  const line = interpolate(f, [8, 26], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const ok = seg(f, 28, 36, Easing.bezier(0.34, 1.56, 0.64, 1));
  const N = 25;
  const cell = 15;
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 80, top: 150, fontFamily: HEAD, fontWeight: 700, fontSize: 170, color: C.ink, letterSpacing: "-0.045em", lineHeight: 0.9, opacity: seg(f, 0, 6) }}>
        Escanea.
      </div>
      <div style={{ position: "absolute", left: 200, top: 420, width: 680, height: 1220, borderRadius: 80, background: C.dark, padding: 26, rotate: `${(1 - phone) * 10 + 4}deg`, translate: `0 ${(1 - phone) * 600}px`, boxShadow: "0 50px 90px rgba(18,26,34,0.3)" }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 56, background: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 30, color: C.gray, marginBottom: 30 }}>Registro de entrada</div>
          <div style={{ position: "relative", padding: 24, border: `6px solid ${ok > 0.5 ? C.teal : C.ink}`, borderRadius: 24 }}>
            <svg width={N * cell} height={N * cell}>
              {Array.from({ length: N * N }).map((_, i) => {
                const x = i % N;
                const y = Math.floor(i / N);
                return qrCell(x, y) ? <rect key={i} x={x * cell} y={y * cell} width={cell} height={cell} fill={C.ink} /> : null;
              })}
            </svg>
            <div style={{ position: "absolute", left: 10, right: 10, top: 24 + line * N * cell, height: 6, background: C.teal, boxShadow: `0 0 24px ${C.mint}`, opacity: 1 - ok }} />
          </div>
          {/* confirmación */}
          <div style={{ position: "absolute", left: 30, right: 30, bottom: 60, padding: "26px 28px", borderRadius: 30, background: C.teal, color: "#fff", fontFamily: BODY, opacity: ok, translate: `0 ${(1 - ok) * 80}px` }}>
            <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 44 }}>✓ Entrada 08:57</div>
            <div style={{ fontSize: 28, marginTop: 6 }}>Sucursal Norte · ubicación verificada</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Tablero de asistencia (oscuro)
const Board: React.FC = () => {
  const f = useCurrentFrame();
  const rows = ["Centro", "Norte", "Sur", "Oriente", "Poniente", "Plaza", "Bodega"];
  return (
    <AbsoluteFill style={{ background: C.dark, padding: "160px 70px" }}>
      <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 40, color: C.mint }}>Hoy, en todas</div>
      <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 130, color: "#fff", letterSpacing: "-0.04em", lineHeight: 0.95 }}>tus sucursales.</div>
      <div style={{ marginTop: 60 }}>
        {rows.map((r, i) => {
          const k = seg(f, 4 + i * 3, 12 + i * 3, outExpo);
          const n = Math.round((8 + Math.floor(rnd(i + 9) * 10)) * seg(f, 6 + i * 3, 26 + i * 3, outCubic));
          return (
            <div key={r} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "26px 0", borderBottom: "1px solid rgba(255,255,255,0.12)", opacity: k, translate: `${(1 - k) * 120}px 0` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                <div style={{ width: 22, height: 22, borderRadius: 11, background: i === 3 ? "#f2c14e" : C.mint }} />
                <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: 44, color: "#fff" }}>Sucursal {r}</div>
              </div>
              <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 48, color: "#fff", fontVariantNumeric: "tabular-nums" }}>
                {n}<span style={{ fontSize: 28, color: "rgba(255,255,255,0.5)" }}> en turno</span>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 70, bottom: 120, fontFamily: BODY, fontSize: 28, color: "rgba(255,255,255,0.45)" }}>Datos de ejemplo</div>
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  const a = seg(f, 0, 10, outExpo);
  const b = seg(f, B(2) - B(0), B(2) - B(0) + 10, outExpo);
  const c = seg(f, B(4) - B(0), B(4) - B(0) + 10, outExpo);
  return (
    <AbsoluteFill style={{ background: C.paper, padding: "0 80px", justifyContent: "center" }}>
      <Img src={staticFile("img/iso_color.png")} style={{ width: 150, opacity: a, marginBottom: 40 }} />
      <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 132, lineHeight: 0.95, letterSpacing: "-0.045em", color: C.ink, opacity: a, translate: `${(1 - a) * -60}px 0` }}>
        Tu asistencia,<br />
        <span style={{ color: C.teal }}>en automático.</span>
      </div>
      <div style={{ marginTop: 70, padding: "34px 40px", borderRadius: 28, background: C.teal, color: "#fff", fontFamily: HEAD, fontWeight: 700, fontSize: 52, opacity: b, translate: `0 ${(1 - b) * 50}px` }}>
        Diagnóstico de 30 min sin costo
      </div>
      <div style={{ marginTop: 40, fontFamily: BODY, fontSize: 44, color: C.ink, opacity: c }}>
        WhatsApp <b>222 352 6054</b>
        <br />
        <span style={{ color: C.teal, fontWeight: 700 }}>dyntec.com.mx</span>
      </div>
    </AbsoluteFill>
  );
};

type Shot = { from: number; to: number; el: React.ReactNode; sfx?: string };

export const ReelChecador: React.FC = () => {
  const shots: Shot[] = [
    { from: 0, to: B(6), el: <Opening /> },
    { from: B(6), to: B(8), el: <WordCard bg="light" top="La lista de entrada" big={"en papel"} strike size={210} />, sfx: "transition-snap" },
    { from: B(8), to: B(10), el: <WordCard bg="teal" top="La firma" big={"del\ncompañero"} align="right" size={168} />, sfx: "transition-snap" },
    { from: B(10), to: B(12), el: <WordCard bg="dark" top="La hora" big={"“como\nque 8:00”"} size={190} />, sfx: "transition-snap" },
    { from: B(12), to: B(16), el: <Accel /> },
    { from: B(16), to: B(18), el: <Ahora />, sfx: "bass-hit-short" },
    { from: B(18), to: B(22), el: <Scan />, sfx: "whoosh-fast" },
    { from: B(22), to: B(24), el: <WordCard bg="teal" top="Hora" big={"real."} size={300} />, sfx: "transition-snap" },
    { from: B(24), to: B(26), el: <WordCard bg="light" top="En la sucursal" big={"correcta."} align="right" size={200} />, sfx: "transition-snap" },
    { from: B(26), to: B(30), el: <Board />, sfx: "swoosh-quick" },
    { from: B(30), to: B(32), el: <WordCard bg="teal" top="Sin papel." big={"Sin\npretextos."} align="center" size={190} />, sfx: "transition-snap" },
    { from: B(32), to: B(40), el: <Cta />, sfx: "sparkle-touch" },
  ];
  return (
    <AbsoluteFill style={{ background: C.dark }}>
      {shots.map((s, i) => (
        <Sequence key={i} from={s.from} durationInFrames={s.to - s.from}>
          {s.el}
        </Sequence>
      ))}
      <Audio
        src={staticFile("audio/pista_electrofunk_124bpm.mp3")}
        trimBefore={Math.round(P * OFFSET_BEATS * FPS)}
        volume={(fr) => interpolate(fr, [0, 4, CHECADOR_DURATION - 25, CHECADOR_DURATION], [0, 0.9, 0.9, 0], clamp)}
      />
      {/* golpes de los flaps al asentarse */}
      {Array.from({ length: 8 }).map((_, i) => (
        <Sfx key={`fl${i}`} at={F_START + i * STAG + NFLIP * FLIP} src="ui-select-click" vol={i % 2 ? 0.25 : 0.32} />
      ))}
      {[0, 16, 28, 36, 42, 46].map((c, i) => (
        <Sfx key={`ac${i}`} at={B(12) + c} src="clock-tick-single" vol={0.45} />
      ))}
      <Sfx at={B(18) + 28} src="lock-quick" vol={0.6} />
      {shots.filter((s) => s.sfx).map((s, i) => (
        <Sfx key={`s${i}`} at={s.from} src={s.sfx!} vol={0.35} />
      ))}
    </AbsoluteFill>
  );
};
