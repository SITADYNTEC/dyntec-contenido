// R3 · Antes/después en pantalla dividida — "Tienda física que ahora vende en línea" (S5, martes 2026-12-15)
// CON VOZ (Pablo Rosete, eleven_v4) + subtítulos karaoke. Sin música: solo voz + SFX (variación de audio de la semana).
// Fondo dominante TEAL (la mitad "después" y el cierre); la mitad "antes" es la foto IA nocturna.
// Tomas video-shotcraft (modo una toma):
//  · opening/text-as-mask → "TIENDA" como ventana a la foto nocturna; la máscara se agranda (contenido con escala inversa)
//    y una capa sin máscara toma el cuadro completo.
//  · data/before-after-slider-scrub → barra con asa: reposo 8 %, latigazo 8→76 % (12 f, outCubic), rebote 76→70 %,
//    pausa, barrido lento 70→50 % (~5:1 de velocidad). Asa con estiramiento por velocidad (pico 1.18).
//  · outro/grain-dissolve → la frase se vuelve grano (feTurbulence + feDisplacementMap, semilla por cuadro)
//    y se condensa en el imagotipo; desplazamiento vuelve a 0.
// Datos, productos y pedidos ficticios; tienda genérica.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import { C, HEAD, BODY, clamp, outExpo, outCubic, pop } from "./brand";
import { KaraokeCaptions } from "./Captions";
import captions from "./data/tienda_captions.json";

export const TIENDA_DURATION = 765;
const W = 1080;
const H = 1920;

const Sfx: React.FC<{ at: number; src: string; vol?: number }> = ({ at, src, vol = 0.6 }) => (
  <Sequence from={at} layout="none">
    <Audio src={staticFile(`sfx/${src}.mp3`)} volume={vol} />
  </Sequence>
);

// Marcas de tiempo (de la voz, en cuadros)
const SPLIT = 84; // fin de la apertura
const FLING = 255; // "De este otro"
const INV = 450; // "El inventario se descuenta solo"
const OUTRO = 553; // "Tu negocio, en automático"
const CTA = 618;

// ---------- Barra (before-after-slider-scrub, tiempos de la demo desplazados) ----------
const posAt = (f: number): number => {
  const t0 = FLING - 2;
  if (f < t0) return 8;
  if (f < t0 + 12) return interpolate(f, [t0, t0 + 12], [8, 76], { ...clamp, easing: Easing.out(Easing.cubic) });
  if (f < t0 + 24) return interpolate(f, [t0 + 12, t0 + 24], [76, 70], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  if (f < 345) return 70;
  return interpolate(f, [345, 405], [70, 50], { ...clamp, easing: Easing.inOut(Easing.quad) });
};

// ---------- Capa "antes": tienda física ----------
const Before: React.FC<{ f: number }> = ({ f }) => {
  const push = interpolate(f, [0, 450], [1.0, 1.08]);
  const signIn = pop(f, SPLIT + 10, 12);
  const ctrIn = pop(f, SPLIT + 70, 12) * interpolate(f, [INV, INV + 8], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: C.dark }}>
      <Img
        src={staticFile("img/r3_tienda_noche.png")}
        style={{ position: "absolute", height: H, width: (H * 1280) / 720, left: -950, top: 0, scale: String(push), transformOrigin: "1760px 960px", filter: "saturate(.85)" }}
      />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(18,26,34,.55) 0%, rgba(18,26,34,0) 35%, rgba(18,26,34,0) 55%, rgba(18,26,34,.8) 100%)" }} />
      {/* letrero de horario */}
      <div style={{ position: "absolute", left: 560, width: 500, top: 330, textAlign: "center", opacity: signIn, scale: String(0.9 + 0.1 * signIn) }}>
        <div style={{ display: "inline-block", padding: "14px 34px", borderRadius: 14, border: `5px solid ${C.red}`, color: C.red, fontFamily: HEAD, fontWeight: 700, fontSize: 64, letterSpacing: 6, background: "rgba(18,26,34,.6)", boxShadow: "0 0 30px rgba(228,106,94,.45)" }}>
          CERRADO
        </div>
        <div style={{ marginTop: 22, fontFamily: BODY, fontWeight: 500, fontSize: 34, color: "#fff" }}>Abre 10:00 · Cierra 19:00</div>
      </div>
      {/* contador de ventas "antes" */}
      <div style={{ position: "absolute", left: 600, width: 420, top: 1150, textAlign: "center", opacity: ctrIn }}>
        <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: 34, color: "rgba(255,255,255,.8)" }}>Ventas<br />después de las 7 p.m.</div>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 170, color: "#fff", lineHeight: 1.05 }}>0</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Capa "después": tienda en línea (teal) ----------
