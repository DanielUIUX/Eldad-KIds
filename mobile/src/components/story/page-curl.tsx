// Fila de carte flexibilă: o „fotografie” a paginii, îndoită pe un cilindru de un efect grafic (Skia).
//
// Cum funcționează, privit de sus: pagina stă întinsă de la cotor (stânga) la margine (dreapta).
// O linie verticală, „axa îndoiturii” (xc), pornește de la marginea din dreapta și merge spre stânga.
// Tot ce e la dreapta axei se rulează pe un cilindru de rază R, peste pagină: întâi fața paginii
// urcă pe cilindru (se întunecă pe măsură ce se înclină), apoi, sus, se vede spatele filei
// (hârtie, cu textul abia ghicit prin ea), care se așază întors spre stânga.
// Pe pagina de dedesubt cade umbra îndoiturii. Raza crește la mijlocul mișcării, ca hârtia
// să pară moale, nu rigidă.
import { Canvas, Fill, ImageShader, Shader, Skia, type SkImage } from "@shopify/react-native-skia";
import { StyleSheet } from "react-native";
import { type SharedValue, useDerivedValue } from "react-native-reanimated";

const CURL = Skia.RuntimeEffect.Make(`
uniform shader page;
uniform float2 size;     // lățimea și înălțimea paginii
uniform float xc;        // axa îndoiturii
uniform float R;         // raza îndoiturii
uniform float angle;     // înclinarea axei (fila se ridică din colțul de unde e prinsă)
uniform float3 backColor;
uniform float bleed;     // cât se vede conținutul prin spatele filei (hârtie 0.07, carton 0)

const float PI = 3.14159265;

// Lucrăm într-un sistem rotit cu „angle” în jurul centrului paginii, ca axa să fie verticală.
float2 toPage(float2 q) {
  float2 c = size * 0.5;
  float cs = cos(angle), sn = sin(angle);
  float2 d = q - c;
  return c + float2(d.x * cs - d.y * sn, d.x * sn + d.y * cs);
}
bool inside(float2 p) {
  return p.x >= 0.0 && p.y >= 0.0 && p.x <= size.x && p.y <= size.y;
}
half4 front(float2 p, float light) {
  half4 c = page.eval(p);
  return half4(c.rgb * light, c.a);
}
half4 backSide(float2 p, float light) {
  // Spatele filei: hârtie, prin care textul se vede foarte slab.
  half4 c = page.eval(p);
  half3 paper = mix(half3(backColor), c.rgb, bleed);
  return half4(paper * light * c.a, c.a);
}

half4 main(float2 pos) {
  // coordonatele pixelului în sistemul rotit
  float2 c = size * 0.5;
  float cs = cos(-angle), sn = sin(-angle);
  float2 d = pos - c;
  float2 q = c + float2(d.x * cs - d.y * sn, d.x * sn + d.y * cs);
  float x = q.x;

  // 1) Dincolo de îndoitură: fila nu mai acoperă pagina de dedesubt; doar umbra ei.
  if (x > xc + R) {
    float dd = x - (xc + R);
    return half4(0, 0, 0, 0.30 * exp(-dd / (R * 0.9)));
  }

  // 2) Pe cilindru: două straturi posibile; cel de sus (spatele filei) acoperă fața.
  if (x > xc) {
    float s = clamp((x - xc) / R, -1.0, 1.0);
    float phi1 = asin(s);
    float phi2 = PI - phi1;
    float2 b = toPage(float2(xc + R * phi2, q.y));
    if (inside(b)) return backSide(b, 0.82 + 0.18 * sin(phi2));
    float2 f = toPage(float2(xc + R * phi1, q.y));
    if (inside(f)) return front(f, 1.0 - 0.38 * (phi1 / (PI * 0.5)));
    return half4(0, 0, 0, 0.22);
  }

  // 3) Înainte de îndoitură: spatele deja întors stă deasupra; altfel, fața întinsă a filei.
  float2 b3 = toPage(float2(xc + PI * R + (xc - x), q.y));
  if (inside(b3)) return backSide(b3, 0.9 + 0.08 * clamp((xc - x) / (R * 2.0), 0.0, 1.0));
  if (inside(pos)) return page.eval(pos);
  return half4(0);
}
`)!;

/** Culoarea spatelui filei (hârtie ușor mai caldă). */
const PAPER_BACK = [0.957, 0.933, 0.886];

/** „#C9F4F7” → [r, g, b] între 0 și 1, pentru efectul grafic. */
export function hexToRgb(hex: string): number[] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

type Props = {
  image: SkImage;
  width: number;
  height: number;
  /** 0 = fila stă pe pagină, 1 = s-a întors complet. Vine din gest (Reanimated). */
  turn: SharedValue<number>;
  /** Înclinarea: pozitivă = prinsă de jos, negativă = de sus (radiani, mică). */
  tilt: SharedValue<number>;
  /**
   * 0 = hârtie (se îndoaie moale); 1 = carton (coperta): se curbează doar puțin,
   * iar colțul rămâne aproape drept.
   */
  stiffness?: number;
  /** Culoarea spatelui (pentru copertă: forzațul colorat). */
  backColor?: number[];
};

export function PageCurl({ image, width, height, turn, tilt, stiffness = 0, backColor = PAPER_BACK }: Props) {
  const uniforms = useDerivedValue(() => {
    const t = Math.min(1, Math.max(0, turn.value));
    // Hârtia e mai „moale” (rază mai mare) la mijlocul mișcării.
    // Cartonul are o rază de îndoire mult mai mare (abia se curbează).
    const R = width * (0.1 + 0.22 * stiffness + (0.12 + 0.1 * stiffness) * Math.sin(Math.PI * t));
    // Înclinarea se îndreaptă pe măsură ce fila trece prin carte; la carton e mult mai mică.
    const angle = tilt.value * (1 - t * 0.7) * (1 - 0.65 * stiffness);
    // Axa pornește puțin dincolo de margine (din cauza înclinării) și iese complet prin stânga.
    const reach = Math.abs(Math.tan(angle)) * height * 0.5;
    const xc = width + reach + (-R - reach - 2 - width - reach) * t;
    return { size: [width, height], xc, R, angle, backColor, bleed: 0.07 * (1 - stiffness) };
  });

  return (
    <Canvas style={StyleSheet.absoluteFill} pointerEvents="none">
      <Fill>
        <Shader source={CURL} uniforms={uniforms}>
          <ImageShader image={image} fit="fill" rect={{ x: 0, y: 0, width, height }} />
        </Shader>
      </Fill>
    </Canvas>
  );
}
