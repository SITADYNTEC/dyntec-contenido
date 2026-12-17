// R1 · Texto cinético — "Esto NO pasa a 2027" (cierre de año, jueves 2026-12-24). SIN VOZ.
// Pista propia electrofunk 124 BPM. Solo tipografía, sin mockups.
// Tomas video-shotcraft: lead-word-zoom-assemble ("Tiempo"), vertical-word-roll (dígito 6→7),
// logo-shrink-wordmark-lockup (cierre simplificado). Motivo propio: cinta de "se queda en 2026".
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { Audio } from "@remotion/media";
import { C, HEAD, BODY, clamp, outExpo, outCubic } from "./brand";

const FPS = 30;
const P = 60 / 124;
const OFFSET_BEATS = 9; // la entrada del bajo (tiempo 31 de la pista) cae en "Tiempo" (tiempo 22)
const B = (n: number) => Math.round((0.035 + P * n) * FPS);
const b0 = (n: number) => (n <= 0 ? 0 : B(n));
export const CIERRE_DURATION = B(36);

const seg = (f: number, a: number, b: number, easing?: (n: number) => number) => interpolate(f, [a, b], [0, 1], { ...clamp, easing });
const ZOOM = Easing.bezier(0.5, 0, 0.05, 1);
const SLAM = Easing.bezier(0.2, 1.5, 0.4, 1);

const Sfx: React.FC<{ at: number; src: string; vol?: number }> = ({ at, src, vol = 0.5 }) => (
  <Sequence from={at} layout="none">
    <Audio src={staticFile(`sfx/${src}.mp3`)} volume={vol} />
  </Sequence>
);

// Cinta que corre sin parar
const Tape: React.FC<{ y: number; rot: number; bg: string; fg: string; dir?: 1 | -1; f: number; text?: string }> = ({ y, rot, bg, fg, dir = 1, f, text = "SE QUEDA EN 2026" }) => (
  <div style={{ position: "absolute", left: -200, width: 1480, top: y, height: 92, background: bg, rotate: `${rot}deg`, overflow: "hidden", display: "flex", alignItems: "center" }}>
    <div style={{ whiteSpace: "nowrap", fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: fg, translate: `${dir === 1 ? -f * 7 : -1400 + f * 7}px 0` }}>
      {Array.from({ length: 12 }).map((_, i) => (
        <span key={i} style={{ marginRight: 44 }}>{text}<span style={{ marginLeft: 44 }}>×</span></span>
      ))}
    </div>
  </div>
);

