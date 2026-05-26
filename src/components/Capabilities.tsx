import { useState } from "react";
import { CapabilityCard, CompanyInfo } from "../types";
import { Hammer, ShieldCheck, Truck, CheckCircle2, ChevronRight, FileText } from "lucide-react";

interface CapabilitiesProps {
  cards: CapabilityCard[];
  company: CompanyInfo; // Added company prop to make it fully dynamic
}

export default function Capabilities({ cards, company }: CapabilitiesProps) {
  const [activeTab, setActiveTab] = useState<string>("machinery");

  // Choose bullet icons based on which capability ID is chosen
  const getBulletIcon = (id: string) => {
    switch (id) {
      case "machinery":
        return <Hammer className="h-4 w-4 text-cyan-400 mr-2 flex-shrink-0 mt-0.5" />;
      case "certifications":
        return <ShieldCheck className="h-4 w-4 text-cyan-400 mr-2 flex-shrink-0 mt-0.5" />;
      case "supply_fields":
        return <Truck className="h-4 w-4 text-cyan-400 mr-2 flex-shrink-0 mt-0.5" />;
      case "project_experience":
        return <CheckCircle2 className="h-4 w-4 text-cyan-400 mr-2 flex-shrink-0 mt-0.5" />;
      default:
        return <ChevronRight className="h-4 w-4 text-cyan-400 mr-2 flex-shrink-0 mt-0.5" />;
    }
  };

  const activeCard = cards.find((c) => c.id === activeTab) || cards[0];

  return (
    <section id="capabilities" className="py-24 bg-slate-900 border-b border-slate-800 relative">
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-slate-800/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="border-l-4 border-cyan-500 pl-4 mb-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-bold tracking-widest text-cyan-400 uppercase">
              03. Performance & Assets
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-white font-sans mt-2">
              실적 및 보유역량
            </h2>
          </div>
          <div className="text-xs font-mono text-slate-500 hidden md:block">
            SECURITY LEVEL: CORPORATE CERTIFIED // VER.2.6
          </div>
        </div>

        {/* Brochure Layout - Layout Style Option */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Sidebar Menu / Document index cards style */}
          <div className="lg:col-span-4 flex flex-col justify-start space-y-3">
            <span className="font-mono text-[10px] tracking-widest text-slate-500 uppercase font-bold block mb-2 px-1">
              실적 및 보유 역량 목록
            </span>
            {cards.map((card, idx) => (
              <button
                key={card.id}
                onClick={() => setActiveTab(card.id)}
                className={`w-full text-left p-5 rounded border transition-all text-sm flex items-center justify-between group cursor-pointer ${
                  activeTab === card.id
                    ? "bg-slate-950/90 border-cyan-500 text-white shadow-lg shadow-cyan-500/5 translate-x-1"
                    : "bg-slate-950/40 border-slate-800/90 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-950/60"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className={`font-mono text-xs ${activeTab === card.id ? "text-cyan-400 font-bold" : "text-slate-500"}`}>
                    0{idx + 1}.
                  </span>
                  <span className="font-sans font-semibold tracking-wide">
                    {card.title}
                  </span>
                </div>
                <ChevronRight className={`h-4 w-4 transition-transform ${activeTab === card.id ? "text-cyan-400 translate-x-1" : "text-slate-600 group-hover:text-slate-400"}`} />
              </button>
            ))}

            {/* Quick specifications sheet block info */}
            <div className="bg-slate-950/50 rounded border border-slate-850 p-5 mt-4 space-y-3">
              <div className="flex items-center space-x-2 text-cyan-400/80 mb-1">
                <FileText className="h-4 w-4" />
                <span className="font-mono text-[10px] font-extrabold tracking-wider uppercase">
                  Technical Specifications
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                {company.name}은 매 분기 전사 보유 설비 및 자산 상태보고서를 감사 및 갱신하고 있습니다. 상세 스펙 및 설비 가동률 등은 영업팀을 통하여 문의 청구하실 수 있습니다.
              </p>
              <div className="text-[9px] font-mono text-slate-600 border-t border-slate-900 pt-2">
                LAST AUDITED: 2026.05 // DEPT: QUALITY ASSURANCE
              </div>
            </div>
          </div>

          {/* Right Active Card Brochure Preview */}
          <div className="lg:col-span-8 bg-slate-950/80 rounded border border-slate-800 p-6 sm:p-10 flex flex-col justify-between shadow-2xl relative">
            {/* Fine dotted frame outline to simulate manufacturing blueprints */}
            <div className="absolute inset-2 border border-dashed border-slate-800/30 rounded pointer-events-none" />

            <div className="relative">
              {/* Category & Badge */}
              <div className="flex items-center justify-between mb-8 border-b border-slate-900 pb-3">
                <span className="font-mono text-[10px] tracking-widest text-cyan-400 font-bold uppercase py-1 px-2.5 bg-cyan-950/50 border border-cyan-800/20 rounded">
                  {activeCard.category} DIRECTIVE
                </span>
                <span className="font-sans text-[11px] text-slate-500 font-semibold">
                  {company.englishName} Code-P0{cards.findIndex(c => c.id === activeCard.id) + 1}
                </span>
              </div>

              {/* Title & Description Grid layout */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start mb-8">
                <div className="md:col-span-3">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
                    {activeCard.title}
                  </h3>
                  <p className="text-sm text-slate-350 leading-relaxed mt-4">
                    {activeCard.description}
                  </p>
                </div>
                {/* Micro tech preview image */}
                <div className="md:col-span-2 h-36 rounded overflow-hidden border border-slate-800">
                  <img
                    src={activeCard.imageUrl}
                    alt={activeCard.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Bullet details in the blueprint catalog */}
              <div>
                <span className="font-mono text-[10px] tracking-widest text-cyan-400/80 font-bold uppercase block mb-4">
                  세부 인증 장비 내역 (Audit Specifications)
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeCard.items.map((bullet, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-slate-900 border border-slate-800 rounded flex items-start text-sm text-slate-300 hover:border-slate-700 hover:bg-slate-900/80 transition-all"
                    >
                      {getBulletIcon(activeCard.id)}
                      <span className="leading-snug">{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick footnote */}
            <div className="mt-8 pt-4 border-t border-slate-900 text-[11px] text-slate-500 font-mono flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
              <span>* 협력 가입 완료 건 및 현지 조율 사항 상시 최신 보증 관리 중.</span>
              <span className="text-cyan-500/80">SECURE SHELF INTEGRATED // [OK]</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
