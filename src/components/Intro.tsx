import { MetricCard, CompanyInfo } from "../types";
import { ShieldCheck, Award, Briefcase, TrendingUp } from "lucide-react";
import { CLIENT_DATA } from "../data/clientData";

interface IntroProps {
  company: CompanyInfo;
  metrics: MetricCard[];
}

export default function Intro({ company, metrics }: IntroProps) {
  // Map icons based on metric ID
  const getMetricIcon = (id: string) => {
    switch (id) {
      case "exp":
        return <Award className="h-6 w-6 text-cyan-400" />;
      case "partners":
        return <TrendingUp className="h-6 w-6 text-cyan-400" />;
      case "projects":
        return <Briefcase className="h-6 w-6 text-cyan-400" />;
      case "quality":
        return <ShieldCheck className="h-6 w-6 text-cyan-400" />;
      default:
        return <Award className="h-6 w-6 text-cyan-400" />;
    }
  };

  const introData = CLIENT_DATA.intro || {
    heading: "회사소개",
    subHeadingHtml: "우리는 산업 현장에서 요구되는 <br />\n              <span class=\"text-cyan-400 underline decoration-cyan-400/30 underline-offset-8\">정밀도와 안정성</span>을 기준으로 제품을 생산합니다.",
    description1: "은 축적된 고도 제조 경험과 정밀 테크놀로지, 체계적인 글로벌 품질 관리 시스템을 구축하여 고객사의 생산 라인 가동 효율과 기술적 신뢰를 극대화하는 최적의 B2B 제조 협력 파트너입니다.",
    description2: "엄격한 공정 공차 설계, 철저한 전수 검사, 그리고 신속한 납기 대응 프로그램을 통하여 최상의 가공품과 기계 설비를 대기업 및 중견 제조 공장에 완벽하게 위탁 납품하고 있습니다. 지속 가능한 제조 생태계를 위해 앞장섭니다.",
    corePrinciplesTitle: "Core Principles",
    corePrinciples: []
  };

  return (
    <section id="intro" className="py-24 bg-slate-900 border-b border-slate-800 relative overflow-hidden">
      {/* Visual Accents & Industrial lines */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-10 bottom-0 w-80 h-80 bg-slate-800/20 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="border-l-4 border-cyan-500 pl-4 mb-16">
          <span className="font-mono text-xs font-bold tracking-widest text-cyan-400 uppercase">
            01. Corporate Outline
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-white font-sans mt-2">
            {introData.heading}
          </h2>
        </div>

        {/* Brand Mission & Summary Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-7">
            <h3 
              className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug"
              dangerouslySetInnerHTML={{ __html: introData.subHeadingHtml }}
            />
            
            <p className="mt-8 text-base text-slate-300 leading-relaxed max-w-2xl">
              <strong>{company.name}</strong>{introData.description1}
            </p>
            
            <p className="mt-4 text-base text-slate-400 leading-relaxed max-w-2xl">
              {introData.description2}
            </p>
          </div>

          <div className="lg:col-span-5 bg-slate-950/60 rounded border border-slate-880 p-8 hover:border-cyan-500/20 transition-all shadow-xl">
            <span className="font-mono text-[10px] tracking-widest text-cyan-400 font-bold uppercase block mb-4">
              {introData.corePrinciplesTitle}
            </span>
            <div className="space-y-5">
              {introData.corePrinciples.map((principle, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 mt-1 mr-3 text-cyan-400 font-mono text-xs">
                    {principle.no}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white tracking-tight">{principle.title}</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-normal">{principle.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Metric Milestones Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric) => (
            <div
              key={metric.id}
              className="bg-slate-950/70 border border-slate-800/80 rounded p-6 hover:border-cyan-500/30 transition-all duration-300 relative group flex flex-col justify-between h-44 shadow-lg hover:shadow-[0_4px_20px_rgba(6,182,212,0.05)]"
            >
              <div className="flex justify-between items-start">
                <span className="font-mono text-xs text-slate-500">
                  {metric.id.toUpperCase()}_STAGE
                </span>
                <div className="p-1.5 rounded bg-slate-900 border border-slate-800 text-cyan-400 group-hover:bg-cyan-950/20 group-hover:border-cyan-800/40 transition-all">
                  {getMetricIcon(metric.id)}
                </div>
              </div>
              
              <div>
                <div className="flex items-baseline mb-1">
                  <span className="text-4xl font-extrabold tracking-tight text-white group-hover:text-cyan-400 transition-colors font-mono mr-1">
                    {metric.value}
                  </span>
                  <span className="text-lg font-bold text-cyan-400 font-sans">
                    {metric.suffix}
                  </span>
                </div>
                
                <h4 className="text-sm font-bold text-slate-200 tracking-tight">
                  {metric.label}
                </h4>
                <p className="text-xs text-slate-400 mt-1.5 leading-normal">
                  {metric.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