// ---------- Gancho ----------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const z = 1.09 - 0.09 * seg(f, 0, 9, outExpo) + 0.03 * seg(f, 9, B(4));
  const hit = (n: number) => interpolate(f, [b0(n), b0(n) + 9], [0.14, 0], clamp);
  const no = 1 + (f >= B(3) ? hit(3) : f >= B(2) ? hit(2) : f >= B(1) ? hit(1) : interpolate(f, [0, 8], [0.12, 0], { ...clamp, easing: outCubic }));
  return (
    <AbsoluteFill style={{ background: C.dark, overflow: "hidden" }}>
      <Tape y={250} rot={-5} bg={C.mint} fg={C.dark} f={f} />
      <Tape y={1490} rot={-5} bg={C.teal} fg="#fff" f={f} dir={-1} />
      <div style={{ position: "absolute", left: 80, right: 80, top: 500, fontFamily: HEAD, fontWeight: 700, color: "#fff", letterSpacing: "-0.05em", lineHeight: 0.98, fontSize: 200, scale: String(z), transformOrigin: "0% 50%" }}>
        Esto{" "}
        <span style={{ display: "inline-block", background: C.red, color: "#fff", padding: "0 34px 14px 26px", borderRadius: 26, scale: String(no), rotate: "-4deg", transformOrigin: "0% 50%" }}>NO</span>
        <br />pasa a
        <br />
        <span style={{ fontSize: 350, lineHeight: 0.95, color: C.mint }}>2027</span>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Lo que se queda ----------
type Item = { bg: string; fg: string; stamp: string; pre: string; big: string; size: number; pattern?: "grid" | "lines" | "dots"; font?: string; from: "right" | "bottom" | "left" | "top" };
const ITEMS: Item[] = [
  { bg: C.paper, fg: C.ink, stamp: C.red, pre: "El Excel", big: "final_\nFINAL_\nv3.xlsx", size: 205, pattern: "grid", from: "right" },
  { bg: C.teal, fg: "#fff", stamp: C.dark, pre: "El clásico", big: "“Ahorita\nte\ncontesto”", size: 196, from: "bottom" },
  { bg: "#fff", fg: C.ink, stamp: C.red, pre: "La libreta de", big: "“¿quién\nnos\ndebe?”", size: 214, pattern: "lines", from: "left" },
  { bg: C.dark, fg: "#fff", stamp: C.mint, pre: "El corte de caja", big: "a las\n11 p. m.", size: 262, pattern: "dots", from: "top" },
  { bg: C.mint, fg: C.dark, stamp: C.dark, pre: "Y el famoso", big: "“Mañana\nte mando\nla factura”", size: 186, from: "right" },
];
const PATTERNS: Record<string, React.CSSProperties> = {
  grid: { backgroundImage: `linear-gradient(rgba(0,148,129,.2) 3px,transparent 3px),linear-gradient(90deg,rgba(0,148,129,.2) 3px,transparent 3px)`, backgroundSize: "216px 96px" },
  lines: { backgroundImage: `linear-gradient(rgba(0,148,129,.28) 4px,transparent 4px)`, backgroundSize: "100% 108px" },
  dots: { backgroundImage: `radial-gradient(rgba(90,195,183,.28) 5px,transparent 6px)`, backgroundSize: "72px 72px" },
};
const IT = 3; // tiempos por elemento

const ItemCard: React.FC<{ it: Item; i: number }> = ({ it, i }) => {
  const f = useCurrentFrame();
  const inn = seg(f, 0, 7, outExpo);
  const off = (1 - inn) * 100;
  const tr = { right: `${off}% 0`, left: `-${off}% 0`, bottom: `0 ${off}%`, top: `0 -${off}%` }[it.from];
  const hitAt = B(i * IT + 1) - B(i * IT) + 4;
  const st = seg(f, hitAt, hitAt + 5, SLAM);
  const shake = f >= hitAt + 3 && f < hitAt + 9 ? [10, -8, 6, -4, 2, 0][f - hitAt - 3] : 0;
  const drift = interpolate(f, [0, 44], [0, -26], clamp);
  const lines = it.big.split("\n");
  return (
    <AbsoluteFill style={{ background: it.bg, translate: tr, overflow: "hidden", boxShadow: "0 0 80px rgba(0,0,0,.35)" }}>
      {it.pattern ? <AbsoluteFill style={{ ...PATTERNS[it.pattern], backgroundPosition: `0px ${-f * 1.6}px` }} /> : null}
      <div style={{ position: "absolute", left: 80, right: 60, top: 440, color: it.fg, translate: `${shake}px ${drift - shake}px` }}>
        <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 68, marginBottom: 18 }}>{it.pre}</div>
        {lines.map((l, k) => {
          const a = seg(f, 1 + k * 2, 8 + k * 2, outExpo);
          return (
            <div key={k} style={{ fontFamily: HEAD, fontWeight: 700, fontSize: it.size, lineHeight: 1, letterSpacing: "-0.055em", whiteSpace: "nowrap", translate: `${(1 - a) * 90}px 0` }}>{l}</div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 70, top: 1245, border: `14px solid ${it.stamp}`, borderRadius: 26, padding: "18px 34px 24px", background: it.bg, color: it.stamp, fontFamily: HEAD, fontWeight: 700, fontSize: 98, letterSpacing: "-0.03em", lineHeight: 1, whiteSpace: "nowrap", rotate: "-7deg", opacity: f >= hitAt ? 1 : 0, scale: String(2.4 - 1.4 * st) }}>
        Se queda en 2026
      </div>
    </AbsoluteFill>
  );
};

const Progress: React.FC = () => {
  const f = useCurrentFrame();
  const per = B(4 + IT) - B(4);
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: 270, display: "flex", gap: 14, padding: 14, borderRadius: 30, background: "rgba(18,26,34,.82)" }}>
      {ITEMS.map((_, i) => (
        <div key={i} style={{ flex: 1, height: 14, borderRadius: 7, background: "rgba(255,255,255,.28)", overflow: "hidden" }}>
          <div style={{ width: `${seg(f, i * per, (i + 1) * per) * 100}%`, height: "100%", background: "#fff" }} />
        </div>
      ))}
    </div>
  );
};

