// R11 · Serie #AutomatizaEsto — Ep. 1 "La cotización en 15 s" (S6, sábado 2027-01-09). SIN VOZ.
// Plantilla de la serie: cuadro 1 con el dato del problema, 4 tomas de pantalla (datos ficticios) con cursor y
// cronómetro, comparación y cierre "Ep. N · Síguenos para el siguiente". Música: pista_electrofunk_124bpm.
// Toda la tipografía respeta la zona segura de TikTok (≈200 px arriba, 480 abajo, 160 a la derecha) para reutilizar
// la misma composición en la versión TikTok y en el reel de prueba (prop `variant` cambia solo los primeros 2–3 s).
// Tomas video-shotcraft (modo una toma):
//  · interaction/type-and-filter → escribir el cliente a 3 f/carácter (cursor fijo → parpadeo 8 f), respiro de 11 f,
//    tarjetas no elegidas salen escalonadas 0.4 f (5 f, bajan 8 px), la elegida sube a su lugar real en 10 f
//    bezier(0.35,0,0.2,1) flotando, clic con doble onda (desfase 3 f, 10 f, radio 14→54/78) y empuje de cámara 16 f.
//  · data/odometer-digit-roll → cronómetro 00:00 → 00:15.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { Audio } from "@remotion/media";
import { C, HEAD, BODY, clamp, outExpo, inOutCubic } from "./brand";

export const COTIZACION_DURATION = 450;
export type CotVariant = "ig" | "trial" | "tiktok";

const seg = (f: number, a: number, b: number, easing?: (n: number) => number) =>
  interpolate(f, [a, b], [0, 1], { ...clamp, easing });
const lerp = (k: number, a: number, b: number) => a + (b - a) * k;
const popE = Easing.bezier(0.34, 1.56, 0.64, 1);
const AMBER = "#f2b84b";

const Sfx: React.FC<{ at: number; src: string; vol?: number }> = ({ at, src, vol = 0.6 }) => (
  <Sequence from={at} layout="none">
    <Audio src={staticFile(`sfx/${src}.mp3`)} volume={vol} />
  </Sequence>
);

// línea de tiempo
const HOOK_END = 66;
const S1 = 66; // buscar cliente
const TYPE_START = S1 + 12;
const QUERY = "Taller Ruiz";
const FILTER = TYPE_START + QUERY.length * 3 + 11;
const CLICK1 = FILTER + 18;
const S2 = CLICK1 + 18; // productos
const S3 = S2 + 66; // PDF
const S4 = S3 + 48; // WhatsApp
const RESULT = S4 + 54;
const OUTRO = 404;

const HOOKS: Record<CotVariant, { top: string; big: string; accent: string }> = {
  ig: { top: "#AutomatizaEsto · Ep. 1", big: "2 h al día", accent: "haciendo cotizaciones" },
  trial: { top: "¿Sigues cotizando a mano?", big: "Mira esto:", accent: "una cotización en 15 s" },
  tiktok: { top: "Si tienes negocio:", big: "Pierdes ventas", accent: "por cotizar lento" },
};