const PRODUCTS = [
  { n: "Audífonos inalámbricos", p: "$899" },
  { n: "Bocina portátil", p: "$649" },
  { n: "Cargador rápido", p: "$299" },
];
const After: React.FC<{ f: number }> = ({ f }) => {
  const orders = Math.max(0, Math.min(14, Math.floor(interpolate(f, [FLING + 30, 440], [0, 14], clamp))));
  const tap = interpolate(f, [372, 378, 384], [1, 0.9, 1], clamp); // "paga"
  const toast = pop(f, 386, 12);
  const toast2 = pop(f, 418, 12);
  return (
    <AbsoluteFill style={{ background: C.teal }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.14) 2px, transparent 2.5px)", backgroundSize: "36px 36px" }} />
      {/* teléfono */}
      <div style={{ position: "absolute", left: 60, top: 300, width: 420, height: 820, borderRadius: 56, background: "#0d1318", padding: 14, boxShadow: "0 40px 80px rgba(0,0,0,.35)" }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 44, background: C.paper, overflow: "hidden", position: "relative" }}>
          <div style={{ background: C.dark, color: "#fff", padding: "34px 26px 20px", fontFamily: HEAD, fontWeight: 700, fontSize: 30, display: "flex", justifyContent: "space-between" }}>
            <span>Tu tienda</span>
            <span style={{ color: C.mint, fontSize: 26 }}>🛒 1</span>
          </div>
          <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 14 }}>
            {PRODUCTS.map((p, i) => (
              <div key={p.n} style={{ background: "#fff", borderRadius: 18, padding: 16, display: "flex", gap: 14, alignItems: "center", boxShadow: "0 4px 14px rgba(0,0,0,.06)", border: i === 0 ? `3px solid ${C.teal}` : "3px solid transparent" }}>
                <div style={{ width: 74, height: 74, borderRadius: 14, background: i === 0 ? C.mint : "#dfe9e7" }} />
                <div style={{ fontFamily: BODY, fontSize: 24, color: C.ink, lineHeight: 1.25 }}>
                  <div style={{ fontWeight: 500 }}>{p.n}</div>
                  <div style={{ fontWeight: 700, color: C.teal }}>{p.p}</div>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 10, background: C.teal, color: "#fff", textAlign: "center", borderRadius: 999, padding: "20px 0", fontFamily: HEAD, fontWeight: 700, fontSize: 30, scale: String(tap) }}>Pagar $899</div>
          </div>
          <div style={{ position: "absolute", left: 16, right: 16, bottom: 120, background: C.dark, color: "#fff", borderRadius: 18, padding: "16px 18px", fontFamily: BODY, fontSize: 23, opacity: toast, translate: `0 ${(1 - toast) * 30}px` }}>
            <b style={{ color: C.mint }}>✓ Pago recibido</b> · Pedido #1048
          </div>
          <div style={{ position: "absolute", left: 16, right: 16, bottom: 40, background: "#fff", color: C.ink, borderRadius: 18, padding: "16px 18px", fontFamily: BODY, fontSize: 23, opacity: toast2, translate: `0 ${(1 - toast2) * 30}px`, boxShadow: "0 6px 20px rgba(0,0,0,.12)" }}>
            ✉️ Confirmación enviada al cliente
          </div>
        </div>
      </div>
      {/* contador de pedidos "después" */}
      <div style={{ position: "absolute", left: 40, width: 460, top: 1150, textAlign: "center", opacity: interpolate(f, [INV, INV + 8], [1, 0], clamp) }}>
        <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: 34, color: "rgba(255,255,255,.9)" }}>Pedidos<br />después de las 7 p.m.</div>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 170, color: "#fff", lineHeight: 1.05 }}>{orders}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Apertura text-as-mask ----------