// ---------- Giro ----------
const Turn: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.dark, justifyContent: "center", padding: "0 80px" }}>
      <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 168, lineHeight: 1, letterSpacing: "-0.05em", color: "#fff", scale: String(1 + 0.05 * seg(f, 0, 44)), transformOrigin: "0% 50%" }}>
        {["Lo que", "sí pasa", "a 2027:"].map((l, i) => (
          <div key={l} style={{ opacity: f >= i * 4 ? 1 : 0, translate: `0 ${(1 - seg(f, i * 4, i * 4 + 8, outExpo)) * 60}px`, color: i === 1 ? C.mint : "#fff" }}>{l}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// lead-word-zoom-assemble adaptado a vertical: la palabra llena el cuadro, sigue empujando
// y se recoge a su lugar mientras el resto de la frase entra en su hueco.
const Tiempo: React.FC = () => {
  const f = useCurrentFrame();
  const scale = interpolate(f, [0, 14], [1.62, 1.62 * 1.06], { ...clamp, easing: Easing.bezier(0.25, 1, 0.5, 1) }) + interpolate(f, [14, 28], [0, 1 - 1.62 * 1.06], { ...clamp, easing: ZOOM });
  const y = interpolate(f, [14, 32], [330, 0], { ...clamp, easing: ZOOM });
  const rest = ["para vender,", "para tu equipo", "y para irte", "temprano."];
  return (
    <AbsoluteFill style={{ background: C.teal, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 480, textAlign: "center", fontFamily: HEAD, fontWeight: 700, fontSize: 236, letterSpacing: "-0.06em", lineHeight: 1, color: "#fff", scale: String(scale), translate: `0 ${y}px`, transformOrigin: "50% 60%", whiteSpace: "nowrap" }}>Tiempo</div>
      <div style={{ position: "absolute", left: 96, top: 760, fontFamily: HEAD, fontWeight: 700, fontSize: 126, letterSpacing: "-0.045em", lineHeight: 1.08, color: C.dark }}>
        {rest.map((l, i) => {
          const s = i < 1 ? 24 : B(i + 1) - B(0) + 4;
          return <div key={l} style={{ opacity: seg(f, s, s + 2), translate: `${(1 - seg(f, s, s + 12, Easing.bezier(0.22, 0.8, 0.36, 1))) * 90}px 0`, color: i === 3 ? "#fff" : C.dark, whiteSpace: "nowrap" }}>{l}</div>;
        })}
      </div>
    </AbsoluteFill>
  );
};

// Año: el 6 gira a 7
const Year: React.FC = () => {
  const f = useCurrentFrame();
  const t = B(1) - B(0);
  const u = seg(f, t - 6, t + 8);
  const p = 0.7 * Easing.bezier(0.22, 1, 0.36, 1)(u) + 0.3 * Easing.out(Easing.back(1.7))(u);
  const H = 400;
  const size = 400;
  const digit: React.CSSProperties = { fontFamily: HEAD, fontWeight: 700, fontSize: size, lineHeight: `${H}px`, height: H, letterSpacing: "-0.05em", fontVariantNumeric: "tabular-nums" };
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", color: C.ink, scale: String(1.12 - 0.12 * seg(f, 0, 10, outExpo)) }}>
        <div style={digit}>202</div>
        <div style={{ height: H, overflow: "hidden", width: 250 }}>
          <div style={{ translate: `0 ${-p * H}px` }}>
            <div style={{ ...digit, filter: `blur(${Math.min(8, p * 10)}px)` }}>6</div>
            <div style={{ ...digit, color: C.teal, filter: `blur(${Math.max(0, (1 - p) * 10)}px)` }}>7</div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 860, textAlign: "center", fontFamily: HEAD, fontWeight: 700, fontSize: 108, lineHeight: 1.04, letterSpacing: "-0.045em", color: C.ink, opacity: seg(f, t + 2, t + 7), translate: `0 ${(1 - seg(f, t + 2, t + 14, outExpo)) * 60}px` }}>
        Gracias por<br />este año.
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 1130, textAlign: "center", fontFamily: BODY, fontWeight: 500, fontSize: 54, color: "#3f4f4d", opacity: seg(f, t + 10, t + 16) }}>De parte del equipo Dyntec</div>
    </AbsoluteFill>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const z = 1 + 0.04 * seg(f, 8, 60);
  const bounce = Math.abs(Math.sin((f / (P * FPS)) * Math.PI)) * 18;
  return (
    <AbsoluteFill style={{ background: C.dark, overflow: "hidden" }}>
      <Tape y={250} rot={-5} bg={C.mint} fg={C.dark} f={f + 40} />
      <div style={{ position: "absolute", left: 80, right: 80, top: 500, fontFamily: HEAD, fontWeight: 700, fontSize: 182, lineHeight: 1, letterSpacing: "-0.055em", color: "#fff", scale: String(z * (1.12 - 0.12 * seg(f, 0, 8, outExpo))), transformOrigin: "0% 50%" }}>
        ¿Y tú, qué<br />dejas en<br /><span style={{ color: C.mint }}>2026?</span>
      </div>
      <div style={{ position: "absolute", left: 80, top: 1180, background: C.teal, color: "#fff", borderRadius: 34, padding: "34px 46px", fontFamily: HEAD, fontWeight: 700, fontSize: 68, letterSpacing: "-0.03em", opacity: seg(f, 8, 12), translate: `0 ${(1 - seg(f, 8, 18, outExpo)) * 80 - bounce}px` }}>Cuéntanos abajo ↓</div>
    </AbsoluteFill>
  );
};

