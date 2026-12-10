// R7 · Top 3 / cuenta regresiva — "3 formas de cobrar en línea: tarjeta, OXXO y SPEI" (S5, jueves 2026-12-17)
// CON VOZ (Pablo Rosete, eleven_v4) + subtítulos karaoke + cama baja de pista_electrofunk_124bpm.
// Fondo dominante CLARO/BLANCO (con destellos menta en cada golpe); cierre blanco.
// Tomas video-shotcraft (modo una toma):
//  · typography/cel-flash-stomp → "#3 SPEI", "#2 OXXO", "#1 TARJETA" caen como sello (scale 1.18→0.98→1 en 6 f,
//    giro ±2.5° alternado, el último a 0°); al asentarse el FONDO parpadea blanco/menta cada 2 f (6 f; el último 8 f
//    con contraste mayor) y el texto no se mueve. Golpe de bajo en cada sello.
//  · outro/logo-shrink-wordmark-lockup → anillo teal 5.4→1 con frenado (+6 %), se "cura" en el isotipo sólido,
//    se corre a la izquierda y "DYNTEC" entra letra por letra; frase en teal entra completa.
// Datos de pago ficticios (CLABE y tarjeta enmascaradas, montos de ejemplo).
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import { C, HEAD, BODY, clamp, outExpo, outCubic, inOutCubic, pop } from "./brand";
import { KaraokeCaptions } from "./Captions";
import captions from "./data/cobros_captions.json";

export const COBROS_DURATION = 930;

const Sfx: React.FC<{ at: number; src: string; vol?: number }> = ({ at, src, vol = 0.6 }) => (
  <Sequence from={at} layout="none">
    <Audio src={staticFile(`sfx/${src}.mp3`)} volume={vol} />
  </Sequence>
);

type Stomp = { at: number; end: number; n: string; word: string; rot: number; flashLen: number; dark: string };
const STOMPS: Stomp[] = [
  { at: 122, end: 314, n: "3", word: "SPEI", rot: 2.5, flashLen: 6, dark: "#cdeeea" },
  { at: 314, end: 492, n: "2", word: "OXXO", rot: -2.5, flashLen: 6, dark: "#cdeeea" },
  { at: 492, end: 615, n: "1", word: "TARJETA", rot: 0, flashLen: 8, dark: C.mint },
];
const MERGE = 615;
const OUT = 745;

const stampScale = (t: number) =>
  t < 4
    ? interpolate(t, [0, 4], [1.18, 0.98], { extrapolateRight: "clamp", easing: Easing.out(Easing.poly(5)) })
    : interpolate(t, [4, 6], [0.98, 1], { ...clamp, easing: Easing.out(Easing.quad) });

// ---------- Fondo con parpadeo (capa sin contenido) ----------
const bgAt = (f: number) => {
  // apertura: el "3" también golpea en f=2
  const all = [{ at: 2, flashLen: 6, dark: "#cdeeea" }, ...STOMPS];
  for (const s of all) {
    const ft = f - (s.at + 6);
    if (ft >= 0 && ft < s.flashLen && Math.floor(ft / 2) % 2 === 0) return s.dark;
  }
  return "#ffffff";
};