const Hook: React.FC<{ v: CotVariant }> = ({ v }) => {
  const f = useCurrentFrame();
  const h = HOOKS[v];
  const s = lerp(seg(f, 0, 14, outExpo), 1.1, 1);
  const acc = seg(f, 0, 10, outExpo);
  const out = seg(f, HOOK_END - 6, HOOK_END, Easing.in(Easing.quad));
  // reloj de arena "perdiendo" horas
  const spin = f * 6;
  return (
    <AbsoluteFill style={{ background: C.dark, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(90,195,183,.08) 2px,transparent 2px),linear-gradient(90deg,rgba(90,195,183,.08) 2px,transparent 2px)", backgroundSize: "90px 90px", translate: `0 ${f * 1.5}px` }} />
      <div style={{ position: "absolute", left: 80, right: 180, top: 300, opacity: 1 - out, scale: String(s), transformOrigin: "0% 0%" }}>
        <div style={{ display: "inline-block", padding: "12px 26px", borderRadius: 999, background: C.teal, color: "#fff", fontFamily: HEAD, fontWeight: 700, fontSize: 44 }}>{h.top}</div>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 190, lineHeight: 0.95, letterSpacing: "-0.05em", color: "#fff", marginTop: 40 }}>{h.big}</div>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 96, lineHeight: 1, letterSpacing: "-0.04em", color: C.mint, marginTop: 14, opacity: lerp(acc, 0.55, 1), translate: `${(1 - acc) * 60}px 0` }}>{h.accent}</div>
      </div>
      <svg width="300" height="300" viewBox="0 0 100 100" style={{ position: "absolute", left: 80, top: 1120, opacity: 1 - out }}>
        <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="6" />
        <circle cx="50" cy="50" r="44" fill="none" stroke="#e46a5e" strokeWidth="6" strokeDasharray={`${(f % 60) / 60 * 276} 276`} transform="rotate(-90 50 50)" />
        <line x1="50" y1="50" x2="50" y2="16" stroke="#fff" strokeWidth="5" strokeLinecap="round" transform={`rotate(${spin} 50 50)`} />
      </svg>
    </AbsoluteFill>
  );
};

// cronómetro (00:SS)
const Stopwatch: React.FC = () => {
  const f = useCurrentFrame();
  const secs = Math.min(15, Math.max(0, (f - S1) / ((RESULT - S1) / 15)));
  const s = Math.floor(secs);
  const done = f >= RESULT;
  return (
    <div style={{ position: "absolute", left: 80, top: 210, display: "flex", alignItems: "center", gap: 18, padding: "14px 28px", borderRadius: 999, background: done ? C.teal : C.dark, color: "#fff", fontFamily: HEAD, fontWeight: 700, fontSize: 52, fontVariantNumeric: "tabular-nums", boxShadow: "0 12px 30px rgba(0,0,0,.2)" }}>
      <span style={{ width: 22, height: 22, borderRadius: 11, background: done ? "#fff" : "#e46a5e", opacity: done || Math.floor(f / 10) % 2 ? 1 : 0.35 }} />
      00:{String(s).padStart(2, "0")}
    </div>
  );
};

const Cursor: React.FC<{ x: number; y: number; press?: boolean }> = ({ x, y, press }) => (
  <svg width="64" height="64" viewBox="0 0 24 24" style={{ position: "absolute", left: x, top: y, scale: press ? "0.88" : "1", zIndex: 50 }}>
    <path d="M4 2l16 9-7 2-3 7z" fill={C.dark} stroke="#fff" strokeWidth="1.5" />
  </svg>
);

const Ripple: React.FC<{ at: number; x: number; y: number }> = ({ at, x, y }) => {
  const f = useCurrentFrame();
  return (
    <>
      {[0, 1].map((r) => {
        const st = at + r * 3;
        const t = seg(f, st, st + 10);
        if (f < st || t >= 1) return null;
        const rad = lerp(t, 14, r === 0 ? 54 : 78);
        return <div key={r} style={{ position: "absolute", left: x - rad, top: y - rad, width: rad * 2, height: rad * 2, borderRadius: "50%", border: `4px solid ${AMBER}`, opacity: 1 - t, zIndex: 49 }} />;
      })}
    </>
  );
};

// marco de app
const AppFrame: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div style={{ position: "absolute", left: 60, width: 860, top: 330, height: 1100, borderRadius: 40, background: "#fff", boxShadow: "0 40px 100px rgba(18,26,34,.18)", overflow: "hidden", border: "2px solid #e3eeec" }}>
    <div style={{ height: 96, display: "flex", alignItems: "center", gap: 16, padding: "0 36px", borderBottom: "2px solid #eef3f2", fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: C.ink }}>
      <span style={{ width: 46, height: 46, borderRadius: 12, background: C.teal, display: "grid", placeItems: "center", color: "#fff", fontSize: 26 }}>✦</span>
      {title}
      <span style={{ marginLeft: "auto", fontFamily: BODY, fontWeight: 500, fontSize: 22, color: "#7b8a8f" }}>Datos de ejemplo</span>
    </div>
    <div style={{ position: "relative", height: 1004 }}>{children}</div>
  </div>
);

