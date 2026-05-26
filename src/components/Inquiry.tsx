import React, { useState } from "react";
import { Send, CheckCircle2, AlertTriangle, RefreshCw, Sparkles, Building2, User, Phone, Mail } from "lucide-react";
import { CompanyInfo } from "../types";
import { CLIENT_DATA } from "../data/clientData";

interface InquiryProps {
  company: CompanyInfo;
}

interface InquiryForm {
  name: string;
  companyName: string;
  phone: string;
  email: string;
  message: string;
  agreeConsent: boolean;
}

export default function Inquiry({ company }: InquiryProps) {
  const [form, setForm] = useState<InquiryForm>({
    name: "",
    companyName: "",
    phone: "",
    email: "",
    message: "",
    agreeConsent: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof InquiryForm, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submittalData, setSubmittalData] = useState<InquiryForm | null>(null);

  const validate = (): boolean => {
    const tempErrors: Partial<Record<keyof InquiryForm, string>> = {};
    if (!form.name.trim()) tempErrors.name = "성함을 입력해 주세요.";
    if (!form.companyName.trim()) tempErrors.companyName = "회사명 혹은 기관명을 입력해 주세요.";
    if (!form.phone.trim()) {
      tempErrors.phone = "연락처를 입력해 주세요.";
    } else if (!/^[0-9\-\s]{8,15}$/.test(form.phone)) {
      tempErrors.phone = "올바른 연락처 형식을 입력해 주세요 (숫자, 대시- 포함).";
    }
    if (!form.email.trim()) {
      tempErrors.email = "이메일 주소를 입력해 주세요.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      tempErrors.email = "올바른 이메일 규격으로 입력해 주세요.";
    }
    if (!form.message.trim()) tempErrors.message = "문의 내역 상세(희망 가공 사양, 도면 첨부 예고 등)를 입력해 주세요.";
    if (!form.agreeConsent) tempErrors.agreeConsent = "개인정보 수집 및 이용 동의가 필요합니다.";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setForm((prev) => ({ ...prev, [name]: checked }));
      if (checked) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
      if (value.trim()) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate reliable network request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setSubmittalData({ ...form });
      // Reset form save consent
      setForm({
        name: "",
        companyName: "",
        phone: "",
        email: "",
        message: "",
        agreeConsent: false,
      });
    }, 1500);
  };

  const inquiryData = CLIENT_DATA.inquiry || {
    heading: "고객문의 및 견적제안",
    subHeadingHtml: "최상의 정밀 품질과 정확한 납기로 <br />\n              귀사의 원천 경쟁력이 되겠습니다.",
    description: "설계 도면, 가공 소재, 필요 수량, 희망 납기를 포함하여 아래 폼을 작성해주시면 본사 정밀 제조가공 기술팀과 견적담당 파트를 거쳐 신속하게 연락드리겠습니다.",
    responseTimeText: "24시간 이내 현장 도면 검토 및 답변 원칙",
    emailLabel: "직통 실무자 이메일",
    phoneLabel: "견적 신속 유선 문의",
    tipsTitle: "기술 설계서 및 도면(CAD/STEP) 공유 팁",
    tipsDescription: "정밀 견적 수립을 위해 2D 도면(PDF/DWG 등 가공 공차 명시) 혹은 3D STEP 파일을 미리 준비해 두시면 연락 직후 신속하게 암호화 보안 드라이브 업로드를 진행할 수 있게 대기 안내해 드립니다.",
    consentGuide: "문의 접수 및 답변을 위해 이름, 연락처, 이메일 등 개인정보를 수집 및 이용합니다. 수집된 정보는 본 가공 부품 조율 및 영업 회신 피드백 문의 응대 목적으로만 완전 안전하게 사용 및 파기 보관됩니다."
  };

  return (
    <section id="inquiry" className="py-24 bg-slate-950 border-b border-slate-900 relative">
      {/* Decorative cyber network grids */}
      <div className="absolute right-10 top-1/4 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-10 bottom-10 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="border-l-4 border-cyan-500 pl-4 mb-16">
          <span className="font-mono text-xs font-bold tracking-widest text-cyan-400 uppercase">
            04. Partnership Request
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-white font-sans mt-2">
            {inquiryData.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Guide text left column */}
          <div className="lg:col-span-5 text-left">
            <h3 
              className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans"
              dangerouslySetInnerHTML={{ __html: inquiryData.subHeadingHtml }}
            />
            
            <p className="mt-6 text-sm text-slate-350 leading-relaxed">
              {inquiryData.description}
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center space-x-3.5 p-4 bg-slate-900/50 border border-slate-800 rounded">
                <div className="p-2.5 rounded bg-cyan-950/40 text-cyan-400 border border-cyan-800/20">
                  <User className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">신속 고객 응대</p>
                  <p className="text-xs text-white font-semibold">{inquiryData.responseTimeText}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3.5 p-4 bg-slate-900/50 border border-slate-800 rounded">
                <div className="p-2.5 rounded bg-cyan-950/40 text-cyan-400 border border-cyan-800/20">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{inquiryData.emailLabel}</p>
                  <p className="text-xs text-cyan-400 hover:underline font-semibold font-mono">
                    {company.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3.5 p-4 bg-slate-900/50 border border-slate-800 rounded">
                <div className="p-2.5 rounded bg-cyan-950/40 text-cyan-400 border border-cyan-800/20">
                  <Phone className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{inquiryData.phoneLabel}</p>
                  <p className="text-xs text-white font-semibold font-mono">{company.phone}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 border border-dashed border-slate-800 rounded bg-slate-900/30">
              <h4 className="text-xs font-bold text-slate-300 flex items-center space-x-1.5 font-sans mb-2">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>{inquiryData.tipsTitle}</span>
              </h4>
              <p className="text-[11px] text-slate-400 leading-normal font-sans">
                {inquiryData.tipsDescription}
              </p>
            </div>
          </div>

          {/* Inquiry form right column */}
          <div className="lg:col-span-7 bg-slate-900/80 rounded border border-slate-800 p-6 sm:p-8 shadow-2xl relative">
            
            {submitSuccess && submittalData ? (
              /* Success visual screens */
              <div className="py-8 text-center">
                <div className="w-16 h-16 bg-cyan-950/60 border border-cyan-500/30 rounded-full flex items-center justify-center mx-auto mb-6 text-cyan-400">
                  <CheckCircle2 className="h-8 w-8 animate-bounce" />
                </div>
                
                <h3 className="text-2xl font-extrabold tracking-tight text-white mb-2 font-sans">
                  견적 문의가 정상 접수되었습니다
                </h3>
                
                <p className="text-sm text-slate-300 max-w-md mx-auto mb-8 font-sans leading-relaxed">
                  작성해 주신 기술 명세 및 정보 확인 즉시 <strong>{company.name}</strong> 담당 기술 연구소 및 견적팀 담당자가 긴급 검토하여 주중 이내 신속 답변드리겠습니다.
                </p>

                {/* Submittal Data Card Simulation View */}
                <div className="bg-slate-950 border border-slate-800 rounded p-5 text-left max-w-lg mx-auto mb-6 space-y-2.5 font-mono text-xs text-slate-400">
                  <div className="border-b border-slate-900 pb-2 mb-2 flex items-center justify-between">
                    <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest flex items-center space-x-1">
                      <Sparkles className="h-3 w-3" />
                      <span>DEMO DATA SHEETS RECORD</span>
                    </span>
                    <span className="text-[9px] text-slate-600">STENCIL_OK</span>
                  </div>
                  <div>
                    <span className="text-slate-500">회사명:</span> <span className="text-white font-semibold">{submittalData.companyName}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">담당자:</span> <span className="text-white font-semibold">{submittalData.name}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">연락처:</span> <span className="text-white">{submittalData.phone}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">이메일:</span> <span className="text-cyan-400 font-bold">{submittalData.email}</span>
                  </div>
                  <div className="border-t border-slate-900 pt-2">
                    <p className="text-slate-600 mb-1">문의 요구 사양 내역:</p>
                    <p className="text-slate-300 font-sans whitespace-pre-wrap leading-relaxed bg-slate-900/50 p-2.5 rounded border border-slate-800">
                      {submittalData.message}
                    </p>
                  </div>
                </div>

                <div className="bg-slate-950/60 border border-dashed border-slate-800 rounded p-4 max-w-lg mx-auto mb-8 text-[11px] text-slate-500 leading-relaxed font-sans flex items-start space-x-2">
                  <AlertTriangle className="h-4.5 w-4.5 text-cyan-500/80 mt-0.5 flex-shrink-0" />
                  <span className="text-left">
                    <strong>엔지니어 개발 설명:</strong> 이 양식 접수 시스템은 실시간 클라이언트 유효성 검증과 완료 스테이트 연동 인터랙션이 100% 임베디드 코딩 구현되었습니다. 나중에 서비스 운영 시, 이 데이터 폼 상태를 Google Sheets API, Tally, EmailJS 혹은 사내 `/api/inquiry` 서버로 간단히 전송하여 실시간 실제 접수 통로로 셋업하여 운용하실 수 있습니다.
                  </span>
                </div>

                <button
                  onClick={() => setSubmitSuccess(false)}
                  className="px-6 py-2.5 rounded bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-200 text-xs font-semibold tracking-wider font-mono uppercase inline-flex items-center space-x-2 cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>추가 접수하기</span>
                </button>
              </div>
            ) : (
              /* Standard Form Rendered */
              <form onSubmit={handleSubmit} className="space-y-5">
                
                <p className="text-xs text-slate-400 font-sans leading-relaxed mb-6 border-b border-slate-800 pb-4">
                  * 아래 가이드 항목들은 모두 필수 규격이며 기재 후 접수하기를 클릭해 주십시오. 
                </p>

                {/* Company Name and Contact Name Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="companyName" className="block text-xs font-semibold tracking-wide text-slate-300 font-sans mb-1.5">
                      회사명 (기관명) *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                        <Building2 className="h-4 w-4" />
                      </div>
                      <input
                        type="text"
                        name="companyName"
                        id="companyName"
                        value={form.companyName}
                        onChange={handleChange}
                        placeholder={`예: ${company.name}테크`}
                        className={`block w-full pl-9.5 pr-3 py-2.5 bg-slate-950 rounded border text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-500 font-sans ${
                          errors.companyName ? "border-rose-500/80 focus:border-rose-500" : "border-slate-800 hover:border-slate-750 focus:border-cyan-500"
                        }`}
                      />
                    </div>
                    {errors.companyName && (
                      <p className="mt-1 text-[11px] text-rose-400 font-sans">{errors.companyName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold tracking-wide text-slate-300 font-sans mb-1.5">
                      담당자 성함 (직급) *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                        <User className="h-4 w-4" />
                      </div>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="예: 홍길동 팀장"
                        className={`block w-full pl-9.5 pr-3 py-2.5 bg-slate-950 rounded border text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-500 font-sans ${
                          errors.name ? "border-rose-500/80 focus:border-rose-500" : "border-slate-800 hover:border-slate-750 focus:border-cyan-500"
                        }`}
                      />
                    </div>
                    {errors.name && (
                      <p className="mt-1 text-[11px] text-rose-400 font-sans">{errors.name}</p>
                    )}
                  </div>
                </div>

                {/* Email and Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold tracking-wide text-slate-300 font-sans mb-1.5">
                      연락처 (직통 및 핸드폰) *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                        <Phone className="h-4 w-4" />
                      </div>
                      <input
                        type="text"
                        name="phone"
                        id="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="예: 010-1234-5678"
                        className={`block w-full pl-9.5 pr-3 py-2.5 bg-slate-950 rounded border text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-500 font-mono ${
                          errors.phone ? "border-rose-500/80 focus:border-rose-500" : "border-slate-800 hover:border-slate-750 focus:border-cyan-500"
                        }`}
                      />
                    </div>
                    {errors.phone && (
                      <p className="mt-1 text-[11px] text-rose-400 font-sans">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold tracking-wide text-slate-300 font-sans mb-1.5">
                      회신 이메일 주소 *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                        <Mail className="h-4 w-4" />
                      </div>
                      <input
                        type="text"
                        name="email"
                        id="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="example@partner.com"
                        className={`block w-full pl-9.5 pr-3 py-2.5 bg-slate-950 rounded border text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-500 font-mono ${
                          errors.email ? "border-rose-500/80 focus:border-rose-500" : "border-slate-800 hover:border-slate-750 focus:border-cyan-500"
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-1 text-[11px] text-rose-400 font-sans">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Inquiry Textbox */}
                <div>
                  <label htmlFor="message" className="block text-xs font-semibold tracking-wide text-slate-300 font-sans mb-1.5">
                    의뢰 상세 내역 (가공 제원, 설비 수량, 요구 기한 등) *
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="프로젝트 가공 및 설계 요구 사양에 대해 간략히 남겨주세요. 예: SUS304 레이저 가공 5,000개 수하, CMM 보증서 요함, 6월 초 납기 준수 희망."
                    className={`block w-full px-3 py-2.5 bg-slate-950 rounded border text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-500 font-sans ${
                      errors.message ? "border-rose-500/80 focus:border-rose-500" : "border-slate-800 hover:border-slate-750 focus:border-cyan-500"
                        }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-[11px] text-rose-400 font-sans">{errors.message}</p>
                  )}
                </div>

                {/* Legal and Privacy Consent Checker Box */}
                <div className="p-4 bg-slate-950 rounded border border-slate-800 space-y-3">
                  <div className="text-[11px] text-slate-400 leading-relaxed font-sans">
                    <strong>개인정보 수집 및 동의 안내:</strong> <br />
                    {inquiryData.consentGuide}
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex items-center h-5">
                      <input
                        id="agreeConsent"
                        name="agreeConsent"
                        type="checkbox"
                        checked={form.agreeConsent}
                        onChange={handleChange}
                        className="h-4 w-4 rounded border-slate-800 text-cyan-500 bg-slate-950 focus:ring-cyan-500 accent-cyan-400 cursor-pointer"
                      />
                    </div>
                    <div className="ml-2 text-xs">
                      <label htmlFor="agreeConsent" className="font-semibold text-slate-300 font-sans cursor-pointer">
                        개인정보 수집 및 이용에 동의합니다. <span className="text-cyan-400 font-normal">(필수)</span>
                      </label>
                      {errors.agreeConsent && (
                        <p className="text-[10px] text-rose-400 mt-1 font-sans">{errors.agreeConsent}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold tracking-wider rounded uppercase transition-all shadow-[0_0_15px_1px_rgba(6,182,212,0.2)] hover:shadow-[0_0_20px_4px_rgba(6,182,212,0.4)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2.5 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      <span>보안 접수 처리 중...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>문의 접수하기</span>
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