const MASK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920"><text x="540" y="1010" font-family="Arial Black, Helvetica, Arial, sans-serif" font-size="230" font-weight="900" letter-spacing="-6" text-anchor="middle" fill="white">TIENDA</text></svg>`;
const MASK_URL = `url("data:image/svg+xml,${encodeURIComponent(MASK_SVG)}")`;
const ORIGIN = "25.5% 48.5%"; // dentro del trazo de la "I"

const Opening: React.FC<{ f: number }> = ({ f }) => {
  const endT = interpolate(f, [58, 84], [0, 1], { ...clamp, easing: Easing.bezier(0.4, 0, 0.2, 1) });
  const dx = f < 58 ? interpolate(f, [0, 58], [120, -40], clamp) : interpolate(endT, [0, 1], [-40, 0]);
  const s = interpolate(endT, [0, 1], [1.15, 1]);
  const maskS = interpolate(endT, [0, 1], [1, 26]);
  const cover = interpolate(endT, [0.25, 0.9], [0, 1], clamp);
    const inner = (
    <div style={{ position: "absolute", inset: 0, translate: `${dx}px 0`, scale: String(s) }}>
      <Before f={f} />
    </div>
  );
  return (
    <AbsoluteFill style={{ background: C.dark }}>
      <AbsoluteFill style={{ scale: String(maskS), transformOrigin: ORIGIN, WebkitMaskImage: MASK_URL, maskImage: MASK_URL, WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskSize: "1080px 1920px", maskSize: "1080px 1920px" }}>
        <AbsoluteFill style={{ scale: String(1 / maskS), transformOrigin: ORIGIN, filter: "brightness(1.7) saturate(1.2)" }}>{inner}</AbsoluteFill>
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: cover }}>{inner}</AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- Reloj compartido (contador de tiempo) ----------
const Clock: React.FC<{ f: number }> = ({ f }) => {
  const mins = Math.floor(interpolate(f, [FLING, 440], [19 * 60, 27 * 60 + 12], clamp));
  const hh = Math.floor(mins / 60) % 24;
  const mm = mins % 60;
  const op = interpolate(f, [SPLIT + 4, SPLIT + 14], [0, 1], clamp);
  const label = `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
  return (
    <div style={{ position: "absolute", top: 120, left: 0, width: W, display: "flex", justifyContent: "center", opacity: op }}>
      <div style={{ background: "#fff", borderRadius: 999, padding: "14px 36px", fontFamily: HEAD, fontWeight: 700, fontSize: 58, color: C.ink, boxShadow: "0 10px 30px rgba(0,0,0,.3)", display: "flex", gap: 16, alignItems: "center" }}>
        <span style={{ fontSize: 44 }}>🕘</span>
        <span style={{ fontVariantNumeric: "tabular-nums" }}>{label}</span>
      </div>
    </div>
  );
};

// ---------- Inventario compartido ----------
const Inventory: React.FC<{ f: number }> = ({ f }) => {
  const inn = pop(f, INV + 4, 12);
  const stock = f < INV + 42 ? 8 : f < INV + 72 ? 7 : 6;
  const bump = (at: number) => interpolate(f, [at, at + 4, at + 12], [1, 1.25, 1], clamp);
  const k = bump(INV + 42) * bump(INV + 72);
  const tagR = pop(f, INV + 40, 10);
  const tagL = pop(f, INV + 70, 10);
  const out = interpolate(f, [OUTRO - 6, OUTRO], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: inn * out, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 540 - 250, top: 1150, width: 500, background: "#fff", borderRadius: 30, padding: "26px 30px", boxShadow: "0 24px 60px rgba(0,0,0,.35)", textAlign: "center", scale: String(0.85 + 0.15 * inn) }}>
        <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: 32, color: C.gray }}>Audífonos inalámbricos</div>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.ink, marginTop: 6 }}>
          Existencias: <span style={{ color: C.teal, display: "inline-block", scale: String(k) }}>{stock}</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 620, top: 1330, width: 400, textAlign: "center", opacity: tagR, translate: `0 ${(1 - tagR) * 20}px` }}>
        <span style={{ background: C.dark, color: "#fff", borderRadius: 999, padding: "12px 26px", fontFamily: BODY, fontWeight: 700, fontSize: 30 }}>−1 en mostrador</span>
      </div>
      <div style={{ position: "absolute", left: 60, top: 1330, width: 400, textAlign: "center", opacity: tagL, translate: `0 ${(1 - tagL) * 20}px` }}>
        <span style={{ background: "#fff", color: C.teal, borderRadius: 999, padding: "12px 26px", fontFamily: BODY, fontWeight: 700, fontSize: 30 }}>−1 en la web</span>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Escena dividida ----------
const Split: React.FC<{ f: number }> = ({ f }) => {
  const p = posAt(f);
  const x = (p / 100) * W;
  const v = Math.abs(posAt(f) - posAt(f - 1));
  const squish = 1 + Math.min(v / 8, 1) * 0.18;
  const labels = interpolate(f, [FLING + 20, FLING + 32], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Before f={f} />
      <AbsoluteFill style={{ clipPath: `inset(0 ${W - x}px 0 0)` }}>
        <After f={f} />
      </AbsoluteFill>
      {/* barra + asa */}
      <div style={{ position: "absolute", left: x - 4, top: 0, width: 8, height: H, background: "#fff", boxShadow: "0 0 18px rgba(0,0,0,.4)" }} />
      <div style={{ position: "absolute", left: x - 52, top: 960 - 52, width: 104, height: 104, borderRadius: 52, background: "#fff", boxShadow: "0 8px 28px rgba(0,0,0,.35)", scale: `${squish} 1`, display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
        <div style={{ width: 0, height: 0, borderTop: "13px solid transparent", borderBottom: "13px solid transparent", borderRight: `18px solid ${C.teal}` }} />
        <div style={{ width: 0, height: 0, borderTop: "13px solid transparent", borderBottom: "13px solid transparent", borderLeft: `18px solid ${C.teal}` }} />
      </div>
      {/* etiquetas */}
      <div style={{ position: "absolute", top: 230, left: 40, opacity: labels, fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: "#fff", background: "rgba(18,26,34,.35)", padding: "8px 20px", borderRadius: 12 }}>EN LÍNEA</div>
      <div style={{ position: "absolute", top: 230, right: 40, opacity: labels, fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: "#fff", background: "rgba(18,26,34,.5)", padding: "8px 20px", borderRadius: 12 }}>SOLO MOSTRADOR</div>
      <Clock f={f} />
      <Inventory f={f} />
    </AbsoluteFill>
  );
};

// ---------- Cierre grain-dissolve ----------
const Grain: React.FC = () => {
  const f = useCurrentFrame(); // local, 0 = OUTRO
  const D = 66; // duración del efecto
  const t = f / D;
  const burst = interpolate(t, [0.13, 0.28], [0, 1], { ...clamp, easing: outCubic });
  const lock = interpolate(t, [0.68, 0.9], [0, 1], { ...clamp, easing: outCubic });
  const amt = burst * (1 - lock);
  const cross = interpolate(t, [0.6, 0.71], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const glow = burst * 0.3 + lock * 0.7 - interpolate(t, [0.88, 1], [0, 0.45], clamp);
  const seed = Math.floor(t * 46);
  const lineIn = interpolate(f, [0, 6], [0, 1], clamp);
  const ctaIn = interpolate(f, [CTA - OUTRO, CTA - OUTRO + 14], [0, 1], { ...clamp, easing: outExpo });
  const logoK = interpolate(f, [CTA - OUTRO, CTA - OUTRO + 18], [0, 1], { ...clamp, easing: outExpo });
  const logoUp = -480 * logoK;
  return (
    <AbsoluteFill style={{ background: C.teal }}>
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <filter id="grainF" x="-20%" y="-50%" width="140%" height="200%">
          <feTurbulence type="fractalNoise" baseFrequency={0.9 + 0.4 * amt} numOctaves={2} seed={seed} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={52 * amt} xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation={1.1 * amt} />
        </filter>
      </svg>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", translate: `0 ${logoUp}px`, scale: String(1 - 0.45 * logoK) }}>
        <div style={{ filter: `url(#grainF) drop-shadow(0 0 ${4 + 20 * Math.max(0, glow)}px rgba(255,255,255,${0.2 + 0.5 * Math.max(0, glow)}))`, position: "relative", width: 1000, height: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ position: "absolute", fontFamily: HEAD, fontWeight: 700, fontSize: 82, color: "#fff", textAlign: "center", lineHeight: 1.1, opacity: lineIn * (1 - cross) }}>
            Tu negocio,<br />en automático.
          </div>
          <Img src={staticFile("img/imago_blanco.png")} style={{ position: "absolute", width: 640, opacity: cross }} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: ctaIn, translate: `0 ${(1 - ctaIn) * 40 + 180}px` }}>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 70, color: "#fff", textAlign: "center", lineHeight: 1.1 }}>Diagnóstico de<br />30 min sin costo</div>
        <div style={{ marginTop: 44, background: "#fff", color: C.teal, borderRadius: 999, padding: "22px 44px", fontFamily: HEAD, fontWeight: 700, fontSize: 50 }}>WhatsApp 222 352 6054</div>
        <div style={{ marginTop: 26, fontFamily: BODY, fontWeight: 500, fontSize: 40, color: C.dark }}>dyntec.com.mx</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const ReelTienda: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.dark }}>
      <Sequence durationInFrames={SPLIT}>
        <Opening f={f} />
      </Sequence>
      <Sequence from={SPLIT} durationInFrames={OUTRO - SPLIT}>
        <AbsoluteFill>
          <Split f={f} />
        </AbsoluteFill>
      </Sequence>
      <Sequence from={OUTRO}>
        <Grain />
      </Sequence>
      <Sequence durationInFrames={CTA}>
        <KaraokeCaptions captions={captions as Caption[]} top={1580} />
      </Sequence>

      <Audio src={staticFile("audio/reel_mar_tienda_voz.mp3")} volume={1} />
      <Sfx at={60} src="air-whoosh-powerful" vol={0.45} />
      <Sfx at={SPLIT + 10} src="lock-quick" vol={0.5} />
      <Sfx at={FLING - 2} src="whoosh-fast" vol={0.6} />
      <Sfx at={FLING + 10} src="clock-tick-single" vol={0.5} />
      <Sfx at={374} src="ui-select-click" vol={0.6} />
      <Sfx at={386} src="ui-message-pop" vol={0.5} />
      <Sfx at={418} src="ui-popup-dry" vol={0.45} />
      <Sfx at={INV + 42} src="ui-select-click" vol={0.5} />
      <Sfx at={INV + 72} src="ui-select-click" vol={0.5} />
      <Sfx at={OUTRO + 9} src="transition-snap" vol={0.4} />
      <Sfx at={OUTRO + 45} src="bass-hit-short" vol={0.6} />
      <Sfx at={OUTRO + 50} src="sparkle-touch" vol={0.4} />
      <Sfx at={CTA} src="swoosh-quick" vol={0.45} />
    </AbsoluteFill>
  );
};
