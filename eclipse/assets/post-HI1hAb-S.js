const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./testcard-C6tZXxPp.js","./common-BHgVIMle.js","./index-B6PT8RPW.js","./index-CQ5iOgVC.css"])))=>i.map(i=>d[i]);
import{A as e,D as t,G as n,H as r,J as i,L as a,Q as o,Y as s,et as c,i as l,it as u,j as d,n as f,nt as p,rt as m,t as h,tt as g,u as _,z as v}from"./index-B6PT8RPW.js";import{t as y}from"./shared-3vba8Vnf.js";import{n as b,t as x}from"./common-BHgVIMle.js";var S=b+x,C=`
vec3 ecExcess(vec3 c, float thr, float kneeRatio) {
  float knee = max(thr * kneeRatio, 1e-3);
  float br = max(c.r, max(c.g, c.b));
  float rq = clamp(br - thr + knee, 0.0, 2.0 * knee);
  rq = rq * rq / (4.0 * knee);
  return c * (max(rq, br - thr) / max(br, 1e-4));
}
`,w=`
uniform sampler2D tTheme;
uniform float uThemeMode;   // 0: constant, 1: sample tTheme
uniform float uThemeConst;
vec2 ecThemeFront(vec2 uv) {
  if (uThemeMode < 0.5) return vec2(uThemeConst, 0.0);
  return texture2D(tTheme, uv).rg;
}
`,T=`
${S}
varying vec2 vUv;
void main() {
  float th, fr;
  themeField(vUv, th, fr);
  gl_FragColor = vec4(th, fr, 0.0, 1.0);
}
`,E=`
${C}
${w}
uniform sampler2D tSrc;
uniform vec2 uTexel;        // 1 / source size
uniform vec2 uThreshold;    // x: dark, y: light
uniform float uKneeRatio;
uniform float uClampMax;
uniform float uKarisRef;
varying vec2 vUv;

float gThr;
vec3 tapT(vec2 uv) {
  vec3 c = texture2D(tSrc, uv).rgb;
  c = min(max(c, vec3(0.0)), vec3(uClampMax)); // also scrubs NaN/Inf so they can never spread through the chain
  return ecExcess(c, gThr, uKneeRatio);
}
float kw(vec3 c) { return 1.0 / (1.0 + dot(c, vec3(0.2126, 0.7152, 0.0722)) / uKarisRef); }

void main() {
  gThr = mix(uThreshold.x, uThreshold.y, ecThemeFront(vUv).x);
  vec2 t = uTexel;
#ifndef PRE13
  // 4 bilinear taps = 4x4 box, each weighted by the softened Karis average.
  vec3 q0 = tapT(vUv + t * vec2(-1.0, 1.0));
  vec3 q1 = tapT(vUv + t * vec2(1.0, 1.0));
  vec3 q2 = tapT(vUv + t * vec2(-1.0, -1.0));
  vec3 q3 = tapT(vUv + t * vec2(1.0, -1.0));
  float k0 = kw(q0), k1 = kw(q1), k2 = kw(q2), k3 = kw(q3);
  gl_FragColor = vec4((q0 * k0 + q1 * k1 + q2 * k2 + q3 * k3) / (k0 + k1 + k2 + k3), 1.0);
#else
  vec3 a = tapT(vUv + t * vec2(-2.0, 2.0));
  vec3 b = tapT(vUv + t * vec2(0.0, 2.0));
  vec3 c = tapT(vUv + t * vec2(2.0, 2.0));
  vec3 d = tapT(vUv + t * vec2(-2.0, 0.0));
  vec3 e = tapT(vUv);
  vec3 f = tapT(vUv + t * vec2(2.0, 0.0));
  vec3 g = tapT(vUv + t * vec2(-2.0, -2.0));
  vec3 h = tapT(vUv + t * vec2(0.0, -2.0));
  vec3 i = tapT(vUv + t * vec2(2.0, -2.0));
  vec3 j = tapT(vUv + t * vec2(-1.0, 1.0));
  vec3 k = tapT(vUv + t * vec2(1.0, 1.0));
  vec3 l = tapT(vUv + t * vec2(-1.0, -1.0));
  vec3 m = tapT(vUv + t * vec2(1.0, -1.0));
  vec3 g0 = (a + b + d + e) * 0.25;
  vec3 g1 = (b + c + e + f) * 0.25;
  vec3 g2 = (d + e + g + h) * 0.25;
  vec3 g3 = (e + f + h + i) * 0.25;
  vec3 g4 = (j + k + l + m) * 0.25;
  float w0 = 0.125 * kw(g0);
  float w1 = 0.125 * kw(g1);
  float w2 = 0.125 * kw(g2);
  float w3 = 0.125 * kw(g3);
  float w4 = 0.5 * kw(g4);
  vec3 o = (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4);
  gl_FragColor = vec4(o, 1.0);
#endif
}
`,D=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec2 t = uTexel;
  vec3 a = texture2D(tSrc, vUv + t * vec2(-2.0, 2.0)).rgb;
  vec3 b = texture2D(tSrc, vUv + t * vec2(0.0, 2.0)).rgb;
  vec3 c = texture2D(tSrc, vUv + t * vec2(2.0, 2.0)).rgb;
  vec3 d = texture2D(tSrc, vUv + t * vec2(-2.0, 0.0)).rgb;
  vec3 e = texture2D(tSrc, vUv).rgb;
  vec3 f = texture2D(tSrc, vUv + t * vec2(2.0, 0.0)).rgb;
  vec3 g = texture2D(tSrc, vUv + t * vec2(-2.0, -2.0)).rgb;
  vec3 h = texture2D(tSrc, vUv + t * vec2(0.0, -2.0)).rgb;
  vec3 i = texture2D(tSrc, vUv + t * vec2(2.0, -2.0)).rgb;
  vec3 j = texture2D(tSrc, vUv + t * vec2(-1.0, 1.0)).rgb;
  vec3 k = texture2D(tSrc, vUv + t * vec2(1.0, 1.0)).rgb;
  vec3 l = texture2D(tSrc, vUv + t * vec2(-1.0, -1.0)).rgb;
  vec3 m = texture2D(tSrc, vUv + t * vec2(1.0, -1.0)).rgb;
  vec3 o = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  gl_FragColor = vec4(o, 1.0);
}
`,O=`
uniform sampler2D tLow;
uniform sampler2D tHigh;
uniform vec2 uTexel;     // 1 / low size
uniform float uRadius;
uniform float uScatter;
varying vec2 vUv;
void main() {
#ifndef UP9
  // 4 bilinear taps at ±½ texel ≈ the 3x3 tent (1-2-1), less than half the fetches.
  vec2 h = uTexel * (0.5 * uRadius);
  vec3 s = (texture2D(tLow, vUv + vec2(-h.x, -h.y)).rgb + texture2D(tLow, vUv + vec2(h.x, -h.y)).rgb
          + texture2D(tLow, vUv + vec2(-h.x, h.y)).rgb + texture2D(tLow, vUv + vec2(h.x, h.y)).rgb) * 0.25;
#else
  vec2 d = uTexel * uRadius;
  vec3 s = texture2D(tLow, vUv).rgb * 4.0;
  s += (texture2D(tLow, vUv + vec2(-d.x, 0.0)).rgb + texture2D(tLow, vUv + vec2(d.x, 0.0)).rgb
      + texture2D(tLow, vUv + vec2(0.0, -d.y)).rgb + texture2D(tLow, vUv + vec2(0.0, d.y)).rgb) * 2.0;
  s += texture2D(tLow, vUv + vec2(-d.x, -d.y)).rgb + texture2D(tLow, vUv + vec2(d.x, -d.y)).rgb
     + texture2D(tLow, vUv + vec2(-d.x, d.y)).rgb + texture2D(tLow, vUv + vec2(d.x, d.y)).rgb;
  s *= 1.0 / 16.0;
#endif
  vec3 hi = texture2D(tHigh, vUv).rgb;
  gl_FragColor = vec4(mix(hi, s, uScatter), 1.0);
}
`,k=`
${S}
uniform sampler2D tSrc;
uniform vec2 uTexel;       // 1 / source (full-res) size
uniform float uThresh;     // linear HDR (max channel)
uniform float uComp;       // soft compression knee: the streak's look no longer depends on how blinding the bead is
uniform float uMaskR;      // px (main buffer) around the knob centre
varying vec2 vUv;
vec3 hot(vec2 uv) {
  vec3 c = min(max(texture2D(tSrc, uv).rgb, vec3(0.0)), vec3(256.0));
  float br = max(c.r, max(c.g, c.b));
  float ex = max(br - uThresh, 0.0);
  return c * (ex / max(br, 1e-4)) / (1.0 + ex / uComp);
}
void main() {
  vec3 s = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float x = (float(i) * 2.0 - 7.0) * uTexel.x;
    s += hot(vUv + vec2(x, -uTexel.y)) + hot(vUv + vec2(x, uTexel.y));
  }
  s *= 1.0 / 16.0;
  float dpx = length((vUv - uKnobUV) * uResolution);
  s *= 1.0 - smoothstep(uMaskR * 0.8, uMaskR, dpx);
  gl_FragColor = vec4(s, 1.0);
}
`,A=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uStep;    // texels between taps
uniform float uL1;      // core e-folding length (texels)
uniform float uL2;      // tail e-folding length (texels)
varying vec2 vUv;
#define STREAK_TAPS 24
void main() {
  vec3 acc = texture2D(tSrc, vUv).rgb * 1.16;
  float wsum = 1.16;
  // Each tap is a pair of bilinear fetches ±uStep/4 apart: at high resolutions the step exceeds one texel and a
  // one-texel bead would otherwise fall between taps (a dashed streak).
  float h = 0.25 * uStep * uTexel.x;
  for (int i = 1; i <= STREAK_TAPS; i++) {
    float x = float(i) * uStep;
    float w = exp(-x / uL1) + 0.16 * exp(-x / uL2);
    vec2 o = vec2(x * uTexel.x, 0.0);
    vec2 d = vec2(h, 0.0);
    acc += (texture2D(tSrc, vUv + o - d).rgb + texture2D(tSrc, vUv + o + d).rgb
          + texture2D(tSrc, vUv - o - d).rgb + texture2D(tSrc, vUv - o + d).rgb) * (0.5 * w);
    wsum += 2.0 * w;
  }
  gl_FragColor = vec4(acc / wsum, 1.0);
}
`,j=`
${S}
uniform sampler2D tSrc;
uniform float uDensity;
uniform float uDecay;
uniform float uMaskR;   // source radius (px)
uniform float uInner;   // output fade-in start (px from the knob centre)
uniform float uOuter;   // output fade-in end (px)
uniform float uThresh;  // extra threshold on the bloom excess
uniform float uComp;    // sample compression knee
uniform float uSeed;
uniform vec2 uBurstUV;  // the bead (screen uv)
varying vec2 vUv;
#define RAY_TAPS 40
void main() {
  vec2 toL = uBurstUV - vUv;
  vec2 stepv = toL * (uDensity / float(RAY_TAPS));
  vec2 p = vUv + stepv * hash12(gl_FragCoord.xy + uSeed);
  float decay = 1.0;
  vec3 acc = vec3(0.0);
  for (int i = 0; i < RAY_TAPS; i++) {
    vec3 s = texture2D(tSrc, p).rgb;
    float br = max(s.r, max(s.g, s.b));
    s *= max(br - uThresh, 0.0) / max(br, 1e-4);
    s *= 1.0 / (1.0 + max(br - uThresh, 0.0) / uComp);
    float dpx = length((p - uBurstUV) * uResolution);
    acc += s * ((1.0 - smoothstep(uMaskR * 0.6, uMaskR, dpx)) * decay);
    decay *= uDecay;
    p += stepv;
  }
  vec2 dc = (vUv - uBurstUV) * uResolution;
  float dl = length(dc);
  vec2 cs = dc / max(dl, 1e-3);
  float shafts = 0.6 * vnoise(cs * 5.5 + 17.0) + 0.4 * vnoise(cs * 13.0 + 5.0);
  shafts = 0.55 + 0.9 * shafts * shafts;
  float ramp = smoothstep(uInner, uOuter, dl);
  gl_FragColor = vec4(acc * (shafts * ramp / float(RAY_TAPS)), 1.0);
}
`,M=`
${S}
${C}
${w}
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform sampler2D tStreak;
uniform sampler2D tRays;
uniform float uBloomOn;
uniform vec2 uBloomStrength;  // dark, light
uniform vec2 uThreshold;      // dark, light
uniform float uKneeRatio;
uniform float uConserve;
uniform float uBurstOn;
uniform vec3 uStreakColor;    // tint × gain × envelope
uniform vec3 uRaysColor;
uniform float uRaysReach;     // px from the bead: beyond this the rays buffer is ~0
uniform vec2 uBurstUV;        // the bead (screen uv)
uniform float uRaysOn;
uniform vec3 uGlareColor;     // bead glare: tint × gain × envelope
uniform vec3 uGlareShape;     // x core radius (px), y halo radius (px), z shaft contrast
uniform float uCAPx;          // lateral CA at the corners (px)
uniform vec2 uVignette;       // dark, light (mixed by the global theme)
uniform vec2 uExposure;       // dark, light (mixed by the global theme)
uniform float uToneMapper;    // 0 AgX, 1 Khronos PBR Neutral
uniform float uLightNeutral;  // day: blend toward Khronos Neutral in the highlights (global theme; clean pearl, AgX keeps the night's champagne)
uniform vec4 uGradeDark;      // x contrast power, y highlight lift, z highlight tint amount, w saturation
uniform vec4 uGradeLight;
uniform vec3 uHiTintDark;
uniform vec3 uHiTintLight;
uniform float uBlackDark;     // encoded black point (rich blacks) — dark theme
uniform float uGrain;         // amplitude (fraction of full scale)
uniform float uGrainSeed;
uniform float uDitherOffset;
uniform float uDither;
uniform float uDebugView;     // 0 off, 1 HDR false colour, 2 bloom only, 3 burst only
varying vec2 vUv;

vec3 ecFalseColour(float l) {
  // < 0.25 deep blue · < 1 grey ramp · 1–2 cyan · 2–4 green · 4–8 yellow · 8–16 orange · 16–32 red · > 32 magenta
  if (l < 0.25) return vec3(0.0, 0.0, 0.2 + l * 2.0);
  if (l < 1.0) return vec3(l * 0.8);
  if (l < 2.0) return vec3(0.0, 0.8, 0.9);
  if (l < 4.0) return vec3(0.1, 0.85, 0.2);
  if (l < 8.0) return vec3(0.95, 0.9, 0.1);
  if (l < 16.0) return vec3(1.0, 0.55, 0.0);
  if (l < 32.0) return vec3(1.0, 0.1, 0.05);
  return vec3(1.0, 0.0, 1.0);
}

const mat3 EC_SRGB_TO_REC2020 = mat3(
  vec3(0.6274, 0.0691, 0.0164),
  vec3(0.3293, 0.9195, 0.0880),
  vec3(0.0433, 0.0113, 0.8956)
);
const mat3 EC_REC2020_TO_SRGB = mat3(
  vec3(1.6605, -0.1246, -0.0182),
  vec3(-0.5876, 1.1329, -0.1006),
  vec3(-0.0728, -0.0083, 1.1187)
);
vec3 ecAgxContrast(vec3 x) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}
// Identical to three's AgXToneMapping (Filament / Blender AgX base), minus the exposure uniform.
vec3 ecAgX(vec3 color) {
  const mat3 inset = mat3(
    vec3(0.856627153315983, 0.137318972929847, 0.11189821299995),
    vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903),
    vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859)
  );
  const mat3 outset = mat3(
    vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826),
    vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294),
    vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405)
  );
  const float minEv = -12.47393;
  const float maxEv = 4.026069;
  color = EC_SRGB_TO_REC2020 * color;
  color = inset * color;
  color = max(color, 1e-10);
  color = log2(color);
  color = (color - minEv) / (maxEv - minEv);
  color = clamp(color, 0.0, 1.0);
  color = ecAgxContrast(color);
  color = outset * color;
  color = pow(max(vec3(0.0), color), vec3(2.2));
  color = EC_REC2020_TO_SRGB * color;
  return clamp(color, 0.0, 1.0);
}
// Khronos PBR Neutral (same as three's NeutralToneMapping).
vec3 ecNeutral(vec3 color) {
  const float startCompression = 0.8 - 0.04;
  const float desaturation = 0.15;
  float x = min(color.r, min(color.g, color.b));
  float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
  color -= offset;
  float peak = max(color.r, max(color.g, color.b));
  if (peak < startCompression) return color;
  float d = 1.0 - startCompression;
  float newPeak = 1.0 - d * d / (peak + d - startCompression);
  color *= newPeak / peak;
  float g = 1.0 - 1.0 / (desaturation * (peak - newPeak) + 1.0);
  return mix(color, vec3(newPeak), g);
}
vec3 ecSrgbEncode(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(pow(c, vec3(0.41666)) * 1.055 - vec3(0.055), c * 12.92, vec3(lessThanEqual(c, vec3(0.0031308))));
}

void main() {
  vec2 uv = vUv;
  // Local light front: only the bloom threshold/strength follow it (pale satin never hazes where it is day).
  // Everything that shapes the tone (curve, exposure, grade, vignette) uses the global theme: one curve per frame,
  // so nothing can seam along the front.
  vec2 tf = ecThemeFront(uv);
  float th = tf.x;
  float thG = saturate(uTheme);

  // Radial coordinate: 0 at the centre … 1 in the corners (aspect-correct).
  vec2 asp = vec2(uAspect, 1.0);
  vec2 dc = (uv - 0.5) * asp;
  float r = length(dc) / length(0.5 * asp);

  // Scene, with a whisper of lateral chromatic aberration toward the corners (≤ ~1 px).
  vec3 col;
  float ca = uCAPx * r * r;
  if (ca > 0.3) {
    vec2 off = normalize((uv - 0.5) * uResolution + 1e-4) * (ca / uResolution);
    col = vec3(texture2D(tScene, uv - off).r, texture2D(tScene, uv).g, texture2D(tScene, uv + off).b);
  } else {
    col = texture2D(tScene, uv).rgb;
  }
  col = max(col, vec3(0.0));
  if (uDebugView > 0.5 && uDebugView < 1.5) {
    vec3 raw = texture2D(tScene, uv).rgb;
    gl_FragColor = vec4(ecFalseColour(max(raw.r, max(raw.g, raw.b))), 1.0);
    return;
  }
  if (uDebugView > 1.5) col = vec3(0.0);

  // Energy-conserving bloom: the scattered fraction of the excess leaves the core and lands in the halo.
  if (uBloomOn > 0.5) {
    vec3 b = texture2D(tBloom, uv).rgb;
    float thr = mix(uThreshold.x, uThreshold.y, th);
    float k = mix(uBloomStrength.x, uBloomStrength.y, th);
    col += uDebugView > 2.5 ? vec3(0.0) : k * (b - (uDebugView > 1.5 ? 0.0 : uConserve) * ecExcess(col, thr, uKneeRatio));
  }

  // Diamond-ring burst (only rendered while the flare is alive): the streak, the bead's glare, optional rays.
  if (uBurstOn > 0.5) {
    col += texture2D(tStreak, uv).rgb * uStreakColor;
    // Bead glare: the lens' point-spread around the brilliant point — a tight core glow and a short soft halo
    // with fine angular shafts (sampled on the unit direction: seamless), centred exactly on the bead.
    if (uGlareColor.r > 1e-4) {
      vec2 gp = (uv - uBurstUV) * uResolution;
      float gd = length(gp);
      vec2 gc = gp / max(gd, 1e-3);
      float sh = 0.62 * vnoise(gc * 7.0 + 31.0) + 0.38 * vnoise(gc * 17.0 + 3.0);
      sh = mix(1.0, 0.25 + 1.5 * sh * sh, uGlareShape.z);
      float hr = gd / uGlareShape.y;
      float glare = 0.9 * exp(-gd / uGlareShape.x) + 0.32 * sh / (1.0 + hr * hr * hr);
      col += uGlareColor * glare;
    }
    if (uRaysOn > 0.5 && length((uv - uBurstUV) * uResolution) < uRaysReach) {
      vec2 rt = 1.5 / (uResolution * 0.25);
      vec3 rays = texture2D(tRays, uv).rgb * 0.4
        + (texture2D(tRays, uv + vec2(rt.x, 0.0)).rgb + texture2D(tRays, uv - vec2(rt.x, 0.0)).rgb
         + texture2D(tRays, uv + vec2(0.0, rt.y)).rgb + texture2D(tRays, uv - vec2(0.0, rt.y)).rgb) * 0.15;
      col += rays * uRaysColor;
    }
  }

  // Vignette: deeper at night, barely there by day.
  float vg = smoothstep(0.18, 1.2, r);
  col *= 1.0 - mix(uVignette.x, uVignette.y, thG) * vg * vg;

  col *= mix(uExposure.x, uExposure.y, thG);

  // One tone curve for the whole frame. AgX everywhere at night (rich toe, champagne highlights that never turn
  // mustard); by day Khronos Neutral is blended into the highlights (pearl/ivory instead of AgX grey). The blend is
  // global (theme channel) and weighted by luminance, so the shadows keep the same AgX toe in both themes: the
  // remaining night is not re-graded while the day spreads, and the curve stays monotonic.
  float nk = uToneMapper > 0.5 ? 1.0 : saturate(uLightNeutral * thG) * smoothstep(0.05, 0.42, luma(col));
  vec3 tm;
  if (nk <= 0.0) tm = ecAgX(col);
  else if (nk >= 1.0) tm = ecNeutral(col);
  else tm = mix(ecAgX(col), ecNeutral(col), nk);
  vec3 s = ecSrgbEncode(tm);

  // Grade (display-encoded space), mixed by the global theme.
  vec4 G = mix(uGradeDark, uGradeLight, thG);
  s = pow(max(s, vec3(0.0)), vec3(G.x));
  float bp = uBlackDark * (1.0 - thG);
  s = max(s - bp, 0.0) / (1.0 - bp);
  s += G.y * s * (1.0 - s);
  float L = luma(s);
  vec3 hiTint = mix(uHiTintDark, uHiTintLight, thG);
  s *= mix(vec3(1.0), hiTint, G.z * smoothstep(0.2, 0.95, L));
  L = luma(s);
  s = clamp(mix(vec3(L), s, G.w), 0.0, 1.0);

  // Film grain: fine, luminance-weighted, re-seeded at 24 Hz (no crawling patterns).
  vec2 px = gl_FragCoord.xy;
  float n = hash13(vec3(px, uGrainSeed)) + hash13(vec3(px + 71.3, uGrainSeed + 19.7)) - 1.0;
  float gw = mix(0.15, 1.0, smoothstep(0.0, 0.3, L)) * (1.0 - 0.55 * smoothstep(0.7, 1.0, L));
  s += n * uGrain * gw;

  // Triangular dither before 8-bit quantisation (IGN pair → no banding in the dark gradients).
  float d = ign(px + uDitherOffset) + ign(px.yx + vec2(23.0, 61.0) + uDitherOffset) - 1.0;
  s += d * (uDither / 255.0);

  gl_FragColor = vec4(s, 1.0);
}
`,N={bloom:!0,bloomDark:.42,bloomLight:.15,bloomFlare:0,thresholdDark:1.5,thresholdLight:3.6,kneeRatio:.5,scatter:.62,radius:1,conserve:1,karisRef:4,clampMax:32,streak:2.6,streakThreshold:9,streakLength:.042,streakComp:6,glare:.85,glareCorePx:4.5,glareHaloPx:17,glareShafts:.38,glarePow:3,rays:0,raysPow:2.5,raysInnerPx:6,raysGlow:0,raysDensity:.72,raysDecay:.95,raysComp:1.2,raysThreshold:1.5,streakMask:.45,raysMask:.16,ca:.6,caFlare:.3,vignetteDark:.45,vignetteLight:.1,exposureDark:1,exposureLight:1,toneMapper:0,lightNeutral:1,contrastDark:1.1,contrastLight:1.04,liftDark:0,liftLight:.12,tintDark:.5,tintLight:.3,warmthDark:.7,warmthLight:.25,roseDark:1,roseLight:.15,satDark:.95,satLight:.94,blackDark:.008,grain:.012,dither:1,debugView:0,levels:5,prefilterTaps:13,upsampleTaps:4,compact:!0};function P(t,n,r,o=!1){let l=new u(Math.max(1,t),Math.max(1,n),{type:o?c:a,format:o?s:i,minFilter:v,magFilter:v,wrapS:e,wrapT:e,generateMipmaps:!1,depthBuffer:!1,stencilBuffer:!1});return l.texture.name=`eclipse.post.${r}`,l}function F(e,t,n,r){return new o({name:`eclipse.post.${e}`,uniforms:n,defines:r??{},vertexShader:h,fragmentShader:t,depthTest:!1,depthWrite:!1,blending:0,toneMapped:!1})}var I=(e,t,n)=>n.set(1,1-.035*e-.04*t,1-.11*e-.01*t),L=class extends t{ctx;s;quad;cam=new n(-1,1,1,-1,0,1);width=1;height=1;compact;levels=0;bloomAllowed=!0;mips=[];ups=[];rtTheme=null;rtStreakA=null;rtStreakB=null;rtRays=null;mTheme;mPre;mDown;mUp;mStreakDown;mStreakBlur;mRays;mFinal;uThemeTex={value:null};uThemeMode={value:0};uThemeConst={value:0};uThreshold={value:new g(1,2.6)};uKneeRatio={value:.5};knobUV=new g(.5,.5);burstUV=new g(.5,.5);streakMaskPx=0;raysReachPx=0;rectA=new m;rectB=new m;rectR=new m;themeActive=!1;bloomActive=!1;burstActive=!1;streakEnv=0;raysEnv=0;glareEnv=0;streakTint=new d().copy(_.corona).lerp(new d(1,1,1),.5);raysTint=new d().copy(_.corona).lerp(new d(1,1,1),.55);constructor(e,t){super(),this.ctx=e,this.s=t,this.compact=t.compact&&e.renderer.extensions.has(`EXT_color_buffer_float`),this.quad=new r(f()),this.quad.frustumCulled=!1;let n=e.uniforms,i={tTheme:this.uThemeTex,uThemeMode:this.uThemeMode,uThemeConst:this.uThemeConst};this.mTheme=F(`theme`,T,{...n}),this.mPre=F(`prefilter`,E,{...i,tSrc:{value:null},uTexel:{value:new g},uThreshold:this.uThreshold,uKneeRatio:this.uKneeRatio,uClampMax:{value:t.clampMax},uKarisRef:{value:t.karisRef}}),this.mDown=F(`down`,D,{tSrc:{value:null},uTexel:{value:new g}}),this.mUp=F(`up`,O,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new g},uRadius:{value:1},uScatter:{value:.6}},t.upsampleTaps>=9?{UP9:``}:void 0),this.mStreakDown=F(`streakDown`,k,{...n,tSrc:{value:null},uTexel:{value:new g},uThresh:{value:1},uComp:{value:6},uMaskR:{value:100}}),this.mStreakBlur=F(`streakBlur`,A,{tSrc:{value:null},uTexel:{value:new g},uStep:{value:1},uL1:{value:2},uL2:{value:8}}),this.mRays=F(`rays`,j,{...n,tSrc:{value:null},uDensity:{value:.8},uDecay:{value:.96},uMaskR:{value:100},uComp:{value:2},uSeed:{value:0},uInner:{value:0},uOuter:{value:1},uThresh:{value:.5},uBurstUV:{value:this.burstUV}}),this.mFinal=F(`final`,M,{...n,...i,tScene:{value:null},tBloom:{value:null},tStreak:{value:null},tRays:{value:null},uBloomOn:{value:0},uBloomStrength:{value:new g},uThreshold:this.uThreshold,uKneeRatio:this.uKneeRatio,uConserve:{value:1},uBurstOn:{value:0},uRaysOn:{value:0},uStreakColor:{value:new p},uRaysColor:{value:new p},uRaysReach:{value:1e6},uBurstUV:{value:this.burstUV},uGlareColor:{value:new p},uGlareShape:{value:new p(5,26,.5)},uCAPx:{value:0},uVignette:{value:new g},uExposure:{value:new g(1,1)},uToneMapper:{value:0},uLightNeutral:{value:1},uGradeDark:{value:new m(1,0,0,1)},uGradeLight:{value:new m(1,0,0,1)},uHiTintDark:{value:new p(1,1,1)},uHiTintLight:{value:new p(1,1,1)},uBlackDark:{value:0},uGrain:{value:0},uGrainSeed:{value:0},uDitherOffset:{value:0},uDither:{value:1},uDebugView:{value:0}}),this.configure(e.quality)}configure(e){let t=e.tier===`high`?this.s.levels:Math.max(3,this.s.levels-1);this.bloomAllowed=e.bloom;let n=this.s.prefilterTaps>=13&&e.tier===`high`;n!==`PRE13`in this.mPre.defines&&(this.mPre.defines=n?{PRE13:``}:{},this.mPre.needsUpdate=!0),t!==this.levels&&(this.levels=t,this.allocate())}setSize(e,t){let n=Math.max(1,Math.round(e)),r=Math.max(1,Math.round(t));n===this.width&&r===this.height&&this.mips.length>0||(this.width=n,this.height=r,this.allocate())}disposeTargets(){for(let e of this.mips)e.dispose();for(let e of this.ups)e.dispose();this.mips=[],this.ups=[],this.rtTheme?.dispose(),this.rtStreakA?.dispose(),this.rtStreakB?.dispose(),this.rtRays?.dispose(),this.rtTheme=this.rtStreakA=this.rtStreakB=this.rtRays=null}allocate(){this.disposeTargets();let e=this.width,t=this.height,n=this.levels;for(;n>2&&(Math.floor(e/2**n)<2||Math.floor(t/2**n)<2);)n--;for(let r=0;r<n;r++){let i=Math.max(1,Math.floor(e/2**(r+1))),a=Math.max(1,Math.floor(t/2**(r+1)));this.mips.push(P(i,a,`mip${r}`,this.compact)),r<n-1&&this.ups.push(P(i,a,`up${r}`,this.compact))}this.rtTheme=P(Math.ceil(e/8),Math.ceil(t/8),`theme`),this.rtStreakA=P(Math.max(2,Math.floor(e/16)),Math.max(2,Math.floor(t/4)),`streakA`,this.compact),this.rtStreakB=P(Math.max(2,Math.floor(e/16)),Math.max(2,Math.floor(t/4)),`streakB`,this.compact),this.rtRays=P(Math.max(2,Math.floor(e/4)),Math.max(2,Math.floor(t/4)),`rays`,this.compact),this.uThemeTex.value=this.rtTheme.texture}update(e){let t=this.s,n=e.ch,r=e.layout;this.themeActive=n.wave>1e-4&&n.wave<.9999,this.uThemeMode.value=+!!this.themeActive,this.uThemeConst.value=+(n.wave>=.5),this.uThreshold.value.set(t.thresholdDark,t.thresholdLight),this.uKneeRatio.value=t.kneeRatio,this.bloomActive=t.bloom&&this.bloomAllowed&&this.mips.length>=2,this.streakEnv=t.streak>0?n.flare:0,this.raysEnv=t.rays>0?Math.min(1,n.flare**+Math.max(.5,t.raysPow)+t.raysGlow*n.glow):0,this.glareEnv=t.glare>0?n.flare**+Math.max(.5,t.glarePow):0,this.burstActive=this.bloomActive&&Math.max(this.streakEnv,this.raysEnv,this.glareEnv)>.01;let i=.5*r.knobSize.y*r.pxPerUnit;this.knobUV.copy(r.knobUV);let a=y;a.frame>=0&&e.frame-a.frame<=1?this.burstUV.copy(a.beadUV):this.burstUV.copy(r.knobUV);let o=this.mPre.uniforms;o.uClampMax.value=t.clampMax,o.uKarisRef.value=Math.max(.05,t.karisRef),this.mUp.uniforms.uRadius.value=t.radius,this.mUp.uniforms.uScatter.value=t.scatter;let s=this.mFinal.uniforms;if(this.burstActive&&this.rtStreakB){let r=this.mStreakDown.uniforms;r.uThresh.value=t.streakThreshold,r.uComp.value=t.streakComp,this.streakMaskPx=Math.max(6,t.streakMask*i),r.uMaskR.value=this.streakMaskPx;let a=this.mStreakBlur.uniforms,o=this.rtStreakB.width,c=Math.max(2,t.streakLength*o);a.uL2.value=c/3.5,a.uL1.value=c/10,a.uStep.value=c*1.05/24;let l=this.mRays.uniforms,u=n.flare;l.uDensity.value=t.raysDensity*(.6+.4*u),l.uDecay.value=t.raysDecay,l.uMaskR.value=Math.max(6,t.raysMask*i),l.uComp.value=t.raysComp,l.uThresh.value=t.raysThreshold;let d=e.size.pixelHeight/1440;l.uInner.value=t.raysInnerPx*d,l.uOuter.value=t.raysInnerPx*d+.3*i;let f=Math.max(6,t.raysMask*i);this.raysReachPx=Math.max(2*f,f/Math.max(.05,1-l.uDensity.value)*1.15),s.uRaysReach.value=this.raysReachPx,l.uSeed.value=Math.floor(e.time*60)%61*7.13}s.uBloomOn.value=+!!this.bloomActive;let c=1+t.bloomFlare*n.flare*(e.state.reducedMotion?.5:1);s.uBloomStrength.value.set(t.bloomDark*c,t.bloomLight*c),s.uConserve.value=t.conserve,s.uBurstOn.value=+!!this.burstActive;let l=e.state.reducedMotion?.5:1,u=t.streak*this.streakEnv*l;s.uStreakColor.value.set(this.streakTint.r*u,this.streakTint.g*u,this.streakTint.b*u);let d=t.rays*this.raysEnv*l;s.uRaysColor.value.set(this.raysTint.r*d,this.raysTint.g*d,this.raysTint.b*d);let f=e.size.pixelHeight/1440,p=t.glare*this.glareEnv*l;s.uGlareColor.value.set(this.streakTint.r*p,this.streakTint.g*p,this.streakTint.b*p),s.uGlareShape.value.set(Math.max(.5,t.glareCorePx*f),Math.max(1,t.glareHaloPx*f),t.glareShafts);let m=(t.ca+t.caFlare*n.flare*(l-.5)*2)*f;s.uCAPx.value=this.ctx.quality.tier===`low`?0:e.size.dpr>=2?Math.min(m,.6):m,s.uVignette.value.set(t.vignetteDark,t.vignetteLight);let h=e.light.exposure*this.ctx.renderer.toneMappingExposure;s.uExposure.value.set(t.exposureDark*h,t.exposureLight*h),s.uToneMapper.value=+(t.toneMapper>=.5),s.uLightNeutral.value=t.lightNeutral,s.uGradeDark.value.set(t.contrastDark,t.liftDark,t.tintDark,t.satDark),s.uGradeLight.value.set(t.contrastLight,t.liftLight,t.tintLight,t.satLight),I(t.warmthDark,t.roseDark,s.uHiTintDark.value),I(t.warmthLight,t.roseLight,s.uHiTintLight.value),s.uBlackDark.value=t.blackDark,s.uGrain.value=t.grain,s.uGrainSeed.value=e.state.reducedMotion?1:Math.floor(e.time*24)%997+1,s.uDitherOffset.value=Math.floor(e.time*60)%32*5.588,s.uDither.value=t.dither,s.uDebugView.value=t.debugView}blit(e,t,n,r){t.uniformsNeedUpdate=!0,this.quad.material=t,n&&(n.scissorTest=!1),e.setRenderTarget(n),e.clear(!0,!1,!1),n&&r&&(n.scissor.copy(r),n.scissorTest=!0,e.setRenderTarget(n)),e.render(this.quad,this.cam),n&&(n.scissorTest=!1)}knobRect(e,t,n,r,i,a=this.knobUV){let o=e.width/this.width,s=e.height/this.height,c=a.x*e.width,l=a.y*e.height,u=r?0:Math.max(0,Math.floor(c-t*o)-2),d=r?e.width:Math.min(e.width,Math.ceil(c+t*o)+2),f=Math.max(0,Math.floor(l-n*s)-2),p=Math.min(e.height,Math.ceil(l+n*s)+2);return i.set(u,f,Math.max(1,d-u),Math.max(1,p-f))}render(e,t,n){let r=n.texture;this.themeActive&&this.rtTheme&&this.blit(e,this.mTheme,this.rtTheme);let i=null;if(this.bloomActive){let t=this.mips.length,a=this.mPre.uniforms;a.tSrc.value=r,a.uTexel.value.set(1/n.width,1/n.height),this.blit(e,this.mPre,this.mips[0]);let o=this.mDown.uniforms;for(let n=1;n<t;n++){let t=this.mips[n-1];o.tSrc.value=t.texture,o.uTexel.value.set(1/t.width,1/t.height),this.blit(e,this.mDown,this.mips[n])}let s=this.mUp.uniforms;for(let n=t-2;n>=0;n--){let r=n===t-2?this.mips[t-1]:this.ups[n+1];s.tLow.value=r.texture,s.tHigh.value=this.mips[n].texture,s.uTexel.value.set(1/r.width,1/r.height),this.blit(e,this.mUp,this.ups[n])}if(i=this.ups[0].texture,this.burstActive&&this.rtStreakA&&this.rtStreakB&&this.rtRays){let t=this.mStreakDown.uniforms;t.tSrc.value=r,t.uTexel.value.set(1/n.width,1/n.height),this.blit(e,this.mStreakDown,this.rtStreakA,this.knobRect(this.rtStreakA,this.streakMaskPx,this.streakMaskPx,!1,this.rectA));let i=this.mStreakBlur.uniforms;if(i.tSrc.value=this.rtStreakA.texture,i.uTexel.value.set(1/this.rtStreakA.width,1/this.rtStreakA.height),this.blit(e,this.mStreakBlur,this.rtStreakB,this.knobRect(this.rtStreakB,0,this.streakMaskPx,!0,this.rectB)),this.raysEnv>.01){let t=this.mRays.uniforms;t.tSrc.value=this.mips[1].texture,this.blit(e,this.mRays,this.rtRays,this.knobRect(this.rtRays,this.raysReachPx,this.raysReachPx,!1,this.rectR,this.burstUV))}}}let a=this.mFinal.uniforms;a.tScene.value=r,a.tBloom.value=i,a.tStreak.value=this.burstActive?this.rtStreakB?.texture??null:null,a.tRays.value=this.burstActive?this.rtRays?.texture??null:null,a.uRaysOn.value=this.burstActive&&this.raysEnv>.01?1:0,this.blit(e,this.mFinal,this.renderToScreen?null:t)}info(){return{size:[this.width,this.height],levels:this.mips.map(e=>`${e.width}x${e.height}`),bloom:this.bloomActive,theme:this.themeActive,burst:this.burstActive}}dispose(){this.disposeTargets();for(let e of[this.mTheme,this.mPre,this.mDown,this.mUp,this.mStreakDown,this.mStreakBlur,this.mRays,this.mFinal])e.dispose()}},R=[[`bloomDark`,0,2,.01],[`bloomLight`,0,2,.01],[`bloomFlare`,0,3,.01],[`thresholdDark`,.2,4,.01],[`thresholdLight`,.2,8,.01],[`kneeRatio`,.05,1,.01],[`scatter`,0,1,.01],[`radius`,.5,2,.01],[`conserve`,0,1,.01],[`karisRef`,.25,32,.25],[`streak`,0,8,.05],[`streakThreshold`,0,32,.1],[`streakLength`,.02,.5,.005],[`streakComp`,.25,64,.25],[`glare`,0,8,.05],[`glareCorePx`,.5,30,.5],[`glareHaloPx`,2,120,1],[`glareShafts`,0,1,.01],[`glarePow`,.5,6,.05],[`rays`,0,8,.05],[`raysPow`,.5,6,.05],[`raysInnerPx`,0,40,.5],[`raysGlow`,0,1,.01],[`raysDensity`,.1,1,.01],[`raysDecay`,.85,1,.001],[`raysComp`,.1,16,.05],[`raysThreshold`,0,8,.05],[`streakMask`,.1,2,.01],[`raysMask`,.1,2,.01],[`ca`,0,3,.05],[`caFlare`,0,3,.05],[`vignetteDark`,0,1,.01],[`vignetteLight`,0,1,.01],[`exposureDark`,.25,4,.01],[`exposureLight`,.25,4,.01],[`toneMapper`,0,1,1],[`lightNeutral`,0,1,.01],[`contrastDark`,.7,1.5,.01],[`contrastLight`,.7,1.5,.01],[`liftDark`,-.3,.3,.005],[`liftLight`,-.3,.3,.005],[`tintDark`,0,1,.01],[`tintLight`,0,1,.01],[`warmthDark`,-1,2,.01],[`warmthLight`,-1,2,.01],[`roseDark`,-1,2,.01],[`roseLight`,-1,2,.01],[`satDark`,0,2,.01],[`satLight`,0,2,.01],[`blackDark`,0,.05,.001],[`grain`,0,.05,.001],[`dither`,0,2,.05],[`debugView`,0,3,1]];function z(e,t){let n=e.get(`tm`);n===`neutral`?t.toneMapper=1:n===`agx`&&(t.toneMapper=0),e.get(`bloom`)===`0`&&(t.bloom=!1);let r=t;for(let[t,n]of e){if(!t.startsWith(`post.`))continue;let e=t.slice(5);e in r&&(typeof r[e]==`boolean`?r[e]=n===`1`||n===`true`:n!==``&&Number.isFinite(Number(n))&&(r[e]=Number(n)))}}var B=async e=>{let t={...N};z(e.params,t);let n=new L(e,t),r=e.composer;e.outputPass.enabled=!1,e.addPostPass(n);let i=e.events.on(`quality`,e=>n.configure(e));e.tweaks.add({folder:`post`,target:t,key:`bloom`,label:`bloom on`});for(let[n,r,i,a]of R)e.tweaks.add({folder:`post`,target:t,key:n,min:r,max:i,step:a});let a=null;e.params.has(`posttest`)&&(a=(await l(()=>import(`./testcard-C6tZXxPp.js`),__vite__mapDeps([0,1,2,3]),import.meta.url)).createTestcard(e));let o=()=>{let e=r.passes,t=-1;for(let n=e.length-1;n>=0;n--)if(e[n].enabled){t=n;break}e[t]!==n&&(r.removePass(n),r.addPass(n))};return(e.debug||e.capture)&&(window.__post={settings:t,info:()=>n.info()}),{name:`post`,phase:`visual`,update(t){e.outputPass.enabled&&(e.outputPass.enabled=!1),o(),a?.update(t),n.update(t)},dispose(){i(),r.removePass(n),e.outputPass.enabled=!0,n.dispose(),a?.dispose(),delete window.__post}}};export{B as default};