// ---------- Apertura ----------
const Opening: React.FC<{ f: number }> = ({ f }) => {
  const s = stampScale(f - 2);
  const up = interpolate(f, [26, 40], [0, 1], { ...clamp, easing: outExpo });
  const chips = ["SPEI", "OXXO", "TARJETA"];
  const out = interpolate(f, [112, 122], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <div style={{ position: "absolute", top: interpolate(up, [0, 1], [560, 250]), width: "100%", textAlign: "center", fontFamily: HEAD, fontWeight: 700, fontSize: interpolate(up, [0, 1], [640, 300]), lineHeight: 1, color: C.teal, scale: String(f >= 2 ? s : 0), rotate: "-2.5deg" }}>
        3
      </div>
      <div style={{ position: "absolute", top: 600, width: "100%", textAlign: "center", fontFamily: HEAD, fontWeight: 700, fontSize: 84, lineHeight: 1.08, color: C.ink, opacity: up, translate: `0 ${(1 - up) * 30}px` }}>
        formas de cobrar<br />en línea
      </div>
      <div style={{ position: "absolute", top: 900, width: "100%", display: "flex", justifyContent: "center", gap: 22 }}>
        {chips.map((c, i) => {
          const p = pop(f, 44 + i * 9, 12);
          return (
            <div key={c} style={{ opacity: p, translate: `0 ${(1 - p) * -120}px`, rotate: `${(i - 1) * 4}deg`, background: i === 1 ? C.dark : i === 0 ? C.teal : "#fff", color: i === 2 ? C.ink : "#fff", border: i === 2 ? `4px solid ${C.ink}` : "4px solid transparent", borderRadius: 22, padding: "20px 30px", fontFamily: HEAD, fontWeight: 700, fontSize: 44 }}>
              {c}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Tarjeta de interfaz (mini checkout) ----------
const Panel: React.FC<{ children: React.ReactNode; k: number }> = ({ children, k }) => (
  <div style={{ position: "absolute", left: 110, width: 860, top: 640, opacity: k, translate: `0 ${(1 - k) * 160}px`, background: "#fff", borderRadius: 40, padding: "44px 48px", boxShadow: "0 30px 80px rgba(18,26,34,.18)", border: "2px solid #e3efed", fontFamily: BODY, color: C.ink }}>
    {children}
  </div>
);
const Ok: React.FC<{ k: number; text: string }> = ({ k, text }) => (
  <div style={{ marginTop: 30, background: C.dark, color: "#fff", borderRadius: 22, padding: "22px 28px", fontSize: 36, fontWeight: 500, opacity: k, scale: String(0.9 + 0.1 * k), display: "flex", gap: 16, alignItems: "center" }}>
    <span style={{ background: C.teal, borderRadius: 999, width: 48, height: 48, display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>✓</span>
    {text}
  </div>
);
const Row: React.FC<{ a: string; b: string; mono?: boolean }> = ({ a, b, mono }) => (
  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 34, padding: "14px 0", borderBottom: "2px solid #eef4f3" }}>
    <span style={{ color: C.gray }}>{a}</span>
    <span style={{ fontWeight: 700, fontFamily: mono ? "monospace" : BODY, letterSpacing: mono ? 1 : 0 }}>{b}</span>
  </div>
);

const Barcode: React.FC = () => {
  // barras deterministas
  const bars = Array.from({ length: 46 }, (_, i) => ((i * 37 + 11) % 7) + 2);
  return (
    <div style={{ display: "flex", gap: 4, height: 120, alignItems: "stretch", margin: "18px 0" }}>
      {bars.map((w, i) => (
        <div key={i} style={{ width: w, background: i % 2 ? "transparent" : C.ink }} />
      ))}
    </div>
  );
};

const StompScene: React.FC<{ f: number; s: Stomp; idx: number }> = ({ f, s }) => {
  const t = f - s.at;
  const sc = stampScale(t);
  const wordT = t - 22; // la palabra cae cuando la voz la dice
  const wsc = stampScale(wordT);
  const lift = interpolate(t, [48, 64], [0, 1], { ...clamp, easing: outExpo });
  const panelK = interpolate(t, [56, 72], [0, 1], { ...clamp, easing: outCubic });
  const outK = interpolate(f, [s.end - 8, s.end], [1, 0], clamp);
  let body: React.ReactNode = null;
  if (s.word === "SPEI") {
    body = (
      <Panel k={panelK}>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 44 }}>Transferencia SPEI</div>
        <Row a="CLABE" b="646 180 •••• •••• 12" mono />
        <Row a="Referencia" b="PED-1048" mono />
        <Row a="Total" b="$1,249.00" />
        <Ok k={pop(f, 252, 12)} text="Recibido · Pedido #1048 confirmado" />
      </Panel>
    );
  } else if (s.word === "OXXO") {
    body = (
      <Panel k={panelK}>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 44 }}>Ficha de pago en efectivo</div>
        <div style={{ opacity: pop(f, 411, 10) }}>
          <Barcode />
          <Row a="Monto" b="$649.00" />
          <Row a="Vence" b="en 48 horas" />
        </div>
        <Ok k={pop(f, 453, 12)} text="Pago en efectivo registrado" />
      </Panel>
    );
  } else {
    const typed = "•••• •••• •••• 4242".slice(0, Math.max(0, Math.floor(interpolate(f, [560, 578], [0, 19], clamp))));
    const btn = interpolate(f, [579, 583, 588], [1, 0.9, 1], clamp);
    body = (
      <Panel k={panelK}>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 44 }}>Pago con tarjeta</div>
        <div style={{ marginTop: 20, border: `3px solid ${C.teal}`, borderRadius: 18, padding: "18px 22px", fontSize: 40, fontFamily: "monospace", minHeight: 50 }}>{typed}</div>
        <div style={{ marginTop: 22, background: C.teal, color: "#fff", borderRadius: 999, textAlign: "center", padding: "20px 0", fontFamily: HEAD, fontWeight: 700, fontSize: 40, scale: String(btn) }}>Pagar $899.00</div>
        <Ok k={pop(f, 590, 10)} text="Aprobado · Crédito o débito" />
      </Panel>
    );
  }
  return (
    <AbsoluteFill style={{ opacity: outK }}>
      <div style={{ position: "absolute", top: interpolate(lift, [0, 1], [520, 200]), width: "100%", display: "flex", flexDirection: "column", alignItems: "center", scale: String(interpolate(lift, [0, 1], [1, 0.55])), transformOrigin: "50% 0%" }}>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 420, lineHeight: 0.9, color: C.teal, scale: String(sc), rotate: `${s.rot}deg` }}>
          <span style={{ fontSize: 200, verticalAlign: "top" }}>#</span>
          {s.n}
        </div>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: s.word.length > 5 ? 170 : 210, color: C.ink, letterSpacing: -3, opacity: wordT >= 0 ? 1 : 0, scale: String(wordT >= 0 ? wsc : 1), rotate: `${-s.rot}deg` }}>
          {s.word}
        </div>
      </div>
      {body}
    </AbsoluteFill>
  );
};

