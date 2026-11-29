import React from "react";
import { ExpressiveEyes, Expression, MouthShape, PhoneticMouth } from "./MouthAndFace";
import { HERO_COLORS } from "../styles/palette";
import { SharedTextureDefs, PaperGrainOverlay } from "../styles/textures";
import { CameraRig } from "../camera/CameraRig";
import { isBlinkingAtFrame } from "../timeline/lipsync";

export type PortraitCharacter =
  | "ma_elderly"
  | "ma_young"
  | "ma_mid"
  | "rasel"
  | "rasel_sweater"
  | "rasel_present"
  | "kamal"
  | "runa"
  | "boro_bhabi"
  | "nati"
  | "child_boy"
  | "imam"
  | "shopkeeper"
  | "clerk";

export type PortraitMood =
  | "winter_night"
  | "winter_dawn"
  | "poush_fog_morning"
  | "day_muted"
  | "memory_warm"
  | "dining_warm";

export type PortraitCloseUpProps = {
  character: PortraitCharacter;
  /** Direction character is looking/turned toward ("left" or "right") — NEVER blankly staring at lens! */
  facing: "left" | "right";
  expression?: Expression;
  mouthShape?: MouthShape;
  blink?: boolean;
  frame?: number;
  mood?: PortraitMood;
  /** Optional blurred foreground Over-The-Shoulder silhouette side */
  otsSide?: "none" | "left" | "right";
  otsColor?: string;
  /** Convenient character-named OTS foreground helper (auto-picks side opposite gaze & authentic cloth color!) */
  otsForeground?: "none" | "ma" | "runa" | "rasel" | "kamal";
  /** Subtle handheld breathing amplitude (0..1) */
  handheld?: number;
  /** Optional glistening tear drop animation */
  tears?: boolean;
  /** Optional subtle cold winter breath vapor puff */
  coldBreath?: boolean;
  /** Optional foreground prop peek for visual storytelling */
  propHint?:
    | "none"
    | "blue_sweater"
    | "sweater"
    | "letter"
    | "paper"
    | "inhaler"
    | "din_bars"
    | "bundle"
    | "pen"
    | "torch";
};

/**
 * Feature-Film Close-Up / Over-The-Shoulder / Reaction Portrait Composition.
 * Self-contained 1920x1080 SVG with CameraRig handheld breathing, depth-of-field rural bokeh,
 * sculpted 3/4 bust portrait, directional gaze, Bengali Rhubarb lip-sync, tears & cold winter breath!
 */
