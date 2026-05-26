import React, { useEffect, useRef, useState } from "react";
import { SlidersHorizontal, Play, Pause, RefreshCw, Layers, Check, ExternalLink } from "lucide-react";
import { VideoConfig, HeroConfig } from "../types";
import { VIDEO_PRESETS } from "../config";

interface HeroProps {
  hero: HeroConfig;
  video: VideoConfig;
  onUpdateVideo: (updated: Partial<VideoConfig>) => void;
  onUpdateHero: (updated: Partial<HeroConfig>) => void;
}

export default function Hero({ hero, video, onUpdateVideo, onUpdateHero }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showPresets, setShowPresets] = useState(false);
  const [customUrl, setCustomUrl] = useState(video.videoUrl);
  const [isUrlApplied, setIsUrlApplied] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  // finalVideoUrl prioritizes video.videoUrl first and falls back to Cloudinary MP4 URL
  const finalVideoUrl =
    video.videoUrl?.trim() ||
    "https://res.cloudinary.com/dw5ce5zsh/video/upload/v1779473277/hero_ila4wr.mp4";

  // 유효한 http 주소인지 식별하여 비디오 파일 검증
  const isValidUrl =
    finalVideoUrl &&
    finalVideoUrl.startsWith("http") &&
    finalVideoUrl.includes(".mp4");

  // Reset states on URL change
  useEffect(() => {
    setVideoError(false);
    setVideoLoaded(false);
  }, [finalVideoUrl]);

  // Force play and inject autoplay attributes to bypass browser restrictions
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    // Explicitly inject muted, autoplay, loop and playsinline attributes to bypass strict browser block policies
    videoEl.muted = true;
    videoEl.defaultMuted = true;
    videoEl.autoplay = true;
    videoEl.loop = true;
    // @ts-ignore
    videoEl.playsInline = true;
    videoEl.playbackRate = video.speed;

    videoEl.setAttribute("muted", "");
    videoEl.setAttribute("autoplay", "");
    videoEl.setAttribute("loop", "");
    videoEl.setAttribute("playsinline", "true");
    videoEl.setAttribute("webkit-playsinline", "true");

    const playPromise = videoEl.play();
    if (playPromise !== undefined) {
      playPromise.catch(err => {
        console.log("Muted autoplay blocked by browser policy. Interactivity fallbacks active.", err);
      });
    }

    // Click, Touchstart, Scroll, and Mouse gestures to force video.play() smoothly in KakaoTalk & mobile browsers
    const handleUserGestureToPlay = () => {
      if (videoEl) {
        videoEl.muted = true;
        videoEl.play()
          .then(() => {
            removeGestureListeners();
          })
          .catch(playErr => {
            console.log("Force playback bypass failed:", playErr);
          });
      }
    };

    const removeGestureListeners = () => {
      window.removeEventListener("mousedown", handleUserGestureToPlay);
      window.removeEventListener("touchstart", handleUserGestureToPlay);
      window.removeEventListener("scroll", handleUserGestureToPlay);
      window.removeEventListener("click", handleUserGestureToPlay);
    };

    window.addEventListener("mousedown", handleUserGestureToPlay, { passive: true });
    window.addEventListener("touchstart", handleUserGestureToPlay, { passive: true });
    window.addEventListener("scroll", handleUserGestureToPlay, { passive: true });
    window.addEventListener("click", handleUserGestureToPlay, { passive: true });

    return () => {
      removeGestureListeners();
    };
  }, [video.speed, video.videoUrl, finalVideoUrl, videoError]);

  // Handle Play Pause
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(err => console.log("Video play prevented", err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleApplyUrl = () => {
    if (customUrl.trim()) {
      onUpdateVideo({ videoUrl: customUrl.trim() });
      setIsUrlApplied(true);
    }
  };

  const handleSelectPreset = (url: string) => {
    setCustomUrl(url);
    onUpdateVideo({ videoUrl: url });
    setIsUrlApplied(true);
    setShowPresets(false);
  };

  const resetVideoSettings = () => {
    onUpdateVideo({
      speed: 1.0,
      sharpness: 115,
      brightness: 45,
      saturation: 110
    });
  };

  const scrollToInquiry = () => {
    const el = document.getElementById("inquiry");
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const scrollToCapabilities = () => {
    const el = document.getElementById("capabilities");
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  // Build CSS filter string dynamically based on custom sharpness / contrast values
  const contrastValue = video.contrast !== undefined ? video.contrast : (video.sharpness !== undefined ? video.sharpness : 100);
  const brightnessValue = video.brightness;
  const saturationValue = video.saturation;
  const blurValue = video.blur !== undefined ? video.blur : 0;
  const hueValue = video.hue !== undefined ? video.hue : 0;

  const videoFilterStyle = {
    filter: `contrast(${contrastValue}%) brightness(${brightnessValue}%) saturate(${saturationValue}%) hue-rotate(${hueValue}deg) blur(${blurValue}px)`,
    transition: "filter 0.15s ease-out-quad"
  };

  return (
    <section id="hero" className="relative h-screen min-h-[700px] w-full flex items-center bg-slate-950 overflow-hidden pt-20">
      
      {/* 8. video 아래에는 fallback 그라데이션 배경을 깔아주세요. (z-0) */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 z-0" />

      {/* Absolute Dynamic Loading Guard Underlay & Background (z-[1]) */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        
        {/* 만일 자동 재생이 제한되거나 동영상 로딩 대기 상태일 때, 화면이 검은색이나 투명 상태로 멈추지 않도록
            초고속으로 즉시 마운트되는 멋진 하이테크 디지털 트윈 HUD (WebGL/Canvas) 백그라운드 레이어를 미리 실시간 렌더링해 둡니다. */}
        {/* 테스트 단계: 비디오 출력 확인을 위해 DigitalTwinCanvas를 렌더링하지 않습니다.
        <div className="absolute inset-0 opacity-40">
          <DigitalTwinCanvas filterStyle={videoFilterStyle} />
        </div>
        */}

        {/* 1. Digital Twin 전용 모드가 설정된 경우 디지털 HUD 단독 노출 */}
        {/* 테스트 단계: 비디오 출력 확인을 위해 DigitalTwinCanvas를 렌더링하지 않습니다.
        {video.bgType === "digital_twin" && (
          <div className="absolute inset-0 opacity-100">
            <DigitalTwinCanvas filterStyle={videoFilterStyle} />
          </div>
        )}
        */}

        {/* 2. 비디오 모드가 활성화되고 사용할 수 있는 비디오 URL이 있는 경우 표출 */}
        {video.bgType === "video" && isValidUrl && !videoError && (
          <div className="absolute inset-0 bg-transparent">
            <video
              ref={videoRef}
              key={finalVideoUrl}
              autoPlay
              loop
              muted
              playsInline
              controls={false}
              preload="auto"
              onLoadedData={() => {
                console.log("MP4 loaded");
                setVideoLoaded(true);
                setVideoError(false);
              }}
              onCanPlay={() => console.log("MP4 can play")}
              onPlaying={() => console.log("MP4 playing")}
              onError={(e) => {
                console.error("MP4 error", e);
                setVideoError(true);
                setVideoLoaded(false);
              }}
              style={videoFilterStyle}
              className="absolute inset-0 z-[5] w-full h-full object-cover opacity-100 block"
            >
              <source src={finalVideoUrl} type="video/mp4" />
            </video>
          </div>
        )}

        {/* 9. video 위에는 어두운 오버레이를 얹어주세요. */}
        <div className="absolute inset-0 bg-slate-950/10 pointer-events-none" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-slate-950/15 to-slate-950/80 pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      </div>

      {/* 화면 좌측 하단에 임시 디버그 표시 제거 */}

      {/* 9 & 10. 실질 메인 콘텐츠 레이어: 비디오 위에 선명하게 올라오도록 z-index(z-10) 철저 분리 */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-between h-[82%]">
        
        {/* Empty placeholder to push main copy lower for premium breathing space */}
        <div className="hidden lg:block h-6" />

        {/* Hero Branding Content */}
        <div className="max-w-3xl mt-12 lg:mt-0">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-cyan-950/70 border border-cyan-500/30 rounded text-cyan-400 mb-6 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-mono text-xs tracking-wider uppercase font-semibold">
              Premium Industrial Solutions
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-sans leading-tight">
            {hero.mainTitle}
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
            {hero.subTitle}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button
              onClick={scrollToInquiry}
              className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold tracking-wide rounded transition-all transform hover:-translate-y-0.5 text-center shadow-[0_0_20px_2px_rgba(6,182,212,0.4)] hover:shadow-[0_0_25px_6px_rgba(6,182,212,0.6)] cursor-pointer"
            >
              {hero.primaryBtnText}
            </button>
            <button
              onClick={scrollToCapabilities}
              className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold tracking-wide rounded border border-slate-700 hover:border-slate-550 transition-all text-center backdrop-blur-sm cursor-pointer"
            >
              {hero.secondaryBtnText}
            </button>
          </div>
        </div>

        {/* Padding spacer to replace the obsolete controller dashboard */}
        <div className="h-2 block" />

      </div>
    </section>
  );
}

// ==========================================
// CINEMATIC GEOMETRIC INDUSTRIAL DIGITAL TWIN HUD CANVAS
// ==========================================
function DigitalTwinCanvas({ filterStyle }: { filterStyle: React.CSSProperties }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const telemetryRef = useRef({
    x: 124.581,
    y: 442.109,
    z: -32.19,
    speed: 1540,
    tolerance: 0.0018,
    frame: 0
  });

  const [telemetryState, setTelemetryState] = useState({
    x: "124.581",
    y: "442.109",
    z: "-32.192",
    speed: "1542 RPM",
    tolerance: "0.0018 μm"
  });

  // Keep a scrolling ledger of G-Codes scrolling up on the screen
  const [gCodes, setGCodes] = useState<string[]>([
    "G90 G54 G00 X0 Y0 S1540 M03",
    "G43 H01 Z50. T01 M08",
    "G01 Z-5.0 F150. (CUT_START)",
    "X35.21 Y-45.18 F850.",
    "G02 X50.0 Y-12.5 R25.0",
    "G01 X124.58 Y442.11 Z-32.19"
  ]);

  // Manage physical mouse tracking overlay inside the canvas
  const mouseRef = useRef({ x: 0, y: 0, lerpX: 0, lerpY: 0, isActive: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.isActive = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.isActive = false;
    };

    window.addEventListener("resize", handleResize);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    const particleCount = 45;
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
    }> = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 1,
        alpha: Math.random() * 0.4 + 0.15
      });
    }

    let sweepY = 0;
    let sweepDir = 1;
    let vibrationIndex = 0;
    const pathHistory: {x: number, y: number}[] = [];

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep dark rich cinematic slate background representation
      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, width, height);

      // Smooth interpolation for interactive laser crosshair tracking
      if (mouseRef.current.isActive) {
        mouseRef.current.lerpX += (mouseRef.current.x - mouseRef.current.lerpX) * 0.06;
        mouseRef.current.lerpY += (mouseRef.current.y - mouseRef.current.lerpY) * 0.06;
      } else {
        // Slowly float back to a comfortable focal position in the right panel
        const targetX = width * 0.72;
        const targetY = height * 0.48;
        mouseRef.current.lerpX += (targetX - mouseRef.current.lerpX) * 0.02;
        mouseRef.current.lerpY += (targetY - mouseRef.current.lerpY) * 0.02;
      }

      // 1. Draw sleek tactical grid
      ctx.strokeStyle = "rgba(6, 182, 212, 0.015)";
      ctx.lineWidth = 1;
      const gridSize = 70;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const lX = mouseRef.current.lerpX;
      const lY = mouseRef.current.lerpY;

      // Realtime wireframe machining path calculation history tracker
      if (telemetryRef.current.frame % 3 === 0) {
        pathHistory.push({ x: lX, y: lY });
        if (pathHistory.length > 35) pathHistory.shift();
      }

      // Draw the virtual 5-axis mechanical track trace path in premium cyan glow
      if (pathHistory.length > 1) {
        ctx.strokeStyle = "rgba(6, 182, 212, 0.12)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(pathHistory[0].x, pathHistory[0].y);
        for (let idx = 1; idx < pathHistory.length; idx++) {
          ctx.lineTo(pathHistory[idx].x, pathHistory[idx].y);
        }
        ctx.stroke();
      }

      // 2. High-Tech Stacked 3D Rotating CNC Cylinder (Wireframe Simulation)
      const centerX = width * 0.72;
      const centerY = height * 0.48;
      const baseRadius = Math.min(width, height) * 0.22;
      const rTime = Date.now() * 0.00065;

      ctx.save();
      ctx.translate(centerX, centerY);

      // Stack 4 elliptical rings to simulate top, middle, and base slices of the virtual raw material
      const ringCount = 5;
      for (let i = 0; i < ringCount; i++) {
        const offsetMultiplier = (i - ringCount / 2) * 28;
        const radialScale = 1 - Math.abs(i - ringCount / 2) * 0.06;
        const ringRad = baseRadius * radialScale;
        
        ctx.save();
        ctx.translate(0, offsetMultiplier);
        ctx.rotate(rTime * 0.4 + (i * 0.15));

        // Draw ring boundary
        ctx.strokeStyle = i === 2 ? "rgba(6, 182, 212, 0.12)" : "rgba(6, 182, 212, 0.04)";
        ctx.lineWidth = i === 2 ? 1.5 : 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, ringRad, ringRad * 0.35, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Draw rotating alignment vectors inside the ring
        ctx.strokeStyle = "rgba(6, 182, 212, 0.07)";
        ctx.beginPath();
        ctx.moveTo(-ringRad, 0);
        ctx.lineTo(ringRad, 0);
        ctx.moveTo(0, -ringRad * 0.35);
        ctx.lineTo(0, ringRad * 0.35);
        ctx.stroke();

        // Floating node indicator along the perimeter
        const orbitAngle = rTime * (1.2 - i * 0.1);
        const dotX = Math.cos(orbitAngle) * ringRad;
        const dotY = Math.sin(orbitAngle) * ringRad * 0.35;
        ctx.fillStyle = "rgba(6, 182, 212, 0.55)";
        ctx.beginPath();
        ctx.arc(dotX, dotY, 2.8, 0, Math.PI * 2);
        ctx.fill();

        // Pulse wave outline on target focus ring
        if (i === 2) {
          const pulseScale = 1 + (Math.sin(Date.now() * 0.003) * 0.05);
          ctx.strokeStyle = "rgba(6, 182, 212, 0.06)";
          ctx.beginPath();
          ctx.ellipse(0, 0, ringRad * pulseScale, ringRad * 0.35 * pulseScale, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.restore();
      }

      // Outer caliper border
      ctx.strokeStyle = "rgba(6, 182, 212, 0.035)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius + 75, 0, Math.PI * 2);
      ctx.stroke();

      // Outer rotating caliper ticks
      ctx.save();
      ctx.rotate(-rTime * 0.1);
      ctx.strokeStyle = "rgba(6, 182, 212, 0.08)";
      ctx.setLineDash([3, 15]);
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius + 60, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      ctx.restore();

      // 3. Precision Laser Scanner Lines tracking the Lerped coord coordinate
      ctx.strokeStyle = "rgba(6, 182, 212, 0.065)";
      ctx.lineWidth = 0.8;
      // Crosshair laser horizontal
      ctx.beginPath();
      ctx.moveTo(0, lY);
      ctx.lineTo(width, lY);
      ctx.stroke();

      // Crosshair laser vertical
      ctx.beginPath();
      ctx.moveTo(lX, 0);
      ctx.lineTo(lX, height);
      ctx.stroke();

      // Mini-coordinate numerical indicator text tags floating near the local vector pointer
      ctx.fillStyle = "rgba(6, 182, 212, 0.65)";
      ctx.font = "9px 'JetBrains Mono', Courier, monospace";
      ctx.fillText(`SYS_X: ${lX.toFixed(1)}px`, lX + 12, lY - 15);
      ctx.fillText(`SYS_Y: ${lY.toFixed(1)}px`, lX + 12, lY - 4);

      // Micro target bracket circles
      ctx.strokeStyle = "rgba(6, 182, 212, 0.45)";
      ctx.beginPath();
      ctx.arc(lX, lY, 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "rgba(6, 182, 212, 0.15)";
      ctx.beginPath();
      ctx.arc(lX, lY, 15, 0, Math.PI * 2);
      ctx.stroke();

      // 4. Moving Scanner sweep beam
      sweepY += 0.85 * sweepDir;
      if (sweepY > height || sweepY < 0) {
        sweepDir *= -1;
      }
      const grad = ctx.createLinearGradient(0, sweepY - 5, 0, sweepY + 5);
      grad.addColorStop(0, "rgba(6, 182, 212, 0)");
      grad.addColorStop(0.5, "rgba(6, 182, 212, 0.06)");
      grad.addColorStop(1, "rgba(6, 182, 212, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, sweepY - 6, width, 12);

      // 5. Floating Ambient Nodes
      particles.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        p.x = Math.max(0, Math.min(width, p.x));
        p.y = Math.max(0, Math.min(height, p.y));

        ctx.fillStyle = `rgba(6, 182, 212, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        // Connect near nodes to form network web
        for (let j = index + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 135) {
            const ratio = (135 - dist) / 135;
            ctx.strokeStyle = `rgba(6, 182, 212, ${ratio * 0.06})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      // 6. Realtime Calibrator Spindle Vibration Graph (Bottom Right Section)
      vibrationIndex += 0.05;
      const graphW = 220;
      const graphH = 45;
      const graphX = width - graphW - 35;
      const graphY = height - graphH - 40;

      // Draw graph borders
      ctx.strokeStyle = "rgba(6, 182, 212, 0.08)";
      ctx.lineWidth = 1;
      ctx.strokeRect(graphX, graphY, graphW, graphH);

      ctx.fillStyle = "rgba(6, 182, 212, 0.015)";
      ctx.fillRect(graphX, graphY, graphW, graphH);

      // Draw real-time moving calibration wave lines
      ctx.strokeStyle = "rgba(6, 182, 212, 0.35)";
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      for (let i = 0; i < graphW; i++) {
        const sine1 = Math.sin(vibrationIndex + i * 0.08) * 12;
        const sine2 = Math.cos(vibrationIndex * 0.7 + i * 0.16) * 5;
        const noise = (Math.sin(vibrationIndex * 4.4 + i * 0.5) * 1.5) * (Math.random() * 0.5 + 0.3);
        const yVal = graphY + (graphH / 2) + sine1 + sine2 + noise;

        if (i === 0) {
          ctx.moveTo(graphX + i, yVal);
        } else {
          ctx.lineTo(graphX + i, yVal);
        }
      }
      ctx.stroke();

      // Draw telemetry title
      ctx.fillStyle = "rgba(6, 182, 212, 0.4)";
      ctx.font = "8px 'JetBrains Mono', Courier, monospace";
      ctx.fillText("5-AXIS STABILITY VIBRATION COUPLING (LIVE)", graphX, graphY - 6);
      ctx.fillText("-25μm", graphX + 3, graphY + 11);
      ctx.fillText("+25μm", graphX + 3, graphY + graphH - 4);

      // 7. Telemetry math simulation ticks
      telemetryRef.current.frame++;
      if (telemetryRef.current.frame % 30 === 0) {
        telemetryRef.current.x += (Math.random() - 0.5) * 0.08;
        telemetryRef.current.y += (Math.random() - 0.5) * 0.08;
        telemetryRef.current.z += (Math.random() - 0.5) * 0.015;
        telemetryRef.current.speed += Math.floor((Math.random() - 0.5) * 8);
        telemetryRef.current.tolerance += (Math.random() - 0.5) * 0.00008;

        if (telemetryRef.current.speed < 1510) telemetryRef.current.speed = 1530;
        if (telemetryRef.current.speed > 1580) telemetryRef.current.speed = 1555;
        if (telemetryRef.current.tolerance < 0.0012) telemetryRef.current.tolerance = 0.0016;
        if (telemetryRef.current.tolerance > 0.0022) telemetryRef.current.tolerance = 0.0018;

        setTelemetryState({
          x: telemetryRef.current.x.toFixed(3),
          y: telemetryRef.current.y.toFixed(3),
          z: telemetryRef.current.z.toFixed(3),
          speed: `${telemetryRef.current.speed} RPM`,
          tolerance: `${telemetryRef.current.tolerance.toFixed(4)} μm`
        });

        // Mutate and slide G-Codes automatically simulating CNC calculations
        setGCodes(prev => {
          const codes = [...prev];
          codes.shift();
          const nextLines = [
            `G01 X${(Math.random()*150 + 20).toFixed(2)} Y${(Math.random()*300 + 40).toFixed(2)} Z${(Math.random()*-40 - 5).toFixed(2)} F1480.`,
            `G03 X${(Math.random()*140 + 20).toFixed(2)} Y${(Math.random()*280 + 40).toFixed(2)} R${(Math.random()*30 + 10).toFixed(1)} F1200.`,
            `G01 X${(Math.random()*160 + 20).toFixed(2)} Z${(Math.random()*-35 - 5).toFixed(2)} M03`,
            `N${Math.floor(Math.random()*9000 + 1000)} G01 X124.5 Z-32.19 M08`,
            `M05 (SPINDLE RETRACT CALIBRATED)`
          ];
          codes.push(nextLines[Math.floor(Math.random() * nextLines.length)]);
          return codes;
        });
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full h-full bg-slate-1000 overflow-hidden text-cyan-500" style={filterStyle}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
      
      {/* HUD Telemetry Panel */}
      <div className="absolute bottom-8 left-8 font-mono text-[9px] text-cyan-500/25 space-y-1.5 uppercase pointer-events-none select-none hidden md:block leading-relaxed bg-slate-950/20 p-3 rounded border border-cyan-500/5 backdrop-blur-[1px]">
        <div className="flex items-center space-x-2 border-b border-cyan-500/10 pb-1 mb-1">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/50 animate-pulse" />
          <span className="font-semibold text-cyan-400/40">CALIBRATING DIGITAL TWIN</span>
        </div>
        <div>SYS: CNC_5AX_STEER_ON</div>
        <div>CAL: SN_HS_985202_B</div>
        <div>AXIS_X: <span className="text-cyan-400/40">{telemetryState.x} mm</span></div>
        <div>AXIS_Y: <span className="text-cyan-400/40">{telemetryState.y} mm</span></div>
        <div>AXIS_Z: <span className="text-cyan-400/40">{telemetryState.z} mm</span></div>
        <div>SPINDLE: <span className="text-cyan-400/40">{telemetryState.speed}</span></div>
        <div>TOL_DEV: <span className="text-cyan-400/40">{telemetryState.tolerance}</span></div>
        <div>FEED_RATE: 105.4% (AUTO)</div>
        <div className="border-t border-cyan-500/10 pt-1 mt-1 text-[8px] text-cyan-500/20">CTRL_LOCK: READY // LIVE FEED VERIFIED</div>
      </div>

      {/* Cyber G-Code Stream Visual Terminal Overlay */}
      <div className="absolute top-24 left-8 font-mono text-[9px] text-cyan-500/10 leading-relaxed uppercase pointer-events-none select-none hidden xl:block">
        <div className="border-b border-cyan-500/5 pb-1 mb-1 text-cyan-500/15 font-semibold flex items-center space-x-1.5">
          <span className="w-1 h-1 bg-cyan-500/30 rounded" />
          <span>G-CODE EXECUTION ENGINE LOG</span>
        </div>
        {gCodes.map((code, ind) => (
          <div key={ind} className={ind === gCodes.length - 1 ? "text-cyan-500/30 font-bold" : "opacity-40"}>
            &gt; {code}
          </div>
        ))}
      </div>

      <div className="absolute top-24 right-8 font-mono text-[9px] text-cyan-500/15 text-right uppercase pointer-events-none select-none hidden lg:block leading-relaxed">
        <div>HS_MFG_SYSTEM // VER 4.2.19</div>
        <div>SYSTEM STATUS: ONLINE</div>
        <div>INGRESS PORT: 3000</div>
        <div>VIRTUAL TWIN CALIBRATION</div>
      </div>
    </div>
  );
}