// ---------- Las tres conectadas ----------
const Merge: React.FC<{ f: number }> = ({ f }) => {
  const t = f - MERGE;
  const chips = [
    { c: "SPEI", bg: C.teal, fg: "#fff" },
    { c: "OXXO", bg: C.dark, fg: "#fff" },
    { c: "TARJETA", bg: "#fff", fg: C.ink },
  ];
  const conv = interpolate(t, [0, 26], [0, 1], { ...clamp, easing: inOutCubic });
  const shop = pop(f, MERGE + 20, 14);
  const line = interpolate(t, [70, 96], [0, 1], { ...clamp, easing: outCubic });
  const inv = pop(f, MERGE + 92, 12);
  const out = interpolate(f, [OUT - 8, OUT], [1, 0], clamp);
  const stock = t < 104 ? 12 : 11;
  return (
    <AbsoluteFill style={{ opacity: out }}>
      {chips.map((ch, i) => {
        const x0 = 540 + (i - 1) * 330;
        const y0 = 260 + i * 40;
        return (
          <div key={ch.c} style={{ position: "absolute", left: interpolate(conv, [0, 1], [x0, 540 + (i - 1) * 240]) - 115, top: interpolate(conv, [0, 1], [y0, 300]), width: 230, textAlign: "center", background: ch.bg, color: ch.fg, border: `4px solid ${ch.fg === C.ink ? C.ink : ch.bg}`, borderRadius: 22, padding: "18px 0", fontFamily: HEAD, fontWeight: 700, fontSize: 40, rotate: `${(1 - conv) * (i - 1) * 8}deg` }}>
            {ch.c}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 190, width: 700, top: 470, height: 170, borderRadius: 30, background: C.dark, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 20, fontFamily: HEAD, fontWeight: 700, fontSize: 54, opacity: shop, scale: String(0.85 + 0.15 * shop) }}>
        🛒 Tu tienda en línea
      </div>
      <div style={{ position: "absolute", left: 537, top: 640, width: 6, height: 260 * line, background: C.teal }} />
      <div style={{ position: "absolute", left: 140, width: 800, top: 900, borderRadius: 30, background: "#fff", border: `4px solid ${C.teal}`, padding: "30px 40px", fontFamily: BODY, color: C.ink, opacity: inv, scale: String(0.9 + 0.1 * inv), boxShadow: "0 24px 60px rgba(18,26,34,.15)" }}>
        <div style={{ fontSize: 32, color: C.gray }}>Inventario · Bocina portátil</div>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 58, marginTop: 6 }}>
          Existencias: <span style={{ color: C.teal }}>{stock}</span>
        </div>
        <div style={{ fontSize: 30, marginTop: 8, color: C.teal, fontWeight: 700, opacity: t >= 104 ? 1 : 0 }}>Pedido #1051 descontado solo</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Cierre logo-shrink-wordmark-lockup ----------
const Lockup: React.FC = () => {
  const f = useCurrentFrame(); // local
  const D = 60;
  const t = f / D;
  const shrink = interpolate(t, [0.02, 0.28], [5.4, 1], { ...clamp, easing: inOutCubic });
  const brake = t > 0.26 && t < 0.37 ? Math.sin(((t - 0.26) / 0.11) * Math.PI) * 0.06 : 0;
  const heal = interpolate(t, [0.1, 0.28], [0, 1], clamp);
  const slide = interpolate(t, [0.34, 0.47], [0, 1], { ...clamp, easing: inOutCubic });
  const letters = "DYNTEC".split("");
  const tag = interpolate(t, [0.72, 0.84], [0, 1], clamp);
  const cta = interpolate(f, [70, 86], [0, 1], { ...clamp, easing: outExpo });
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <div style={{ position: "absolute", top: 560, left: 0, width: 1080, height: 300 }}>
        {/* ícono: anillo (estado de show) → isotipo sólido (estado limpio) */}
        <div style={{ position: "absolute", left: 540 - 60 - 335 * slide, top: 30, width: 120, height: 240, scale: String(shrink + brake) }}>
          <div style={{ position: "absolute", left: -60, top: 0, width: 240, height: 240, borderRadius: 999, border: `10px solid ${C.teal}`, boxSizing: "border-box", opacity: 1 - heal, boxShadow: `0 0 40px rgba(0,148,129,${0.5 * (1 - heal)})` }} />
          <Img src={staticFile("img/iso_color.png")} style={{ position: "absolute", left: 0, top: 0, height: 240, opacity: heal }} />
        </div>
        <div style={{ position: "absolute", left: 300, top: 50, display: "flex" }}>
          {letters.map((l, i) => {
            const k = interpolate(t, [0.46 + i * 0.035, 0.56 + i * 0.035], [0, 1], { ...clamp, easing: outCubic });
            return (
              <span key={i} style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 150, color: C.dark, opacity: k, translate: `${(1 - k) * 8}px 0`, display: "inline-block" }}>
                {l}
              </span>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", top: 900, width: "100%", textAlign: "center", fontFamily: HEAD, fontWeight: 700, fontSize: 52, color: C.teal, opacity: tag, lineHeight: 1.15 }}>
        Lo ves funcionando<br />antes de invertir en todo.
      </div>
      <div style={{ position: "absolute", top: 1100, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", opacity: cta, translate: `0 ${(1 - cta) * 40}px` }}>
        <div style={{ background: C.teal, color: "#fff", borderRadius: 999, padding: "22px 46px", fontFamily: HEAD, fontWeight: 700, fontSize: 52 }}>WhatsApp 222 352 6054</div>
        <div style={{ marginTop: 22, fontFamily: BODY, fontWeight: 500, fontSize: 40, color: C.dark }}>Diagnóstico de 30 min sin costo · dyntec.com.mx</div>
      </div>
    </AbsoluteFill>
  );
};

export const ReelCobros: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: bgAt(f) }}>
      <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(0,148,129,.06) 2px, transparent 2px), linear-gradient(90deg, rgba(0,148,129,.06) 2px, transparent 2px)", backgroundSize: "90px 90px" }} />
      {f < 122 && <Opening f={f} />}
      {STOMPS.map((s, i) => (f >= s.at && f < s.end ? <StompScene key={s.n} f={f} s={s} idx={i} /> : null))}
      {f >= MERGE && f < OUT && <Merge f={f} />}
      <Sequence from={OUT}>
        <Lockup />
      </Sequence>
      <Sequence durationInFrames={OUT}>
        <KaraokeCaptions captions={captions as Caption[]} top={1580} />
      </Sequence>

      <Audio src={staticFile("audio/reel_jue_cobros_voz.mp3")} volume={1} />
      <Audio src={staticFile("audio/pista_electrofunk_124bpm.mp3")} volume={(fr) => interpolate(fr, [0, 10, 880, 930], [0, 0.08, 0.08, 0], clamp)} />
      <Sfx at={2} src="bass-hit-short" vol={0.7} />
      {[44, 53, 62].map((a) => (
        <Sfx key={a} at={a} src="ui-select-click" vol={0.35} />
      ))}
      {STOMPS.map((s) => (
        <React.Fragment key={s.n}>
          <Sfx at={s.at} src="bass-hit-short" vol={0.7} />
          <Sfx at={s.at + 22} src="camera-shutter-hard" vol={0.35} />
          <Sfx at={s.at + 56} src="swoosh-quick" vol={0.35} />
        </React.Fragment>
      ))}
      <Sfx at={252} src="ui-message-pop" vol={0.5} />
      <Sfx at={453} src="ui-message-pop" vol={0.5} />
      <Sfx at={580} src="ui-select-click" vol={0.5} />
      <Sfx at={590} src="ui-message-pop" vol={0.5} />
      <Sfx at={MERGE} src="whoosh-fast" vol={0.45} />
      <Sfx at={MERGE + 104} src="lock-quick" vol={0.5} />
      <Sfx at={OUT} src="air-whoosh-powerful" vol={0.45} />
      <Sfx at={OUT + 17} src="bass-hit-short" vol={0.5} />
      <Sfx at={OUT + 28} src="sparkle-touch" vol={0.4} />
    </AbsoluteFill>
  );
};
