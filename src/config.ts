import { CorporateState } from "./types";
import { CLIENT_DATA } from "./data/clientData";

export const VIDEO_PRESETS = [
  {
    name: "Cloudinary 업로드 MP4",
    url: CLIENT_DATA.hero.backgroundVideoUrl || "https://res.cloudinary.com/dw5ce5zsh/video/upload/v1779473277/hero_ila4wr.mp4",
  }
];

export const DEFAULT_CORPORATE_STATE: CorporateState = {
  company: {
    name: CLIENT_DATA.company.name,
    englishName: CLIENT_DATA.company.englishName,
    representative: CLIENT_DATA.company.representative,
    regNumber: CLIENT_DATA.company.businessNumber || CLIENT_DATA.company.regNumber,
    address: CLIENT_DATA.company.address,
    phone: CLIENT_DATA.company.phone,
    email: CLIENT_DATA.company.email,
    copyright: CLIENT_DATA.company.copyright
  },
  hero: {
    mainTitle: CLIENT_DATA.hero.mainTitle,
    subTitle: CLIENT_DATA.hero.subTitle,
    primaryBtnText: CLIENT_DATA.hero.primaryButtonText,
    secondaryBtnText: CLIENT_DATA.hero.secondaryButtonText
  },
  video: {
    bgType: "video",
    videoUrl: CLIENT_DATA.hero.backgroundVideoUrl || "https://res.cloudinary.com/dw5ce5zsh/video/upload/v1779473277/hero_ila4wr.mp4",
    speed: 1.0,
    brightness: 100,
    contrast: 100,
    saturation: 100,
    hue: 0,
    blur: 0
  },
  metrics: CLIENT_DATA.metrics,
  business: CLIENT_DATA.business,
  capabilities: CLIENT_DATA.capabilities
};