const Logo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.teal, alignItems: "center", justifyContent: "center" }}>
      <Img src={staticFile("img/imago_blanco.png")} style={{ width: 560, scale: String(1.9 - 0.9 * seg(f, 0, 12, outExpo) + 0.02 * seg(f, 12, 45)) }} />
      <div style={{ marginTop: 60, fontFamily: HEAD, fontWeight: 700, fontSize: 66, letterSpacing: "-0.03em", color: "#fff", opacity: seg(f, 8, 14) }}>Feliz 2027</div>
    </AbsoluteFill>
  );
};

const A = 4;
const E = A + ITEMS.length * IT; // 19
export const ReelCierre: React.FC = () => {
  const cut = (from: number, to: number, el: React.ReactNode, key: string) => (
    <Sequence key={key} from={b0(from)} durationInFrames={B(to) - b0(from)}>{el}</Sequence>
  );
  return (
    <AbsoluteFill style={{ background: C.dark }}>
      <Sequence durationInFrames={B(A) + 10}><Hook /></Sequence>
      {ITEMS.map((it, i) => (
        <Sequence key={it.big} from={B(A + i * IT)} durationInFrames={B(A + (i + 1) * IT) - B(A + i * IT) + (i < ITEMS.length - 1 ? 8 : 0)}>
          <ItemCard it={it} i={i} />
        </Sequence>
      ))}
      <Sequence from={B(A)} durationInFrames={B(E) - B(A)}><Progress /></Sequence>
      {cut(E, 22, <Turn />, "turn")}
      {cut(22, 27, <Tiempo />, "tiempo")}
      {cut(27, 31, <Year />, "year")}
      {cut(31, 34, <Ask />, "ask")}
      {cut(34, 36, <Logo />, "logo")}
      <Audio
        src={staticFile("audio/pista_electrofunk_124bpm.mp3")}
        trimBefore={Math.round(P * OFFSET_BEATS * FPS)}
        volume={(fr) => interpolate(fr, [0, 2, B(E) - 2, B(E), B(22) - 3, B(22), CIERRE_DURATION - 20, CIERRE_DURATION], [0.7, 0.9, 0.9, 0.18, 0.18, 0.95, 0.95, 0], clamp)}
      />
      <Sfx at={0} src="bass-hit-short" vol={0.6} />
      {ITEMS.map((_, i) => (
        <React.Fragment key={i}>
          <Sfx at={B(A + i * IT)} src="whoosh-fast" vol={0.28} />
          <Sfx at={B(A + i * IT + 1) + 5} src="lock-quick" vol={0.6} />
        </React.Fragment>
      ))}
      <Sfx at={B(22)} src="bass-hit-short" vol={0.6} />
      <Sfx at={B(28)} src="ui-select-click" vol={0.6} />
      <Sfx at={B(31)} src="transition-snap" vol={0.35} />
      <Sfx at={B(34)} src="sparkle-touch" vol={0.35} />
    </AbsoluteFill>
  );
};