// ---- Toma 1 · buscar cliente (type-and-filter) ----
const CLIENTS = ["Taller Ruiz", "Papelería Sol", "Clínica Norte", "Taller Rivas", "Café Ámbar", "Ferretería 5 de Mayo"];
const TARGET = 0;
const Shot1: React.FC = () => {
  const f = useCurrentFrame();
  const typed = f < TYPE_START ? 0 : Math.min(QUERY.length, Math.floor((f - TYPE_START) / 3) + 1);
  const typingEnd = TYPE_START + QUERY.length * 3;
  const caret = f <= typingEnd || Math.floor((f - typingEnd) / 8) % 2 === 0;
  const camK = seg(f, CLICK1 + 2, CLICK1 + 18, inOutCubic);
  const enter = seg(f, S1, S1 + 10, outExpo);
  return (
    <AbsoluteFill style={{ scale: String(lerp(camK, 1, 1.6)), transformOrigin: "300px 640px", opacity: enter }}>
      <AppFrame title="Nueva cotización">
        <div style={{ position: "absolute", left: 36, right: 36, top: 36, height: 96, borderRadius: 24, border: `3px solid ${typed ? C.teal : "#cfdcd9"}`, display: "flex", alignItems: "center", padding: "0 28px", gap: 18, fontFamily: BODY, fontSize: 40, color: C.ink }}>
          <span style={{ color: "#7b8a8f" }}>⌕</span>
          {typed ? QUERY.slice(0, typed) : <span style={{ color: "#9aa6a9" }}>Buscar cliente…</span>}
          {f >= TYPE_START - 2 && <span style={{ width: 4, height: 46, background: C.teal, opacity: caret ? 1 : 0, marginLeft: -12 }} />}
        </div>
        {CLIENTS.map((c, i) => {
          const isT = i === TARGET;
          const rank = i < TARGET ? i : i - 1;
          const outCue = FILTER + rank * 0.4;
          const o = isT ? 0 : seg(f, outCue, outCue + 5);
          const baseY = 170 + i * 132;
          const slide = isT ? 1 : 0;
          const float = Math.sin(seg(f, FILTER, FILTER + 10) * Math.PI) * slide;
          return (
            <div key={c} style={{ position: "absolute", left: 36, right: 36, top: baseY + o * 8, height: 112, borderRadius: 22, background: "#f7faf9", border: `2px solid ${isT && f >= CLICK1 ? AMBER : "#eef3f2"}`, display: "flex", alignItems: "center", gap: 22, padding: "0 26px", opacity: 1 - o, scale: String(1 + 0.02 * float), boxShadow: `0 ${4 + float * 18}px ${10 + float * 30}px rgba(18,26,34,${0.06 + float * 0.1})` }}>
              <span style={{ width: 64, height: 64, borderRadius: 18, background: i % 2 ? C.mint : C.teal, color: "#fff", display: "grid", placeItems: "center", fontFamily: HEAD, fontWeight: 700, fontSize: 30 }}>{c[0]}</span>
              <span style={{ fontFamily: BODY, fontWeight: 700, fontSize: 36, color: C.ink }}>{c}</span>
              <span style={{ marginLeft: "auto", fontFamily: BODY, fontSize: 26, color: "#7b8a8f" }}>Cliente frecuente</span>
            </div>
          );
        })}
      </AppFrame>
      <Ripple at={CLICK1} x={330} y={650} />
      {f >= FILTER && <Cursor x={lerp(seg(f, FILTER, CLICK1 - 1, inOutCubic), 760, 320)} y={lerp(seg(f, FILTER, CLICK1 - 1, inOutCubic), 1300, 640)} press={f >= CLICK1 && f < CLICK1 + 4} />}
    </AbsoluteFill>
  );
};

