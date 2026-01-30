// Premium font configuration for the video
import { loadFont as loadNotoSansSC } from "@remotion/google-fonts/NotoSansSC";
import { loadFont as loadNotoSerifSC } from "@remotion/google-fonts/NotoSerifSC";

// Load fonts - use default settings to avoid subset issues
const { fontFamily: notoSans } = loadNotoSansSC();

const { fontFamily: notoSerif } = loadNotoSerifSC();

export const fonts = {
  // 正文字体 - 清晰易读
  body: notoSans,
  // 标题字体 - 优雅中文
  title: notoSerif,
  // 强调字体
  accent: notoSans,
};

// Font styles for different text types
export const fontStyles = {
  mainTitle: {
    fontFamily: notoSerif,
    fontWeight: 700,
  },
  sectionTitle: {
    fontFamily: notoSerif,
    fontWeight: 600,
  },
  body: {
    fontFamily: notoSans,
    fontWeight: 400,
  },
  emphasis: {
    fontFamily: notoSans,
    fontWeight: 600,
  },
  quote: {
    fontFamily: notoSerif,
    fontWeight: 400,
    fontStyle: "italic" as const,
  },
};