export const PortraitCloseUp: React.FC<PortraitCloseUpProps> = ({
  character: rawCharacter,
  facing,
  expression = "neutral",
  mouthShape = "X",
  blink: explicitBlink,
  frame = 0,
  mood = "day_muted",
  otsSide: rawOtsSide = "none",
  otsColor: rawOtsColor = "#251E1B",
  otsForeground = "none",
  handheld = 0.3,
  tears = false,
  coldBreath = false,
  propHint = "none",
}) => {
  // Normalize character aliases seamlessly
  const character =
    rawCharacter === "ma_mid"
      ? "ma_young"
      : rawCharacter === "rasel_present"
        ? "rasel_sweater"
        : rawCharacter === "child_boy"
          ? "nati"
          : rawCharacter;

  const blink = explicitBlink !== undefined ? explicitBlink : isBlinkingAtFrame(frame, character.length * 7 + 11);

  // Auto-resolve OTS foreground side & authentic garment tone when otsForeground is given
  const otsSide: "none" | "left" | "right" =
    rawOtsSide !== "none"
      ? rawOtsSide
      : otsForeground === "none"
        ? "none"
        : facing === "right"
          ? "right"
          : "left";
  const otsColor =
    otsForeground === "ma"
      ? "#9C968A"
      : otsForeground === "runa"
        ? "#5C2E39"
        : otsForeground === "rasel"
          ? "#344659"
          : otsForeground === "kamal"
            ? "#4A3A2B"
            : rawOtsColor;

  const dir = facing === "right" ? 1 : -1;
  const breathY = Math.sin(frame * 0.085) * 4.5;
  const headTilt = Math.sin(frame * 0.042) * 1.4;
  const ancholWave = Math.sin(frame * 0.07) * 6;
  const gazeX = dir * 2.2;
  const tearDrop = (frame * 1.3) % 72;

  // Soft depth-of-field background palette
  const bg =
    mood === "winter_night"
      ? { top: "#0E1722", bot: "#243547", rim: "#9CC0DF", rimOp: 0.45, warmOrb: "#C9934E" }
      : mood === "winter_dawn" || mood === "poush_fog_morning"
        ? { top: "#60707E", bot: "#A8B5BC", rim: "#E4EFF5", rimOp: 0.48, warmOrb: "#C9D8E0" }
        : mood === "memory_warm"
          ? { top: "#47301C", bot: "#9A6E42", rim: "#FFD285", rimOp: 0.52, warmOrb: "#FFBE5C" }
          : mood === "dining_warm"
            ? { top: "#5E432B", bot: "#AE8453", rim: "#FFD794", rimOp: 0.55, warmOrb: "#FFC970" }
            : { top: "#7D888E", bot: "#B7B3A8", rim: "#ECEAE2", rimOp: 0.35, warmOrb: "#D9D2C4" };

  // Character styling profile
  const isMa = character === "ma_elderly" || character === "ma_young";
  const isElderly = character === "ma_elderly" || character === "imam";
  const isFemale = isMa || character === "runa" || character === "boro_bhabi";
  const isChild = character === "nati";

  const skin =
    character === "ma_elderly"
      ? "#B8937B"
      : character === "runa"
        ? "#C79C7F"
        : character === "boro_bhabi"
          ? "#C2967A"
          : character === "imam"
            ? "#B78F76"
            : "#BE9275";
  const skinShadow = "#8E644C";
  const hairColor = character === "ma_elderly" ? "#D6D3CC" : character === "imam" ? "#D8D6D0" : "#1C1817";
  const outfitMain =
    character === "ma_elderly" || character === "ma_young"
      ? HERO_COLORS.maSariBase
      : character === "rasel_sweater"
        ? "#2B5C8F"
        : character === "rasel"
          ? "#D6D4CC"
          : character === "kamal"
            ? "#C7BFA8"
            : character === "runa"
              ? HERO_COLORS.runaSari
              : character === "boro_bhabi"
                ? HERO_COLORS.boroBhabiSari
                : character === "nati"
                  ? "#6F8CA3"
                  : character === "imam"
                    ? "#E6E3DA"
                    : "#6D7B70";
  const outfitAccent =
    character === "ma_elderly" || character === "ma_young"
      ? HERO_COLORS.maSariBorder
      : character === "runa"
        ? "#B69156"
        : character === "boro_bhabi"
          ? "#928B68"
          : character === "rasel_sweater"
            ? "#1B3F66"
            : "#494E52";

  // Position hero slightly off-center using Rule of Thirds (looking INTO the open space!)
  const cx = facing === "right" ? 780 : 1140;
  const cy = 620 + breathY;
  const headScale = isChild ? 0.82 : 1.0;

  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <SharedTextureDefs />
      <CameraRig zoom={1.03} focusX={960} focusY={540} frame={frame} handheld={handheld}>
        <g>
      <defs>
        <linearGradient id={`cuBg_${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bg.top} />
          <stop offset="100%" stopColor={bg.bot} />
        </linearGradient>
        <radialGradient id={`cuSkinGrad_${character}`} cx="42%" cy="38%" r="65%">
          <stop offset="0%" stopColor={skin} />
          <stop offset="100%" stopColor={skinShadow} />
        </radialGradient>
      </defs>

      {/* Rich cinematic depth-of-field rural Bangladeshi background (blurred foliage, architecture & subtle bokeh) */}
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#cuBg_${mood})`} />
      <g filter="url(#bgDepthBlur)" opacity={0.48}>
        {/* Soft vertical architectural house wall / verandah pillar edge */}
        <rect x={facing === "right" ? 1360 : 60} y={0} width={520} height={1080} fill="#2A2420" opacity={0.34} />
        {/* Soft out-of-focus rural palm & banana foliage silhouette */}
        <path
          d={
            facing === "right"
              ? "M1380 420 Q1540 240 1820 260 Q1620 380 1440 520 Z M1480 620 Q1680 480 1920 510 L1920 760 Z"
              : "M540 420 Q380 240 100 260 Q300 380 480 520 Z M440 620 Q240 480 0 510 L0 760 Z"
          }
          fill={mood === "winter_night" ? "#112028" : "#344A32"}
          opacity={0.55}
        />
        {/* Delicate distant lantern/sunlight bokeh orbs */}
        <circle cx={facing === "right" ? 1560 : 340} cy={310} r={82} fill={bg.warmOrb} opacity={0.36} />
        <circle cx={facing === "right" ? 1710 : 190} cy={470} r={48} fill={bg.warmOrb} opacity={0.28} />
        <circle cx={facing === "right" ? 1440 : 460} cy={610} r={34} fill={bg.rim} opacity={0.22} />
      </g>

      {/* Optional background iron window bars (for S05_02 dining window close-up!) */}
      {propHint === "din_bars" && (
        <g opacity={0.55}>
          {[280, 560, 1380, 1660].map((bx) => (
            <rect key={bx} x={bx} y={0} width={22} height={1080} fill="#1A2028" />
          ))}
        </g>
      )}

      {/* HERO 3/4 BUST PORTRAIT */}
      <g transform={`translate(${cx}, ${cy})`}>
        {/* Shoulders & Torso Drape */}
        <g transform={`scale(${dir}, 1)`}>
          {/* Sculpted upper torso & shoulders */}
          <path
            d={
              isChild
                ? "M-175 480 C-170 290, -135 190, -70 155 L75 155 C140 190, 175 290, 180 480 Z"
                : "M-265 490 C-255 270, -210 150, -95 110 L95 110 C215 150, 260 270, 270 490 Z"
            }
            fill={outfitMain}
            stroke="#1E1A18"
            strokeWidth="4"
          />
          {character === "rasel_sweater" && (
            <path
              d="M-265 490 C-255 270, -210 150, -95 110 L95 110 C215 150, 260 270, 270 490 Z"
              fill="url(#woolKnitTex)"
            />
          )}
          {/* Shoulder rim-light edge */}
          <path
            d="M-240 460 C-230 270, -195 162, -92 122"
            stroke={bg.rim}
            strokeOpacity={bg.rimOp}
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
          />
          {/* Authentic Bengali garment detailing */}
          {isFemale ? (
            <g>
              {/* Draped sari anchol diagonally across chest with gentle breeze motion */}
              <path
                d={`M-135 128 C-30 220, 65 320, 145 485 L220 485 C135 300, 35 195, -75 112 Z`}
                fill={outfitMain}
                stroke="#221C1A"
                strokeWidth="3.2"
              />
              <path
                d={`M-135 128 C-30 220, 65 320, 145 485`}
                stroke={outfitAccent}
                strokeWidth="14"
                fill="none"
              />
              {/* Soft cloth fold lines */}
              <path
                d={`M-95 165 Q${-10 + ancholWave} 275 85 430 M-180 250 Q${-120 + ancholWave * 0.6} 350 -105 480`}
                stroke="#2B2420"
                strokeOpacity="0.28"
                strokeWidth="3"
                fill="none"
              />
            </g>
          ) : (
            <g>
              {/* Panjabi / Shirt collar & placket OR blue wool sweater ribbed V-neck */}
              {character === "rasel_sweater" ? (
                <path d="M-78 112 L0 218 L78 112" fill="#1C3F66" stroke="#142942" strokeWidth="4" />
              ) : (
                <g>
                  <path d="M-58 112 L0 185 L58 112" fill="none" stroke="#2D2926" strokeWidth="3.4" />
                  <line x1={0} y1={185} x2={0} y2={350} stroke="#2D2926" strokeWidth="2.8" />
                  <circle cx={0} cy={225} r={5} fill="#4D4842" />
                  <circle cx={0} cy={272} r={5} fill="#4D4842" />
                </g>
              )}
            </g>
          )}

          {/* Seamless anatomical neck tucked behind jaw with soft curved chin shadow (NO top seam!) */}
          <path d="M-44 128 L-40 -18 L44 -18 L50 128 C22 152, -22 152, -44 128 Z" fill={skin} />
          <path d="M-44 128 L-40 -10 M44 -10 L50 128" stroke="#221C19" strokeWidth="3.2" fill="none" />
          <path d="M-40 22 C-12 64, 28 64, 46 28 L44 -18 L-40 -18 Z" fill={skinShadow} fillOpacity="0.52" />

          {/* HEAD (3/4 turned toward facing direction!) */}
          <g transform={`translate(0, -130) scale(${headScale}) rotate(${headTilt})`}>
            {/* Back hair bun for women */}
            {isFemale && (
              <g>
                <circle cx={-122} cy={18} r={54} fill={hairColor} stroke="#1B1715" strokeWidth="3.5" />
                {character === "ma_elderly" && (
                  /* White cotton ghomta (ঘোমটা) head veil draped over Elderly Ma's head */
                  <path
                    d={`M-165 250 C-185 80, -172 -145, -18 -172 C75 -172, 118 -135, 112 -98 C20 -122, -88 -82, -102 35 C-112 115, -92 195, -62 255 Z`}
                    fill={HERO_COLORS.maSariBase}
                    stroke="#24201D"
                    strokeWidth="3.8"
                  />
                )}
              </g>
            )}

            {/* Back ear */}
            <ellipse cx={-106} cy={10} rx={20} ry={34} fill={skin} stroke="#221C19" strokeWidth="3" />
            <path d="M-108 -6 C-98 4, -98 20, -108 26" stroke="#6E4D3B" strokeWidth="2.4" fill="none" />

            {/* Sculpted 3/4 Bengali head contour (distinct chin, cheekbone & temple!) */}
            <path
              d="M-102 -36 C-108 -118, -56 -160, 20 -156 C96 -152, 128 -96, 122 -22 C120 12, 126 36, 116 68 C102 114, 62 154, 16 156 C-42 158, -94 112, -102 42 Z"
              fill={`url(#cuSkinGrad_${character})`}
              stroke="#201A17"
              strokeWidth="3.8"
            />

            {/* Soft cheek/jaw rim light */}
            <path
              d="M-94 -20 C-98 -96, -50 -145, 18 -144"
              stroke={bg.rim}
              strokeOpacity={bg.rimOp * 0.75}
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
            />

            {/* Hairline / Imam white tupi cap */}
            {character === "imam" ? (
              <g>
                <path d="M-102 -58 C-98 -164, 108 -164, 116 -58 Z" fill="#EFECE4" stroke="#221E1B" strokeWidth="3.5" />
                <path d="M-98 -68 L112 -68" stroke="#CFCAC0" strokeWidth="3" strokeDasharray="8 6" />
                {/* Trim white beard */}
                <path
                  d="M-56 76 C-48 150, 74 166, 108 82 C88 124, -18 126, -56 76 Z"
                  fill="#DFDDD6"
                  stroke="#2B2825"
                  strokeWidth="2.8"
                />
              </g>
            ) : (
              <path
                d={
                  isFemale
                    ? "M-104 -32 C-110 -128, -46 -168, 34 -162 C98 -156, 128 -108, 124 -58 C92 -106, 26 -116, -28 -98 C-68 -84, -88 -50, -104 -32 Z"
                    : "M-106 -22 C-112 -128, -48 -170, 32 -164 C100 -158, 130 -106, 124 -52 C92 -98, 22 -108, -32 -88 C-74 -72, -90 -44, -106 -22 Z"
                }
                fill={hairColor}
                stroke="#1A1614"
                strokeWidth="3.2"
              />
            )}

            {/* Traditional bindi / tip for Runa & Boro Bhabi */}
            {(character === "runa" || character === "boro_bhabi") && (
              <circle cx={42} cy={-44} r={7} fill={character === "runa" ? "#8E282E" : "#3E5442"} />
            )}

            {/* Mustache for Kamal */}
            {character === "kamal" && (
              <path d="M10 56 Q38 46 68 58 Q40 54 10 56 Z" fill="#231D1A" stroke="#181412" strokeWidth="1.5" />
            )}

            {/* Aging forehead & cheek lines for Elderly Ma / Imam */}
            {isElderly && (
              <g stroke="#7A5743" strokeOpacity="0.52" strokeWidth="2.2" fill="none" strokeLinecap="round">
                <path d="M-24 -68 Q22 -76 68 -66" />
                <path d="M-16 -54 Q26 -60 62 -52" />
                <path d="M-12 46 Q-22 72 -6 96" />
                <path d="M84 44 Q94 68 82 90" />
              </g>
            )}

            {/* Sculpted 3/4 Nose Bridge & Nostril Shadow */}
            <path
              d="M42 -20 C52 6, 62 24, 56 34 C48 40, 34 38, 28 32"
              stroke="#684735"
              strokeWidth="3.2"
              fill="none"
              strokeLinecap="round"
            />

            {/* Expressive Eyes with directional gaze (NEVER staring blankly at camera!) */}
            <ExpressiveEyes
              leftX={-4}
              rightX={74}
              y={-18}
              expression={expression}
              blink={blink}
              cataract={character === "ma_elderly"}
              lookOffsetX={gazeX}
              lookOffsetY={expression === "guilty" || expression === "sad" ? 1.8 : 0}
              browColor={character === "ma_elderly" ? "#7C7872" : "#221C19"}
              scale={3.1}
            />

            {/* Glistening animated tear track on emotional weeping close-ups */}
            {(tears || expression === "crying" || expression === "weeping") && (
              <g>
                <path
                  d="M-8 0 Q-14 36 -8 82 M74 2 Q80 38 74 78"
                  stroke="#DCECF6"
                  strokeOpacity="0.6"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <ellipse cx={-10} cy={14 + tearDrop} rx={4.5} ry={7.5} fill="#EBF6FF" fillOpacity="0.82" />
                <ellipse cx={76} cy={10 + ((tearDrop + 36) % 72)} rx={4} ry={6.8} fill="#EBF6FF" fillOpacity="0.78" />
              </g>
            )}

            {/* Accurate Rhubarb Bengali Lip-Sync Mouth */}
            <PhoneticMouth
              x={38}
              y={84}
              shape={mouthShape}
              expression={expression}
              lipColor={character === "ma_elderly" ? "#7C544B" : "#6F3F38"}
              scale={3.2}
            />

            {/* Cold Poush winter breath vapor puff drifting softly from mouth */}
            {coldBreath && (
              <g opacity={0.28 + Math.sin(frame * 0.08) * 0.14} filter="url(#softMistBlur)">
                <ellipse
                  cx={96 + ((frame * 1.4) % 85)}
                  cy={82 - ((frame * 0.55) % 36)}
                  rx={32 + ((frame * 0.4) % 24)}
                  ry={18 + ((frame * 0.25) % 14)}
                  fill="#E4EEF4"
                />
              </g>
            )}
          </g>
        </g>

        {/* Optional foreground prop peek with proper anatomical hand grip (ZERO floating pasted props!) */}
        {(propHint === "blue_sweater" || propHint === "sweater") && (
          <g transform={`translate(${dir * 165}, 345)`}>
            <rect x={-130} y={-75} width={260} height={175} rx={24} fill="#2B5C8F" stroke="#14273C" strokeWidth="4" />
            <rect x={-130} y={-75} width={260} height={175} rx={24} fill="url(#woolKnitTex)" />
          </g>
        )}
        {(propHint === "letter" || propHint === "paper") && (
          <g transform={`translate(${dir * 175}, 315) rotate(${dir * -8})`}>
            <rect x={-90} y={-105} width={180} height={210} rx={6} fill="#EFE6CE" stroke="#362F24" strokeWidth="3.5" />
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1={-64} y1={-62 + i * 30} x2={64} y2={-62 + i * 30} stroke="#6E5D47" strokeWidth="3.2" />
            ))}
            {/* Hand fingers gripping bottom edge of letter */}
            <ellipse cx={dir * -62} cy={45} rx={28} ry={22} fill={skin} stroke="#221C19" strokeWidth="3" />
          </g>
        )}
        {propHint === "bundle" && (
          <g transform={`translate(${dir * -155}, 395)`}>
            {/* Natural lower-shoulder bundled cloth knot tucked neatly against hip/arm */}
            <path d="M-110 85 C-135 -10, -75 -85, 10 -80 C95 -75, 145 0, 118 85 Z" fill="#C6B8A2" stroke="#3E352A" strokeWidth="3.8" />
            <path d="M-45 -68 Q10 -102 58 -64" stroke="#5E5242" strokeWidth="4" fill="none" />
          </g>
        )}
        {propHint === "pen" && (
          <g transform={`translate(${dir * 195}, 300) rotate(${dir * -26})`}>
            <rect x={-8} y={-95} width={16} height={170} rx={5} fill="#B8292F" stroke="#2D1214" strokeWidth="2.8" />
            <polygon points="-8,75 8,75 0,104" fill="#E6DEC8" stroke="#2D1214" strokeWidth="2.4" />
            {/* Raised hand fingers holding red pen */}
            <path d={`M${dir * -18} -25 C${dir * 26} -35, ${dir * 38} 25, ${dir * 6} 42 C${dir * -26} 48, ${dir * -35} 5, ${dir * -18} -25 Z`} fill={skin} stroke="#221C19" strokeWidth="3" />
          </g>
        )}
        {propHint === "inhaler" && (
          <g transform={`translate(${dir * 155}, 250) rotate(${dir * -12})`}>
            <path d="M-26 -58 L24 -58 L24 30 L68 30 L68 68 L-26 68 Z" fill="#4E83AE" stroke="#182C3D" strokeWidth="3.2" />
            <rect x={-16} y={-96} width={30} height={42} rx={4} fill="#D0D6DC" stroke="#283038" strokeWidth="2.4" />
            <ellipse cx={-6} cy={22} rx={32} ry={24} fill={skin} stroke="#221C19" strokeWidth="3" />
          </g>
        )}
        {propHint === "torch" && (
          <g transform={`translate(${dir * 205}, 320) rotate(${dir * 22})`}>
            {/* Raised forearm + gripping hand holding metallic flashlight */}
            <path d="M-22 145 L-18 18 L22 18 L28 145 Z" fill={outfitMain} stroke="#1E1A18" strokeWidth="3.2" />
            <rect x={-22} y={-68} width={44} height={115} rx={7} fill="#2A343E" stroke="#11161C" strokeWidth="3.2" />
            <polygon points="-30,-68 30,-68 40,-102 -40,-102" fill="#465462" stroke="#11161C" strokeWidth="3" />
            <ellipse cx={0} cy={-105} rx={36} ry={12} fill="#FFF4C2" />
            <circle cx={0} cy={-115} r={145} fill="#FFE99E" fillOpacity="0.26" filter="url(#lampGlowBlur)" />
            {/* Fingers wrapped firmly around torch barrel */}
            <rect x={-26} y={-14} width={52} height={42} rx={12} fill={skin} stroke="#221C19" strokeWidth="3" />
          </g>
        )}
      </g>

      {/* Optional blurred foreground Over-The-Shoulder (OTS) silhouette creating true cinema framing! */}
      {otsSide !== "none" && (
        <g filter="url(#fgDepthBlur)" opacity={0.9}>
          {otsSide === "left" ? (
            <path
              d="M-60 1120 C-40 620, 45 480, 210 470 C290 465, 345 530, 395 690 L460 1120 Z"
              fill={otsColor}
            />
          ) : (
            <path
              d="M1980 1120 C1960 620, 1875 480, 1710 470 C1630 465, 1575 530, 1525 690 L1460 1120 Z"
              fill={otsColor}
            />
          )}
        </g>
      )}
        </g>
      </CameraRig>
      <PaperGrainOverlay opacity={0.065} />
    </svg>
  );
};