// ---- Toma 2 · productos del catálogo ----
const ITEMS: [string, number, number][] = [["Cambio de aceite", 1, 850], ["Filtro de aire", 1, 320], ["Balatas delanteras", 2, 690], ["Mano de obra", 1, 600]];
const Shot2: React.FC = () => {
  const f = useCurrentFrame();
  const enter = seg(f, S2, S2 + 8, outExpo);
  let total = 0;
  return (
    <AbsoluteFill style={{ opacity: enter, scale: String(lerp(enter, 1.06, 1)) }}>
      <AppFrame title="Taller Ruiz · Cotización #0142">
        <div style={{ position: "absolute", left: 36, right: 36, top: 30, fontFamily: BODY, fontWeight: 700, fontSize: 24, letterSpacing: "0.16em", color: "#7b8a8f" }}>CONCEPTOS DEL CATÁLOGO</div>
        {ITEMS.map(([n, q, p], i) => {
          const at = S2 + 8 + i * 9;
          const k = seg(f, at, at + 8, Easing.bezier(0.2, 0.75, 0.25, 1));
          if (k > 0.5) total += q * p;
          return (
            <div key={n} style={{ position: "absolute", left: 36, right: 36, top: 80 + i * 118, height: 100, borderRadius: 20, background: "#f7faf9", display: "flex", alignItems: "center", padding: "0 26px", gap: 18, opacity: k, translate: `${(1 - k) * 80}px 0`, fontFamily: BODY, fontSize: 34, color: C.ink }}>
              <span style={{ flex: 1, fontWeight: 500 }}>{n}</span>
              <span style={{ color: "#7b8a8f" }}>×{q}</span>
              <span style={{ fontWeight: 700, minWidth: 170, textAlign: "right" }}>${(q * p).toLocaleString("es-MX")}</span>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 36, right: 36, top: 590, height: 2, background: "#eef3f2" }} />
        <div style={{ position: "absolute", left: 36, right: 36, top: 620, display: "flex", justifyContent: "space-between", fontFamily: HEAD, fontWeight: 700, fontSize: 56, color: C.ink }}>
          <span>Total con IVA</span>
          <span style={{ color: C.teal, fontVariantNumeric: "tabular-nums" }}>${Math.round(total * 1.16).toLocaleString("es-MX")}</span>
        </div>
        <div style={{ position: "absolute", left: 36, right: 36, top: 760, height: 110, borderRadius: 999, background: C.teal, color: "#fff", display: "grid", placeItems: "center", fontFamily: HEAD, fontWeight: 700, fontSize: 44, scale: f >= S3 - 8 && f < S3 - 4 ? "0.95" : "1" }}>Generar PDF</div>
      </AppFrame>
      <Ripple at={S3 - 8} x={490} y={1255} />
      {f >= S2 + 40 && <Cursor x={lerp(seg(f, S2 + 40, S3 - 9, inOutCubic), 820, 480)} y={lerp(seg(f, S2 + 40, S3 - 9, inOutCubic), 900, 1245)} press={f >= S3 - 8 && f < S3 - 4} />}
    </AbsoluteFill>
  );
};

// ---- Toma 3 · PDF listo ----
const Shot3: React.FC = () => {
  const f = useCurrentFrame();
  const fly = seg(f, S3, S3 + 14, popE);
  const stamp = seg(f, S3 + 18, S3 + 24, Easing.bezier(0.2, 1.6, 0.4, 1));
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <div style={{ position: "absolute", left: 170, top: 380, width: 640, height: 880, background: "#fff", borderRadius: 18, boxShadow: "0 40px 90px rgba(18,26,34,.2)", padding: 50, boxSizing: "border-box", rotate: `${lerp(fly, -12, -2)}deg`, translate: `0 ${(1 - fly) * 700}px`, scale: String(lerp(fly, 0.7, 1)) }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ width: 120, height: 40, borderRadius: 8, background: "#e8efee" }} />
          <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: C.ink }}>COTIZACIÓN</div>
        </div>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <div key={i} style={{ marginTop: i ? 26 : 60, height: 22, borderRadius: 6, background: "#eef3f2", width: `${[90, 70, 84, 60, 78, 66, 50][i]}%` }} />)}
        <div style={{ position: "absolute", left: 50, right: 50, bottom: 70, display: "flex", justifyContent: "space-between", fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.ink }}>
          <span>Total</span><span style={{ color: C.teal }}>$3,654</span>
        </div>
        <div style={{ position: "absolute", right: 40, top: 360, padding: "14px 30px", border: `6px solid ${C.teal}`, borderRadius: 14, color: C.teal, fontFamily: HEAD, fontWeight: 700, fontSize: 60, rotate: "-10deg", opacity: stamp, scale: String(lerp(stamp, 1.8, 1)) }}>PDF ✓</div>
      </div>
    </AbsoluteFill>
  );
};

