import { useState, useEffect } from "react";
import { CorporateState } from "./types";
import { DEFAULT_CORPORATE_STATE } from "./config";
import { CLIENT_DATA } from "./data/clientData";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Business from "./components/Business";
import Capabilities from "./components/Capabilities";
import Inquiry from "./components/Inquiry";
import Footer from "./components/Footer";
import Customizer from "./components/Customizer";
import { db, handleFirestoreError, OperationType } from "./firebase";
import { doc, getDoc, setDoc, deleteDoc } from "firebase/firestore";

const SAFE_DEFAULT_VIDEO_URL = CLIENT_DATA.hero.backgroundVideoUrl || "https://res.cloudinary.com/dw5ce5zsh/video/upload/v1779473277/hero_ila4wr.mp4";

function sanitizeVideoConfig(video: any) {
  const rawUrl = video?.videoUrl || "";

  const isInvalidVideoUrl =
    !rawUrl ||
    rawUrl.includes("youtube.com") ||
    rawUrl.includes("youtu.be") ||
    rawUrl.includes("/videos/hero.mp4") ||
    rawUrl.includes("public/") ||
    !rawUrl.includes(".mp4");

  return {
    ...video,
    videoUrl: isInvalidVideoUrl ? SAFE_DEFAULT_VIDEO_URL : rawUrl,
    bgType: "video",
  };
}

export default function App() {
  const [state, setState] = useState<CorporateState>(DEFAULT_CORPORATE_STATE);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);

  // Synchronize on mount: fast load local cache, then pull ultimate truth from Firestore
  useEffect(() => {
    try {
      const saved = localStorage.getItem("mfg_corporate_homepage_state");
      if (saved) {
        const parsed = JSON.parse(saved);
        const expectedRegNumber = CLIENT_DATA.company.businessNumber || CLIENT_DATA.company.regNumber;
        const savedRegNumber = parsed.company?.regNumber || parsed.company?.businessNumber;
        
        if (parsed.company?.name === CLIENT_DATA.company.name && savedRegNumber === expectedRegNumber) {
          if (parsed.video) {
            parsed.video = sanitizeVideoConfig(parsed.video);
          }
          setState((prev) => ({
            ...prev,
            ...parsed,
            company: { ...prev.company, ...parsed.company },
            hero: { ...prev.hero, ...parsed.hero },
            video: { ...prev.video, ...parsed.video },
            metrics: parsed.metrics || prev.metrics,
            business: parsed.business || prev.business,
            capabilities: parsed.capabilities || prev.capabilities,
          }));
        }
      }
    } catch (e) {
      console.warn("Could not reload cached corporate state from LocalStorage", e);
    }

    // Fetch the customized source of truth from Firebase
    const fetchCloudConfig = async () => {
      try {
        const docRef = doc(db, "customizations", "state");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const cloudData = docSnap.data() as CorporateState;
          if (cloudData && cloudData.company && cloudData.video && cloudData.hero) {
            cloudData.video = sanitizeVideoConfig(cloudData.video);
            setState(cloudData);
            // Sync-back to local storage for subsequent lightning loads
            localStorage.setItem("mfg_corporate_homepage_state", JSON.stringify(cloudData));
          }
        }
      } catch (err) {
        console.warn("Could not pull corporate state from Firestore (falling back to local):", err);
      }
    };
    fetchCloudConfig();
  }, []);

  const handleUpdateState = (newState: CorporateState) => {
    setState(newState);
  };

  const handleUpdateVideo = (updated: Partial<CorporateState["video"]>) => {
    setState((prev) => {
      const nextVideo = sanitizeVideoConfig({ ...prev.video, ...updated });
      return {
        ...prev,
        video: nextVideo
      };
    });
  };

  const handleUpdateHero = (updated: Partial<CorporateState["hero"]>) => {
    setState((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        ...updated,
      },
    }));
  };

  const handleSaveToCloud = async (stateToSave: CorporateState) => {
    try {
      // 1. Sanitize before database commit
      const sanitizedVideo = sanitizeVideoConfig(stateToSave.video);
      const parsedConfig = {
        ...stateToSave,
        video: sanitizedVideo,
        updatedAt: new Date().toISOString()
      };

      // 2. Commit to Firestore
      const docRef = doc(db, "customizations", "state");
      await setDoc(docRef, parsedConfig);
      
      // 3. Keep localstorage synchronized
      localStorage.setItem("mfg_corporate_homepage_state", JSON.stringify(parsedConfig));
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, "customizations/state");
    }
  };

  const handleResetToDefault = async () => {
    try {
      localStorage.removeItem("mfg_corporate_homepage_state");
      sessionStorage.removeItem("mfg_session_initialized_mp4_fix_v4");
      
      // Remove remote customization record so everyone reverts to default local asset template
      const docRef = doc(db, "customizations", "state");
      await deleteDoc(docRef);
    } catch (err) {
      console.warn("Could not delete customizations document from Firestore:", err);
    }
    setState(DEFAULT_CORPORATE_STATE);
    window.location.reload();
  };

  const bannerText = CLIENT_DATA.notice?.bannerText || "[NOTICE] {companyName} 신규 정밀 가공 5축 시스템 고강도 수처리 라인 본격 가동 가동 중 // B2B 파트너링 오픈";

  return (
    <div id="mfg-applet-root" className="min-h-screen bg-slate-950 text-white font-sans antialiased selection:bg-cyan-500 selection:text-slate-950">
      {/* Upper floating notification bar */}
      <div className="bg-slate-900 border-b border-slate-800 text-[11px] py-1.5 px-4 text-center text-slate-400 font-mono tracking-wide relative z-50">
        <span>{bannerText.replace("{companyName}", state.company.name)}</span>
      </div>

      {/* Main Header */}
      <Header
        company={state.company}
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
      />

      {/* Cinematic Hero Block */}
      <Hero
        hero={state.hero}
        video={state.video}
        onUpdateVideo={handleUpdateVideo}
        onUpdateHero={handleUpdateHero}
      />

      {/* 01. Brief Corporate Outline */}
      <Intro
        company={state.company}
        metrics={state.metrics}
      />

      {/* 02. Operations / LOBs Area */}
      <Business
        cards={state.business}
      />

      {/* 03. Capabilities & Proofs Brochure Area */}
      <Capabilities
        cards={state.capabilities}
        company={state.company}
      />

      {/* 04. Partnership Interactive Inquiry Form */}
      <Inquiry
        company={state.company}
      />

      {/* Global Footer */}
      <Footer
        company={state.company}
      />

      {/* Real-time Configurator Customizer */}
      <Customizer
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
        state={state}
        onUpdateState={handleUpdateState}
        onReset={handleResetToDefault}
        onSaveToCloud={handleSaveToCloud}
      />
    </div>
  );
}
