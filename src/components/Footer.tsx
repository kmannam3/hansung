import { CompanyInfo } from "../types";
import { ShieldCheck, ArrowUp } from "lucide-react";
import { CLIENT_DATA } from "../data/clientData";

interface FooterProps {
  company: CompanyInfo;
}

export default function Footer({ company }: FooterProps) {
  
  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const footerData = CLIENT_DATA.footer || {
    description: "최고 정밀 오차 가공 기술력과 철저한 납기 협력으로, 글로벌 선도 기업들의 생산 공정 혁신을 리드하는 기업이 되겠습니다."
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 py-16 relative">
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-slate-900 pb-12 mb-12">
          
          {/* Logo brand */}
          <div className="md:col-span-5 space-y-4">
            <span className="font-sans font-extrabold text-xl tracking-tight text-white block">
              {company.name}
            </span>
            <span className="font-mono text-[9px] tracking-widest text-slate-500 uppercase block">
              {company.englishName}
            </span>
            <p className="text-xs text-slate-500 max-w-sm leading-relaxed font-sans">
              {footerData.description}
            </p>
          </div>

          {/* Quick legal guidelines */}
          <div className="md:col-span-4 space-y-2.5">
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-widest font-sans mb-3">
              Corporate Legal Rules
            </h4>
            <div className="flex items-center space-x-2 text-xs">
              <ShieldCheck className="h-4 w-4 text-cyan-500/80" />
              <button
                onClick={() => alert("개인정보처리방침 수집 동의 조항을 안전 검수 중입니다.")}
                className="hover:text-cyan-400 transition-colors cursor-pointer text-left font-sans"
              >
                개인정보처리방침
              </button>
            </div>
            <div className="flex items-center space-x-2 text-xs">
              <ShieldCheck className="h-4 w-4 text-slate-700" />
              <button
                onClick={() => alert("이용약관 조항 고시 완료.")}
                className="hover:text-cyan-400 transition-colors cursor-pointer text-left font-sans"
              >
                이용약관 및 고시규정
              </button>
            </div>
            <div className="flex items-center space-x-2 text-xs">
              <ShieldCheck className="h-4 w-4 text-slate-700" />
              <button
                onClick={() => alert(`본 도메인은 ${company.name} 신뢰 보증 보호 하에 격리 구동되고 있습니다.`)}
                className="hover:text-cyan-400 transition-colors cursor-pointer text-left font-sans"
              >
                이메일무단수집거부
              </button>
            </div>
          </div>

          {/* Scroll top */}
          <div className="md:col-span-3 flex md:justify-end items-start">
            <button
              onClick={handleScrollTop}
              className="p-3 rounded bg-slate-900 hover:bg-slate-850 border border-slate-800/80 text-slate-400 hover:text-white transition-all flex items-center space-x-2 text-xs font-semibold tracking-wider font-mono cursor-pointer"
              title="상단으로 이동"
            >
              <span>TOP OF THE PAGE</span>
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>

        </div>

        {/* Corporate Address Block */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs text-slate-500 font-sans leading-relaxed">
          <div>
            <span className="text-slate-650 font-semibold block mb-1">상호명:</span>
            <span className="text-slate-400">{company.name} ({company.englishName})</span>
          </div>
          <div>
            <span className="text-slate-650 font-semibold block mb-1">대표자명:</span>
            <span className="text-slate-400">{company.representative}</span>
          </div>
          <div>
            <span className="text-slate-650 font-semibold block mb-1">사업자등록번호:</span>
            <span className="text-slate-400 font-mono">{company.regNumber}</span>
          </div>
          <div>
            <span className="text-slate-650 font-semibold block mb-1">주소지 연락망:</span>
            <span className="text-slate-400">{company.address}</span>
          </div>
        </div>

        {/* Real Address Contact / Copyright block */}
        <div className="border-t border-slate-900 mt-12 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between text-[11px] text-slate-600 gap-4">
          <span>{company.copyright}</span>
          <span className="font-mono text-[9px] tracking-wider uppercase">
            Designed for {company.englishName} // Secure Certified Web Portal
          </span>
        </div>

      </div>
    </footer>
  );
}