// ---- Toma 4 · enviado por WhatsApp ----
const Shot4: React.FC = () => {
  const f = useCurrentFrame();
  const phone = seg(f, S4, S4 + 10, outExpo);
  const bub = seg(f, S4 + 12, S4 + 22, popE);
  const ticks = f >= S4 + 34;
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <div style={{ position: "absolute", left: 190, top: 330, width: 600, height: 1100, borderRadius: 70, background: C.dark, padding: 22, boxSizing: "border-box", translate: `0 ${(1 - phone) * 300}px`, opacity: phone }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 52, background: "#ece5dd", overflow: "hidden", position: "relative" }}>
          <div style={{ height: 120, background: "#0f5c50", display: "flex", alignItems: "center", gap: 18, padding: "0 30px", color: "#fff", fontFamily: BODY, fontWeight: 700, fontSize: 32 }}>
            <span style={{ width: 64, height: 64, borderRadius: 32, background: C.mint, display: "grid", placeItems: "center" }}>T</span> Taller Ruiz
          </div>
          <div style={{ position: "absolute", left: 30, top: 170, maxWidth: 380, background: "#fff", borderRadius: "6px 24px 24px 24px", padding: "16px 22px", fontFamily: BODY, fontSize: 30, color: C.ink }}>¿Me mandas la cotización?</div>
          <div style={{ position: "absolute", right: 30, top: 330, width: 420, background: "#d9fdd3", borderRadius: "24px 6px 24px 24px", padding: 18, boxSizing: "border-box", opacity: bub, scale: String(lerp(bub, 0.6, 1)), transformOrigin: "100% 0%" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18, background: "rgba(255,255,255,.7)", borderRadius: 16, padding: 18 }}>
              <span style={{ width: 70, height: 84, borderRadius: 10, background: "#e46a5e", color: "#fff", display: "grid", placeItems: "center", fontFamily: HEAD, fontWeight: 700, fontSize: 24 }}>PDF</span>
              <span style={{ fontFamily: BODY, fontSize: 28, color: C.ink, lineHeight: 1.25 }}>Cotización_0142.pdf<br /><span style={{ color: "#7b8a8f", fontSize: 22 }}>1 página</span></span>
            </div>
            <div style={{ fontFamily: BODY, fontSize: 28, color: C.ink, marginTop: 12 }}>¡Listo! Aquí va tu cotización.</div>
            <div style={{ textAlign: "right", fontFamily: BODY, fontSize: 24, color: ticks ? "#34b7f1" : "#7b8a8f", fontWeight: 700 }}>{ticks ? "✓✓" : "✓"}</div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---- Resultado ----
