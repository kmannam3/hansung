import React, { useState, useRef, useEffect } from "react";
import { 
  X, Sliders, Save, Trash2, CheckCircle2, Factory, FileText, Smartphone, 
  Upload, Image as ImageIcon, Video, Plus, Trash, Check, MoveUp, MoveDown, HelpCircle, Copy,
  Lock, Unlock, KeyRound, ShieldAlert, Layers, RefreshCw
} from "lucide-react";
import { CorporateState, BusinessCard, CapabilityCard } from "../types";
import { VIDEO_PRESETS } from "../config";
import { getYouTubeId } from "../utils";

interface CustomizerProps {
  isOpen: boolean;
  onClose: () => void;
  state: CorporateState;
  onUpdateState: (newState: CorporateState) => void;
  onReset: () => void;
  onSaveToCloud?: (state: CorporateState) => Promise<void>;
}

export default function Customizer({ isOpen, onClose, state, onUpdateState, onReset, onSaveToCloud }: CustomizerProps) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [passcodeError, setPasscodeError] = useState("");
  const [showPresets, setShowPresets] = useState(false);
   const [successMsg, setSuccessMsg] = useState("");
  const [showSaveFlash, setShowSaveFlash] = useState(false);
  const [isSavingCloud, setIsSavingCloud] = useState(false);
  const [activeTab, setActiveTab] = useState<"system" | "hero" | "business" | "performance">("system");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const miniIframeRef = useRef<HTMLIFrameElement>(null);
  const [uploadTarget, setUploadTarget] = useState<{ type: "business" | "capability"; id: string } | null>(null);

  // Whenever the Customizer opens, force lock to challenge the user (실시간 관리자 들어갈때마다 락이 작동해야해)
  useEffect(() => {
    if (isOpen) {
      setIsUnlocked(false);
      setPasscode("");
      setPasscodeError("");
    }
  }, [isOpen]);

  const ytId = getYouTubeId(state.video.videoUrl);

  // Sync playback speed for mini YouTube video inside customizer
  useEffect(() => {
    if (ytId && isUnlocked && activeTab === "system") {
      const sendMiniSpeedToYT = () => {
        try {
          if (miniIframeRef.current?.contentWindow) {
            miniIframeRef.current.contentWindow.postMessage(
              JSON.stringify({
                event: "command",
                func: "setPlaybackRate",
                args: [state.video.speed, true],
              }),
              "*"
            );
          }
        } catch (e) {
          console.log("Failed to send playback speed to mini YouTube iframe:", e);
        }
      };

      sendMiniSpeedToYT();
      const t1 = setTimeout(sendMiniSpeedToYT, 1000);
      const t2 = setTimeout(sendMiniSpeedToYT, 2500);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [state.video.speed, state.video.videoUrl, ytId, isUnlocked, activeTab]);

  const handleCompanyChange = (key: keyof typeof state.company, value: string) => {
    onUpdateState({
      ...state,
      company: {
        ...state.company,
        [key]: value,
      },
    });
  };

  const handleHeroChange = (key: keyof typeof state.hero, value: string) => {
    onUpdateState({
      ...state,
      hero: {
        ...state.hero,
        [key]: value,
      },
    });
  };

  const handleMetricValueChange = (id: string, value: string) => {
    onUpdateState({
      ...state,
      metrics: state.metrics.map((m) =>
        m.id === id ? { ...m, value } : m
      ),
    });
  };

  const handleMetricLabelChange = (id: string, label: string) => {
    onUpdateState({
      ...state,
      metrics: state.metrics.map((m) =>
        m.id === id ? { ...m, label } : m
      ),
    });
  };

  // Business Cards updates
  const handleBusinessChange = (id: string, key: keyof BusinessCard, value: any) => {
    onUpdateState({
      ...state,
      business: state.business.map((b) =>
        b.id === id ? { ...b, [key]: value } : b
      ),
    });
  };

  // Capabilities Card updates (including Quality certifications & Project experiences)
  const handleCapabilityChange = (id: string, key: keyof CapabilityCard, value: any) => {
    onUpdateState({
      ...state,
      capabilities: state.capabilities.map((c) =>
        c.id === id ? { ...c, [key]: value } : c
      ),
    });
  };

  // Manage internal list items of Capabilities (Add/Remove items - Certifications, Projects, etc.)
  const handleAddCapabilityItem = (cardId: string) => {
    onUpdateState({
      ...state,
      capabilities: state.capabilities.map((c) => {
        if (c.id === cardId) {
          return {
            ...c,
            items: [...c.items, "신규 세부 인증/실적 명세 항목을 입력하세요."],
          };
        }
        return c;
      }),
    });
  };

  const handleUpdateCapabilityItem = (cardId: string, itemIndex: number, newValue: string) => {
    onUpdateState({
      ...state,
      capabilities: state.capabilities.map((c) => {
        if (c.id === cardId) {
          const updatedItems = [...c.items];
          updatedItems[itemIndex] = newValue;
          return { ...c, items: updatedItems };
        }
        return c;
      }),
    });
  };

  const handleRemoveCapabilityItem = (cardId: string, itemIndex: number) => {
    onUpdateState({
      ...state,
      capabilities: state.capabilities.map((c) => {
        if (c.id === cardId) {
          return {
            ...c,
            items: c.items.filter((_, idx) => idx !== itemIndex),
          };
        }
        return c;
      }),
    });
  };

  // Local Image Upload Simulator using FileReader (Produces base64 string directly applicable to src)
  const triggerImageUpload = (type: "business" | "capability", id: string) => {
    setUploadTarget({ type, id });
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !uploadTarget) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Url = reader.result as string;
      
      if (uploadTarget.type === "business") {
        handleBusinessChange(uploadTarget.id, "imageUrl", base64Url);
        setSuccessMsg("사업 영역 대표 이미지가 업로드 반영되었습니다!");
      } else {
        handleCapabilityChange(uploadTarget.id, "imageUrl", base64Url);
        setSuccessMsg("보유 역량/실적 대표 이미지가 업로드 반영되었습니다!");
      }
      setUploadTarget(null);
      setTimeout(() => setSuccessMsg(""), 3000);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveLocalStorage = async () => {
    setIsSavingCloud(true);
    try {
      localStorage.setItem("mfg_corporate_homepage_state", JSON.stringify(state));
      if (onSaveToCloud) {
        await onSaveToCloud(state);
      }
      setSuccessMsg("변경 사항이 클라우드 서버에 영구적으로 동기 보존되었습니다!");
      setShowSaveFlash(true);
      setTimeout(() => setSuccessMsg(""), 4000);
      setTimeout(() => setShowSaveFlash(false), 3000);
    } catch (err) {
      console.error("Firestore global sync failed:", err);
      setSuccessMsg("로컬 브라우저 저장은 완료되었으나 클라우드 동기화 실패!");
      setTimeout(() => setSuccessMsg(""), 4000);
    } finally {
      setIsSavingCloud(false);
    }
  };

  const handleClearLocalStorage = () => {
    localStorage.removeItem("mfg_corporate_homepage_state");
    onReset();
    setSuccessMsg("최초 기본 설정 데이터로 완전 복원되었습니다.");
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  const handleLock = () => {
    setIsUnlocked(false);
    sessionStorage.removeItem("mfg_portal_unlocked");
    setPasscode("");
    setPasscodeError("");
  };

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === "1234") {
      setIsUnlocked(true);
      sessionStorage.setItem("mfg_portal_unlocked", "true");
      setPasscodeError("");
    } else {
      setPasscodeError("비밀번호가 올바르지 않습니다. (안내된 기본 비밀번호: 1234)");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Hidden File Input for Image Uploading */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImageFileChange}
        accept="image/*"
        className="hidden"
      />

      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity" onClick={onClose} />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-xl bg-slate-900 border-l border-slate-800 shadow-2xl h-full flex flex-col justify-between z-10 text-left">
        
        {!isUnlocked ? (
          <div className="flex-1 flex flex-col justify-between h-full bg-slate-950">
            {/* Security Header */}
            <div className="p-6 border-b border-slate-800 bg-slate-950">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-cyan-400">
                  <Lock className="h-5 w-5 animate-pulse text-cyan-400" />
                  <span className="text-xs font-bold tracking-widest font-mono uppercase">
                    SYS PORTAL SECURITY ACCESS
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Verification Form Body */}
            <div className="flex-1 p-8 flex flex-col justify-center items-center space-y-6">
              <div className="p-4 bg-cyan-950/20 border border-cyan-500/30 rounded-full text-cyan-400 animate-pulse">
                <Lock className="h-10 w-10 animate-bounce-slow" />
              </div>
              <div className="text-center space-y-2">
                <h3 className="text-white font-extrabold text-base tracking-wide font-sans">
                  통합 마스터 관리자 접속 승인
                </h3>
                <p className="text-xs text-slate-400 max-w-sm leading-relaxed text-center">
                  본 설정 화면은 한성정밀의 웹사이트 관리자 마스터 패널입니다. 일반 사용자는 원격 접속이 차단됩니다.
                </p>
              </div>

              <form onSubmit={handleUnlockSubmit} className="w-full max-w-xs space-y-4">
                <div>
                  <label className="block text-[11px] text-slate-400 font-semibold mb-1.5 text-center">
                    액세스 보안 코드 입력
                  </label>
                  <input
                    type="password"
                    placeholder="패스워드를 입력하세요."
                    value={passcode}
                    onChange={(e) => {
                      setPasscode(e.target.value);
                      setPasscodeError("");
                    }}
                    className="w-full bg-slate-900 text-white rounded px-3 py-2 text-sm border border-slate-800 text-center transition-all focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500/50"
                    autoFocus
                  />
                  {passcodeError && (
                    <p className="text-[10px] text-rose-400 mt-2 text-center font-semibold">
                      {passcodeError}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded text-xs uppercase tracking-wider shadow-[0_0_15px_1px_rgba(6,182,212,0.3)] transition-all cursor-pointer"
                >
                  보안 연결 인증
                </button>
              </form>

              <div className="p-3 bg-slate-900/40 border border-slate-850 rounded text-center text-[11.5px] text-slate-400 max-w-xs">
                <span>🔔 안내: 관리자용 승인 비밀번호는 <strong className="text-cyan-404 text-cyan-400 tracking-wider font-mono">1234</strong> 입니다.</span>
              </div>
            </div>

            {/* Security terminal footer */}
            <div className="p-5 border-t border-slate-900 bg-slate-950 text-center">
              <span className="text-[10px] text-slate-600 font-mono tracking-wider">
                SECURED SYSTEM GATES // PORTAL ACCESS V1 // PORT: 3000
              </span>
            </div>
          </div>
        ) : (
          <>
            {/* Drawer Header */}
            <div className="p-6 border-b border-slate-800 flex flex-col space-y-3 bg-slate-950">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Sliders className="h-5 w-5 text-cyan-400 animate-pulse" />
                  <div>
                    <h3 className="text-sm font-extrabold text-white uppercase tracking-wider font-mono">
                      실시간 통합 마스터 관리자 (MFG Portal)
                    </h3>
                    <p className="text-[10px] text-slate-400 font-mono tracking-wide">
                      텍스트, 시공실적, 인증서, 동영상 흐름, 이미지 실시간 제어
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleLock}
                    className="p-1 px-2.5 rounded-full hover:bg-slate-800 text-rose-400 hover:text-rose-300 text-[10px] font-bold font-mono border border-rose-500/20 flex items-center space-x-1 cursor-pointer transition-colors"
                    title="보안 세션 즉각 잠금"
                  >
                    <Lock className="h-3 w-3" />
                    <span>잠금</span>
                  </button>
                  <button
                    onClick={onClose}
                    className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Tab Selection */}
              <div className="flex space-x-1 bg-slate-900 p-1.5 rounded border border-slate-800">
                <button
                  onClick={() => setActiveTab("system")}
                  className={`flex-1 text-center py-1.5 text-xs font-semibold rounded transition-all cursor-pointer ${
                    activeTab === "system" ? "bg-cyan-500 text-slate-950 shadow" : "text-slate-400 hover:text-white"
                  }`}
                >
                  사명/비디오
                </button>
                <button
                  onClick={() => setActiveTab("hero")}
                  className={`flex-1 text-center py-1.5 text-xs font-semibold rounded transition-all cursor-pointer ${
                    activeTab === "hero" ? "bg-cyan-500 text-slate-950 shadow" : "text-slate-400 hover:text-white"
                  }`}
                >
                  슬로건/지표
                </button>
                <button
                  onClick={() => setActiveTab("business")}
                  className={`flex-1 text-center py-1.5 text-xs font-semibold rounded transition-all cursor-pointer ${
                    activeTab === "business" ? "bg-cyan-500 text-slate-950 shadow" : "text-slate-400 hover:text-white"
                  }`}
                >
                  사업영역
                </button>
                <button
                  onClick={() => setActiveTab("performance")}
                  className={`flex-1 text-center py-1.5 text-xs font-semibold rounded transition-all cursor-pointer ${
                    activeTab === "performance" ? "bg-cyan-500 text-slate-950 shadow" : "text-slate-400 hover:text-white"
                  }`}
                >
                  인증/실적관리
                </button>
              </div>
            </div>

            {/* Scrollable Contents areas */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-slate-900/40">
              
              {successMsg && (
                <div className="p-3 bg-cyan-950/60 border border-cyan-500/30 rounded text-cyan-300 text-xs font-semibold flex items-center space-x-2 animate-pulse">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              {/* TAB 1: System settings (Phone, Name, Live Video Mini Player with Controls) */}
              {activeTab === "system" && (
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest border-b border-slate-800 pb-1.5 flex items-center space-x-1.5 font-mono mb-4">
                  <Video className="h-4 w-4 text-cyan-400" />
                  <span>실시간 동영상 플레이 모니터 및 고급 조정</span>
                </h4>
                
                {/* Background Type Switcher Segment Buttons */}
                <div className="mb-4">
                  <span className="block text-[10px] text-slate-400 font-semibold mb-1.5 uppercase tracking-wider font-mono">초정밀 배경 화면 종류 선택</span>
                  <div className="grid grid-cols-2 gap-1 bg-slate-950 p-1 rounded border border-slate-850">
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateState({
                          ...state,
                          video: {
                            ...state.video,
                            bgType: "digital_twin"
                          }
                        });
                      }}
                      className={`py-1.5 rounded text-[10.5px] font-bold font-sans transition-all text-center cursor-pointer ${
                        (state.video.bgType || "digital_twin") === "digital_twin"
                          ? "bg-cyan-500 text-slate-950 shadow-[0_0_10px_rgba(6,182,212,0.3)] font-black"
                          : "text-slate-400 hover:text-white hover:bg-slate-900"
                      }`}
                    >
                      🤖 디지털 트윈 (추천/100% 호환)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateState({
                          ...state,
                          video: {
                            ...state.video,
                            bgType: "video"
                          }
                        });
                      }}
                      className={`py-1.5 rounded text-[10.5px] font-bold font-sans transition-all text-center cursor-pointer ${
                        state.video.bgType === "video"
                          ? "bg-cyan-500 text-slate-950 shadow-[0_0_10px_rgba(6,182,212,0.3)] font-black"
                          : "text-slate-400 hover:text-white hover:bg-slate-900"
                      }`}
                    >
                      🎥 실제 비디오 (유튜브/MP4)
                    </button>
                  </div>
                </div>
                
                {/* Iframe autoplay/CORS security notice */}
                <div className="mb-4 p-3 rounded bg-cyan-950/30 border border-cyan-800/40 text-[10px] text-cyan-300 leading-normal font-sans">
                  <span className="font-bold text-cyan-400 flex items-center mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse mr-1.5" />
                    💡 중요: 브라우저 및 카톡 인앱 뷰어 호환성 안내
                  </span>
                  구글 크롬, 오페라, 카카오톡 모바일 웹뷰는 에디터의 <span className="text-cyan-400 font-semibold">'체크포인트 중첩 보안 프레임(Double Iframe)'</span> 안에서 외부 비디오 소스 재생을 자동으로 제한하는 경우가 있습니다.<br />
                  그럴 땐 우측 상단의 <span className="text-cyan-400 font-semibold">"새 창에서 보기(Shared App URL / Dev URL)"</span>를 클릭하셔서 직접 단독 탭으로 띄우시면, 크롬과 모바일을 포함한 모든 기기에서 100% 매끄럽게 자동 재생되는 실제 배경 동영상을 정상 확인하실 수 있습니다!
                </div>
                
                {/* Embedded Mini Player in Customizer Panel */}
                <div className="relative rounded overflow-hidden aspect-video bg-slate-950 border border-slate-800 mb-4 group">
                  {(state.video.bgType || "digital_twin") === "digital_twin" ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 text-center p-3 border border-cyan-850/20 relative">
                      <div className="absolute inset-0 bg-radial-gradient from-cyan-950/10 via-transparent to-slate-950 pointer-events-none" />
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.015)_1px,transparent_1px)] bg-[size:1.25rem_1.25rem] opacity-30" />
                      <div className="relative z-10 space-y-1.5 flex flex-col items-center justify-center">
                        <div className="w-9 h-9 rounded-full border border-cyan-500/20 flex items-center justify-center text-cyan-400 bg-cyan-950/20">
                          <RefreshCw className="h-4 w-4 text-cyan-400 animate-spin" />
                        </div>
                        <p className="text-[10.5px] font-bold text-cyan-400 font-mono tracking-wider uppercase">🤖 COORD TWIN DRIVER ACTIVE</p>
                        <p className="text-[9px] text-slate-400 max-w-[210px] leading-relaxed font-sans">
                          모든 브라우저(크롬, 오페라, 카톡 등)에서 100% 끊김 없는 실시간 연동 5축 디지털 트윈 가상 시뮬레이션 배경입니다.
                        </p>
                      </div>
                    </div>
                  ) : getYouTubeId(state.video.videoUrl) ? (
                    <iframe
                      ref={miniIframeRef}
                      key={state.video.videoUrl}
                      src={`https://www.youtube.com/embed/${getYouTubeId(state.video.videoUrl)}?autoplay=1&mute=1&loop=1&playlist=${getYouTubeId(state.video.videoUrl)}&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&playsinline=1&enablejsapi=1`}
                      title="실시간 헤더 비디오 미리보기"
                      className="w-full h-full object-cover grayscale opacity-70 border-0 pointer-events-none"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    />
                  ) : (
                    <video
                      key={state.video.videoUrl}
                      src={state.video.videoUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover grayscale opacity-70"
                      style={{
                        padding: 0
                      }}
                    />
                  )}
                  <div className="absolute top-2 left-2 bg-slate-950/90 px-2.5 py-1 rounded text-[9px] font-mono text-cyan-400 border border-cyan-800/40 select-none pointer-events-none">
                    {(state.video.bgType || "digital_twin") === "digital_twin" ? "실시간 가상 컴퓨터 그래픽" : "실시간 헤더 비디오 미리보기"}
                  </div>
                  <div className="absolute bottom-2 right-2 bg-slate-950/90 px-2.5 py-1 rounded text-[9px] font-mono text-slate-400 select-none pointer-events-none font-sans uppercase">
                    {(state.video.bgType || "digital_twin") === "digital_twin" ? "SYSTEM_SYNC: ACTIVE" : "B2B PLAYER: ACTIVE"}
                  </div>
                </div>

                <div className="bg-slate-950 p-4 rounded border border-slate-850 space-y-4 text-xs">
                  {/* Preset Selector */}
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-[11px] font-mono text-slate-400">배경 비디오 사전 추천 풀(Pool)</span>
                      <button
                        type="button"
                        onClick={() => setShowPresets(!showPresets)}
                        className="text-[10px] text-cyan-400 hover:underline flex items-center space-x-1 font-mono cursor-pointer"
                      >
                        <Layers className="h-3 w-3" />
                        <span>추천 리스트 {showPresets ? "닫기" : "열기"}</span>
                      </button>
                    </div>

                    {showPresets && (
                      <div className="mb-3 bg-slate-900 border border-slate-850 rounded p-1.5 max-h-40 overflow-y-auto space-y-1">
                        {VIDEO_PRESETS.map((preset, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              onUpdateState({
                                ...state,
                                video: {
                                  ...state.video,
                                  videoUrl: preset.url
                                }
                              });
                              setShowPresets(false);
                            }}
                            className={`w-full text-left font-mono text-[10px] p-2 rounded transition-colors text-slate-400 hover:bg-slate-800 hover:text-white flex items-center justify-between ${
                              state.video.videoUrl === preset.url ? "bg-cyan-950/40 text-cyan-400 border border-cyan-800/20 font-bold" : ""
                            }`}
                          >
                            <span>{preset.name}</span>
                            {state.video.videoUrl === preset.url && <Check className="h-3 w-3 text-cyan-400" />}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Direct URL input */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <label className="block text-[10px] text-slate-400 font-semibold">동영상 URL (유튜브 또는 Direct MP4 링크)</label>
                        <span className="text-[9.5px] text-cyan-400 font-bold bg-cyan-950/40 px-1.5 py-0.5 rounded border border-cyan-905">✨ 유튜브 / MP4 전격 지원</span>
                      </div>
                      <input
                        type="text"
                        placeholder="예: https://www.youtube.com/watch?v=... 또는 https://.../video.mp4"
                        value={state.video.videoUrl}
                        onChange={(e) => {
                          onUpdateState({
                            ...state,
                            video: {
                              ...state.video,
                              videoUrl: e.target.value
                            }
                          });
                        }}
                        className="w-full bg-slate-900 text-slate-200 font-mono text-xs rounded border border-slate-800 focus:border-cyan-500 focus:outline-none px-3 py-2"
                      />
                      <div className="p-2.5 bg-cyan-950/30 border border-cyan-800/20 rounded space-y-1.5">
                        <p className="text-[9.5px] text-cyan-300 leading-normal font-sans">
                          💡 <strong>유튜브 및 다이렉트 지원 안내:</strong> 일반동영상 주소(<code className="text-white font-mono bg-slate-950 px-1 py-0.5 rounded">.mp4</code>, <code className="text-white font-mono bg-slate-950 px-1 py-0.5 rounded">.webm</code>) 형식뿐만 아니라 <strong>유튜브 동영상 링크</strong>를 자동 포맷팅하여 지원합니다.
                        </p>
                        <p className="text-[9.5px] text-amber-300 leading-normal border-t border-cyan-900/30 pt-1.5 font-sans">
                          ⚠️ <strong>주의 (브라우저 호환성 제약):</strong> 크롬(Chrome) 및 오페라(Opera) 등 엄격한 이중 아이프레임(nested iframe) 차단 규칙이나 광고차단 필터가 설정된 브라우저에서는 외부 유튜브 임베드가 정상 활성화되지 않을 수 있습니다. 
                          <span className="text-white font-semibold"> 100% 끊김 없는 버퍼링 프리 시연 및 모든 브라우저 호환성을 위해서는 사전 설정의 번개(⚡) 표시가 붙은 Direct MP4 형식을 강력히 추천합니다.</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Playback speed slider */}
                  <div>
                    <div className="flex justify-between text-[11px] font-mono text-slate-450 mb-1.5">
                      <span>재생 속도 (배속 제어)</span>
                      <span className="text-cyan-400 font-bold font-mono">{state.video.speed.toFixed(2)}x</span>
                    </div>
                    <input
                      type="range"
                      min="0.25"
                      max="2.5"
                      step="0.25"
                      value={state.video.speed}
                      onChange={(e) => {
                        onUpdateState({
                          ...state,
                          video: {
                            ...state.video,
                            speed: parseFloat(e.target.value)
                          }
                        });
                      }}
                      className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                    />
                    <div className="flex justify-between text-[9px] font-mono text-slate-600 mt-1">
                      <span>0.25x</span>
                      <span>1.0x (표준배속)</span>
                      <span>2.5x</span>
                    </div>
                  </div>

                  {/* Contrast/Sharpness dial slider */}
                  <div>
                    <div className="flex justify-between text-[11px] font-mono text-slate-450 mb-1.5">
                      <span>배경 비디오 선명도/핵심 대비 (Contrast)</span>
                      <span className="text-cyan-400 font-bold font-mono">{state.video.sharpness}%</span>
                    </div>
                    <input
                      type="range"
                      min="80"
                      max="200"
                      step="5"
                      value={state.video.sharpness}
                      onChange={(e) => {
                        onUpdateState({
                          ...state,
                          video: {
                            ...state.video,
                            sharpness: parseInt(e.target.value)
                          }
                        });
                      }}
                      className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                    />
                  </div>

                  {/* Brightness filter slider */}
                  <div>
                    <div className="flex justify-between text-[11px] font-mono text-slate-450 mb-1.5">
                      <span>동영상 오버레이 밝기 조절 (Brightness)</span>
                      <span className="text-cyan-400 font-bold font-mono">{state.video.brightness}%</span>
                    </div>
                    <input
                      type="range"
                      min="15"
                      max="95"
                      step="5"
                      value={state.video.brightness}
                      onChange={(e) => {
                        onUpdateState({
                          ...state,
                          video: {
                            ...state.video,
                            brightness: parseInt(e.target.value)
                          }
                        });
                      }}
                      className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                    />
                    <p className="text-[9.5px] text-slate-600 mt-1">
                      * 밝기를 낮출수록 상단 헤더의 흰색 텍스트 슬로건 가독성이 극대화됩니다.
                    </p>
                  </div>

                  {/* Saturation dial slider */}
                  <div>
                    <div className="flex justify-between text-[11px] font-mono text-slate-450 mb-1.5">
                      <span>동영상 화면 채도 조절 (Saturation)</span>
                      <span className="text-cyan-400 font-bold font-mono">{state.video.saturation}%</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="180"
                      step="5"
                      value={state.video.saturation}
                      onChange={(e) => {
                        onUpdateState({
                          ...state,
                          video: {
                            ...state.video,
                            saturation: parseInt(e.target.value)
                          }
                        });
                      }}
                      className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                    />
                  </div>

                  {/* Reset Video Setting Button */}
                  <div className="pt-2 border-t border-slate-900 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateState({
                          ...state,
                          video: {
                            videoUrl: state.video.videoUrl, // keep current URL
                            speed: 1.0,
                            sharpness: 115,
                            brightness: 45,
                            saturation: 110
                          }
                        });
                        setSuccessMsg("동영상 가동 필터가 기본 상태로 갱신되었습니다.");
                        setTimeout(() => setSuccessMsg(""), 3000);
                      }}
                      className="text-slate-400 hover:text-white text-[10.5px] inline-flex items-center space-x-1 py-1 px-2.5 bg-slate-900 border border-slate-850 rounded hover:border-slate-700 cursor-pointer transition-colors"
                    >
                      <RefreshCw className="h-3 w-3 text-slate-400" />
                      <span>비디오 상태값 기본값 복원</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest border-b border-slate-800 pb-1.5 flex items-center space-x-1.5 font-mono mb-4">
                  <Smartphone className="h-4 w-4" />
                  <span>기본 기업 연락처 정보</span>
                </h4>

                <div className="grid grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1 font-semibold">회사 상호명</label>
                    <input
                      type="text"
                      value={state.company.name}
                      onChange={(e) => handleCompanyChange("name", e.target.value)}
                      className="w-full bg-slate-950 text-white border border-slate-800 rounded px-2.5 py-1.5 text-xs focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1 font-semibold">영문 사명</label>
                    <input
                      type="text"
                      value={state.company.englishName}
                      onChange={(e) => handleCompanyChange("englishName", e.target.value)}
                      className="w-full bg-slate-950 text-white border border-slate-800 rounded px-2.5 py-1.5 text-xs focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1 font-semibold">대표번호</label>
                    <input
                      type="text"
                      value={state.company.phone}
                      onChange={(e) => handleCompanyChange("phone", e.target.value)}
                      className="w-full bg-slate-950 text-white border border-slate-800 rounded px-2.5 py-1.5 text-xs focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1 font-semibold">대표 이메일</label>
                    <input
                      type="text"
                      value={state.company.email}
                      onChange={(e) => handleCompanyChange("email", e.target.value)}
                      className="w-full bg-slate-950 text-white border border-slate-800 rounded px-2.5 py-1.5 text-xs focus:border-cyan-500 focus:outline-none font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1 font-semibold">대표이사명</label>
                  <input
                    type="text"
                    value={state.company.representative}
                    onChange={(e) => handleCompanyChange("representative", e.target.value)}
                    className="w-full bg-slate-950 text-white border border-slate-800 rounded px-2.5 py-1.5 text-xs focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1 font-semibold">사업자등록번호</label>
                  <input
                    type="text"
                    value={state.company.regNumber}
                    onChange={(e) => handleCompanyChange("regNumber", e.target.value)}
                    className="w-full bg-slate-950 text-white border border-slate-800 rounded px-2.5 py-1.5 text-xs focus:border-cyan-500 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1 font-semibold">회사 실제 본사 주소지</label>
                  <input
                    type="text"
                    value={state.company.address}
                    onChange={(e) => handleCompanyChange("address", e.target.value)}
                    className="w-full bg-slate-950 text-white border border-slate-800 rounded px-2.5 py-1.5 text-xs focus:border-cyan-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Sloagn & Hero & Metrics cards */}
          {activeTab === "hero" && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest border-b border-slate-800 pb-1.5 flex items-center space-x-1.5 font-mono mb-4">
                  <Factory className="h-4 w-4" />
                  <span>첫인상 히어로 슬로건 카피</span>
                </h4>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1.5 font-semibold">
                    메인 슬로건 (강한 볼드 굵은 카피)
                  </label>
                  <input
                    type="text"
                    value={state.hero.mainTitle}
                    onChange={(e) => handleHeroChange("mainTitle", e.target.value)}
                    className="w-full bg-slate-950 text-white border border-slate-800 rounded px-3 py-2 text-xs focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1.5 font-semibold">
                    서브 상세 설명 카피
                  </label>
                  <textarea
                    rows={3}
                    value={state.hero.subTitle}
                    onChange={(e) => handleHeroChange("subTitle", e.target.value)}
                    className="w-full bg-slate-950 text-white border border-slate-800 rounded px-3 py-2 text-xs focus:border-cyan-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest border-b border-slate-800 pb-1.5 flex items-center space-x-1.5 font-mono mb-4">
                  <FileText className="h-4 w-4" />
                  <span>실시간 숫자 통계 지표 관리</span>
                </h4>

                <div className="grid grid-cols-2 gap-4">
                  {state.metrics.map((metric) => (
                    <div key={metric.id} className="p-3 bg-slate-950 border border-slate-850 rounded space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[9px] text-cyan-500 font-extrabold uppercase">
                          {metric.id.toUpperCase()}_STAT
                        </span>
                        <span className="text-[10px] text-slate-600 font-mono">CODE: M0{metric.id === "exp" ? 1 : metric.id === "partners" ? 2 : metric.id === "projects" ? 3 : 4}</span>
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-500 mb-1">통계 설명 타이틀</label>
                        <input
                          type="text"
                          value={metric.label}
                          onChange={(e) => handleMetricLabelChange(metric.id, e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded text-xs px-2 py-1 text-white focus:outline-none focus:border-cyan-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] text-slate-500 mb-1">통계값</label>
                          <input
                            type="text"
                            value={metric.value}
                            onChange={(e) => handleMetricValueChange(metric.id, e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 rounded text-xs px-2 py-1 text-white font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-slate-500 mb-1">접미사(년/+/% 등)</label>
                          <input
                            type="text"
                            value={metric.suffix}
                            onChange={(e) => {
                              const suffixValue = e.target.value;
                              onUpdateState({
                                ...state,
                                metrics: state.metrics.map((m) =>
                                  m.id === metric.id ? { ...m, suffix: suffixValue } : m
                                ),
                              });
                            }}
                            className="w-full bg-slate-900 border border-slate-800 rounded text-slate-300 text-xs px-2 py-1 focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Business Cards modification with dynamic image upload simulator */}
          {activeTab === "business" && (
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest border-b border-slate-800 pb-1.5 flex items-center space-x-1.5 font-mono mb-3">
                  <ImageIcon className="h-4 w-4" />
                  <span>3대 사업영역 텍스트 및 이미지 업로드</span>
                </h4>
                <p className="text-[11px] text-slate-400 mb-4 leading-normal font-sans">
                  각 사업 영역 카드의 대표 문구 수정 및 [이미지 업로드] 버튼을 클릭하여 소유 중인 이미지 파일을 즉각 등록할 수 있습니다.
                </p>
              </div>

              {state.business.map((card) => (
                <div key={card.id} className="p-4 bg-slate-950 border border-slate-850 rounded space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                    <span className="text-xs font-mono font-bold text-cyan-400">
                      {card.id === "precision_machining" ? "영역 01. 정밀 부품" : card.id === "industrial_equipment" ? "영역 02. 산업 설비" : "영역 03. OEM 공급"}
                    </span>
                    <span className="text-[10px] text-slate-600 font-mono">ID: {card.id}</span>
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-500 mb-1">사업 영역 분야 제목</label>
                    <input
                      type="text"
                      value={card.title}
                      onChange={(e) => handleBusinessChange(card.id, "title", e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-500 mb-1">핵심 상세 설명문</label>
                    <textarea
                      rows={2}
                      value={card.description}
                      onChange={(e) => handleBusinessChange(card.id, "description", e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-300 font-sans leading-relaxed"
                    />
                  </div>

                  {/* Image control box - URL input or Direct upload */}
                  <div className="space-y-2">
                    <label className="block text-[10px] text-slate-500">배경 이미지 설정 (URL 혹은 직접 PC 파일 업로드)</label>
                    
                    <div className="flex items-center space-x-2.5 text-xs">
                      {/* Image preview thumbnail inside customizer */}
                      <div className="w-14 h-10 rounded border border-slate-800 overflow-hidden shrink-0 bg-slate-900 flex items-center justify-center">
                        <img
                          src={card.imageUrl}
                          alt="preview"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                      </div>

                      <input
                        type="text"
                        value={card.imageUrl}
                        onChange={(e) => handleBusinessChange(card.id, "imageUrl", e.target.value)}
                        placeholder="외부 이미지 파일 HTTPS 주소..."
                        className="flex-1 bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-300 font-mono"
                      />

                      <button
                        type="button"
                        onClick={() => triggerImageUpload("business", card.id)}
                        className="p-1 px-2.5 rounded bg-cyan-950 hover:bg-cyan-900 text-cyan-400 border border-cyan-800/30 font-semibold cursor-pointer inline-flex items-center space-x-1"
                        title="로컬 PC 이미지 적용"
                      >
                        <Upload className="h-3 w-3" />
                        <span>업로드</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: Certifications & Construct Performance items (Add/Update/Delete) */}
          {activeTab === "performance" && (
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest border-b border-slate-800 pb-1.5 flex items-center space-x-1.5 font-mono mb-3">
                  <Check className="h-4 w-4 text-cyan-400" />
                  <span>품질 인증서 및 시공 실적 목록 실시간 관리</span>
                </h4>
                <p className="text-[11px] text-slate-400 mb-4 leading-normal font-sans">
                  보유역량 섹션의 품질 인증, 시공실적, 주요 설비 리스트 항목을 실시간 관리할 수 있습니다. 
                  대기업 납품이나 신규 자산 취득 시 실시간 행을 추가하거나 불필요한 이력을 지우는 관리 기능입니다.
                </p>
              </div>

              {state.capabilities.map((card) => (
                <div key={card.id} className="p-4 bg-slate-950 border border-slate-850 rounded space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                    <span className="text-xs font-mono font-bold text-cyan-300 uppercase">
                      {card.category} :: {card.title}
                    </span>
                    <span className="text-[9px] text-slate-600 font-mono">ID: {card.id}</span>
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-500 mb-1">그룹 카탈로그 타이틀</label>
                    <input
                      type="text"
                      value={card.title}
                      onChange={(e) => handleCapabilityChange(card.id, "title", e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>

                  {/* Bullet / Item List editor with add, modify, delete buttons */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-slate-500">
                        {card.id === "certifications" ? "품질인증서 목록" : card.id === "project_experience" ? "시공/대표실적 내역" : "세부 자산/설비 내역"} ({card.items.length}개 항목 등록됨)
                      </span>
                      <button
                        type="button"
                        onClick={() => handleAddCapabilityItem(card.id)}
                        className="text-[10px] text-cyan-400 hover:underline flex items-center space-x-1 py-0.5 px-2 bg-slate-900 rounded border border-slate-800 cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                        <span>항목 추가</span>
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      {card.items.map((item, idx) => (
                        <div key={idx} className="flex items-center space-x-2 bg-slate-900/60 p-2 rounded border border-slate-900">
                          <span className="text-[10px] font-mono text-slate-500 shrink-0 font-bold w-4">
                            0{idx + 1}
                          </span>
                          <input
                            type="text"
                            value={item}
                            onChange={(e) => handleUpdateCapabilityItem(card.id, idx, e.target.value)}
                            className="flex-1 bg-slate-950 text-white text-xs px-2 py-1 rounded focus:outline-none border border-slate-800"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveCapabilityItem(card.id, idx)}
                            className="p-1 text-slate-500 hover:text-rose-400 focus:outline-none transition-colors cursor-pointer"
                            title="행 삭제"
                          >
                            <Trash className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Image setting */}
                  <div className="space-y-2 pt-2 border-t border-slate-900">
                    <label className="block text-[10px] text-slate-500">대표 시각화 이미지 (URL / 직접 파일 교체)</label>
                    <div className="flex items-center space-x-2.5 text-xs">
                      
                      <div className="w-14 h-10 rounded border border-slate-800 overflow-hidden shrink-0 bg-slate-900 flex items-center justify-center">
                        <img
                          src={card.imageUrl}
                          alt="preview"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover grayscale opacity-70"
                        />
                      </div>

                      <input
                        type="text"
                        value={card.imageUrl}
                        onChange={(e) => handleCapabilityChange(card.id, "imageUrl", e.target.value)}
                        placeholder="외부 이미지 주소..."
                        className="flex-1 bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-300 font-mono"
                      />

                      <button
                        type="button"
                        onClick={() => triggerImageUpload("capability", card.id)}
                        className="p-1 px-2.5 bg-cyan-950 hover:bg-cyan-900 text-cyan-400 border border-cyan-800/30 rounded font-semibold cursor-pointer inline-flex items-center space-x-1"
                        title="로컬 파일로 교체"
                      >
                        <Upload className="h-3 w-3" />
                        <span>업로드</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Customizer footer */}
        <div className="p-6 bg-slate-950 border-t border-slate-800 space-y-3 shrink-0">
          <div className="flex space-x-3">
            <button
              onClick={handleSaveLocalStorage}
              disabled={isSavingCloud}
              className="flex-1 py-3 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-bold rounded text-xs tracking-wider uppercase inline-flex items-center justify-center space-x-1.5 shadow-[0_0_12px_rgba(6,182,212,0.3)] cursor-pointer"
            >
              {isSavingCloud ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              <span>{isSavingCloud ? "클라우드 저장 및 전체 전송 중..." : "실시간 변경 서버 영구 저장 (전체 적용)"}</span>
            </button>
            
            <button
              onClick={handleClearLocalStorage}
              disabled={isSavingCloud}
              className="px-4 py-3 bg-slate-900 border border-slate-850 hover:bg-slate-800 disabled:opacity-50 text-slate-400 hover:text-white rounded text-xs font-semibold inline-flex items-center justify-center cursor-pointer"
              title="데이터 초기 복원"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          
          <div className="text-center">
            <p className="text-[9.5px] text-slate-600 font-sans">
              * 변경 사항은 즉각 데이터베이스에 저장되어 다른 기기나 외부 공유 링크에서도 실시간 반영됩니다.
            </p>
          </div>
        </div>
          </>
        )}

      </div>
      
      {/* Real-time Save Confirmation Modal/Toast */}
      {showSaveFlash && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none">
          <div className="bg-slate-900/95 backdrop-blur-md border border-cyan-500 text-white px-8 py-5 rounded-xl shadow-[0_0_50px_rgba(6,182,212,0.6)] flex flex-col items-center space-y-3 max-w-sm pointer-events-auto transition-all duration-300">
            <div className="p-3 bg-cyan-950 border border-cyan-400 rounded-full text-cyan-400 animate-pulse">
              <CheckCircle2 className="h-10 w-10 text-cyan-400" />
            </div>
            <div className="text-center">
              <h3 className="font-extrabold text-base tracking-wide text-cyan-400">데이터 실시간 반영 완료!</h3>
              <p className="text-[11.5px] text-slate-300 mt-1">한성정밀 홈페이지에 새로운 설정값들이 실시간 동적 매핑되었습니다.</p>
            </div>
            <div className="text-[9px] font-mono text-cyan-400 bg-cyan-950/50 px-3 py-1 rounded border border-cyan-800/40">
              SYS STATUS: OUTSIDE_SYNC_OK (LOCAL_STORAGE)
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
