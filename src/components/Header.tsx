import React, { useState, useEffect } from "react";
import { Menu, X, Factory, Settings, Lock } from "lucide-react";
import { CompanyInfo } from "../types";

interface HeaderProps {
  company: CompanyInfo;
  onOpenCustomizer: () => void;
}

export default function Header({ company, onOpenCustomizer }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-slate-950/90 backdrop-blur-md border-b border-slate-800/85 py-3 shadow-lg"
          : "bg-gradient-to-b from-slate-950/80 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand Brand Accent */}
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Factory className="h-6 w-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-baseline space-x-1.5">
                <span className="font-sans font-extrabold text-xl tracking-tight text-white">
                  {company.name}
                </span>
                <span className="hidden sm:inline text-[9px] font-mono tracking-widest text-cyan-400 uppercase font-semibold">
                  HQ MFG
                </span>
              </div>
              <p className="text-[10px] font-mono tracking-wider text-slate-400 uppercase hidden sm:block">
                {company.englishName}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#intro"
              onClick={(e) => handleNavClick(e, "intro")}
              className="text-sm font-medium tracking-wide text-slate-300 hover:text-cyan-400 transition-colors"
            >
              회사소개
            </a>
            <a
              href="#business"
              onClick={(e) => handleNavClick(e, "business")}
              className="text-sm font-medium tracking-wide text-slate-300 hover:text-cyan-400 transition-colors"
            >
              사업영역
            </a>
            <a
              href="#capabilities"
              onClick={(e) => handleNavClick(e, "capabilities")}
              className="text-sm font-medium tracking-wide text-slate-300 hover:text-cyan-400 transition-colors"
            >
              실적/역량
            </a>
            <button
              onClick={() => {
                const element = document.getElementById("inquiry");
                if (element) {
                  const offset = 80;
                  const bodyRect = document.body.getBoundingClientRect().top;
                  const elementRect = element.getBoundingClientRect().top;
                  const elementPosition = elementRect - bodyRect;
                  const offsetPosition = elementPosition - offset;
                  window.scrollTo({ top: offsetPosition, behavior: "smooth" });
                }
              }}
              className="text-sm font-medium tracking-wide text-slate-300 hover:text-cyan-400 transition-colors text-left"
            >
              문의하기
            </button>
          </nav>

          {/* Right Controls Customizer Trigger  */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={onOpenCustomizer}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider font-mono bg-cyan-950/40 hover:bg-cyan-900/60 text-cyan-400 border border-cyan-500/30 transition-all cursor-pointer"
            >
              <Settings className="h-3.5 w-3.5 animate-spin-slow" />
              <span>실시간 관리자</span>
            </button>
            <button
              onClick={() => {
                const element = document.getElementById("inquiry");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-4.5 py-2 rounded font-semibold text-xs tracking-wider uppercase transition-all shadow-[0_0_15px_1px_rgba(6,182,212,0.3)] hover:shadow-[0_0_20px_4px_rgba(6,182,212,0.5)] cursor-pointer"
            >
              견적 제안요청
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={onOpenCustomizer}
              className="p-1.5 rounded bg-slate-900 text-cyan-400 border border-slate-800"
              title="관리자 설정"
            >
              <Settings className="h-4.5 w-4.5" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none transition-colors border border-slate-800/40"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-950/95 border-b border-slate-850 px-4 pt-2 pb-6 space-y-3 shadow-2xl">
          <a
            href="#intro"
            onClick={(e) => handleNavClick(e, "intro")}
            className="block px-3 py-2.5 rounded text-base font-semibold text-slate-300 hover:text-white hover:bg-slate-900 transition-all border-l-2 border-transparent hover:border-cyan-400"
          >
            회사소개
          </a>
          <a
            href="#business"
            onClick={(e) => handleNavClick(e, "business")}
            className="block px-3 py-2.5 rounded text-base font-semibold text-slate-300 hover:text-white hover:bg-slate-900 transition-all border-l-2 border-transparent hover:border-cyan-400"
          >
            사업영역
          </a>
          <a
            href="#capabilities"
            onClick={(e) => handleNavClick(e, "capabilities")}
            className="block px-3 py-2.5 rounded text-base font-semibold text-slate-300 hover:text-white hover:bg-slate-900 transition-all border-l-2 border-transparent hover:border-cyan-400"
          >
            실적 및 보유역량
          </a>
          <a
            href="#inquiry"
            onClick={(e) => handleNavClick(e, "inquiry")}
            className="block px-3 py-2.5 rounded text-base font-semibold text-slate-300 hover:text-white hover:bg-slate-900 transition-all border-l-2 border-transparent hover:border-cyan-400"
          >
            고객문의 & 견적요청
          </a>
          <div className="pt-4 px-3 flex flex-col space-y-3">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenCustomizer();
              }}
              className="flex items-center justify-center space-x-2 w-full py-2.5 rounded text-sm font-mono tracking-wider bg-slate-900 text-cyan-400 border border-cyan-500/20"
            >
              <Settings className="w-4 h-4 animate-spin-slow" />
              <span>실시간 관리자 Customizer</span>
            </button>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                const el = document.getElementById("inquiry");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="block w-full text-center bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold py-2.5 rounded text-sm shadow-md"
            >
              견적 문의하기
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