const Result: React.FC = () => {
  const f = useCurrentFrame();
  const a = seg(f, RESULT, RESULT + 8, popE);
  const b = seg(f, RESULT + 16, RESULT + 26, outExpo);
  return (
    <AbsoluteFill style={{ background: C.teal }}>
      <div style={{ position: "absolute", left: 80, right: 180, top: 360, fontFamily: HEAD, fontWeight: 700, color: "#fff", letterSpacing: "-0.05em" }}>
        <div style={{ fontSize: 110, lineHeight: 1, textDecoration: "line-through", textDecorationColor: C.dark, textDecorationThickness: 14, opacity: 0.75 }}>2 horas</div>
        <div style={{ fontSize: 260, lineHeight: 1, marginTop: 20, opacity: a, scale: String(lerp(a, 1.5, 1)), transformOrigin: "0% 50%" }}>15 s</div>
        <div style={{ fontSize: 64, lineHeight: 1.1, letterSpacing: "-0.02em", color: C.dark, marginTop: 30, opacity: b, translate: `0 ${(1 - b) * 20}px` }}>Cliente, precios del catálogo, PDF y WhatsApp.</div>
      </div>
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const a = seg(f, OUTRO, OUTRO + 10, outExpo);
  return (
    <AbsoluteFill style={{ background: C.dark }}>
      <div style={{ position: "absolute", left: 80, right: 180, top: 520, opacity: a, translate: `0 ${(1 - a) * 24}px` }}>
        <div style={{ display: "inline-block", padding: "12px 26px", borderRadius: 999, background: C.teal, color: "#fff", fontFamily: HEAD, fontWeight: 700, fontSize: 44 }}>#AutomatizaEsto · Ep. 1</div>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 96, lineHeight: 1, letterSpacing: "-0.04em", color: "#fff", marginTop: 34 }}>Síguenos para<br /><span style={{ color: C.mint }}>el siguiente.</span></div>
      </div>
      <Img src={staticFile("img/imago_blanco.png")} style={{ position: "absolute", left: 80, top: 1180, width: 260, opacity: a }} />
    </AbsoluteFill>
  );
};

export const ReelCotizacion: React.FC<{ variant: CotVariant }> = ({ variant }) => {
  const f = useCurrentFrame();
  const inShots = f >= S1 && f < RESULT;
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      {f < HOOK_END && <Hook v={variant} />}
      {f >= S1 && f < S2 && <Shot1 />}
      {f >= S2 && f < S3 && <Shot2 />}
      {f >= S3 && f < S4 && <Shot3 />}
      {f >= S4 && f < RESULT && <Shot4 />}
      {f >= RESULT && f < OUTRO && <Result />}
      {f >= OUTRO && <Outro />}
      {(inShots || (f >= RESULT && f < RESULT + 20)) && <Stopwatch />}

      <Audio src={staticFile("audio/pista_electrofunk_124bpm.mp3")} volume={(fr) => interpolate(fr, [0, 4, 410, 450], [0.45, 0.5, 0.5, 0], clamp)} />
      <Sfx at={0} src="bass-hit-short" vol={0.4} />
      <Sfx at={S1} src="whoosh-fast" vol={0.35} />
      {Array.from({ length: QUERY.length }, (_, i) => <Sfx key={i} at={TYPE_START + i * 3} src="clock-tick-single" vol={0.15} />)}
      <Sfx at={FILTER} src="swoosh-quick" vol={0.3} />
      <Sfx at={CLICK1} src="ui-select-click" vol={0.6} />
      {ITEMS.map((_, i) => <Sfx key={i} at={S2 + 8 + i * 9} src="ui-message-pop" vol={0.25} />)}
      <Sfx at={S3 - 8} src="ui-select-click" vol={0.55} />
      <Sfx at={S3 + 18} src="camera-shutter-hard" vol={0.4} />
      <Sfx at={S4 + 12} src="ui-popup-dry" vol={0.45} />
      <Sfx at={RESULT} src="transition-snap" vol={0.5} />
      <Sfx at={OUTRO} src="swoosh-quick" vol={0.4} />
    </AbsoluteFill>
  );
};
