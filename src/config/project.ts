export const projectConfig = {
  width: 1920,
  height: 1080,
  fps: 24,
  dialogueBubbles: {
    enabled: true,
    fontFamily: '"Noto Sans Bengali", sans-serif',
    maxWidthPx: 620,
    fontSizePx: 30,
    lineHeight: 1.45,
    paddingX: 28,
    paddingY: 18,
    borderRadius: 22,
    backgroundColor: "rgba(250, 246, 238, 0.94)",
    borderColor: "#2C241E",
    textColor: "#1B1612",
  },
  sound: {
    sfxEnabled: true,
    sfxDefaultGainDb: -26,
  },
  renderQuality: "final",
} as const;

export const PROJECT_CONFIG = projectConfig;

