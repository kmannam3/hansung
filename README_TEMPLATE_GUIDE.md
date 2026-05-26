# B2B 제조/공장 고정형 판매 템플릿 구축 가이드 (Seller Handbook)

본 프로젝트는 고도화된 정밀 가공 및 제조 공장을 입증하는 고성능 시네마틱 프레젠테이션 홈페이지 솔루션입니다. 기 구축된 유려한 반응형 레이아웃, 초고속 HUD 인터랙션 Canvas, 하이테크 비디오 언더레이 기술을 **그대로 유지**한 상태로, 새로운 납품 업체가 추가될 때마다 **단 하나의 설정 파일**만 편집하여 신규 맞춤형 홈페이지를 신속하게 발행할 수 있도록 안전하게 설계되었습니다.

---

## 📂 핵심 구조 한눈에 보기

*   **`src/data/clientData.ts` (★ 최우선 수정 파일)**: 업체명, 사업자번호, 대표자명, 주소지, 연락처, 안내 문구, Cloudinary 비디오 주소, 그리고 사업 분야 명세 등 홈페이지 전반에 노출되는 모든 고유 콘텐츠 팩을 모아둔 데이터 사전입니다.
*   **`src/types.ts`**: 전체 정보 구조의 완벽한 정밀 컴파일을 보장하는 TypeScript 형식정리 파일입니다. (`ClientData`, `CompanyInfo`, `HeroInfo` 등 완비)
*   **`src/config.ts`**: 앱이 구동될 때 최초 구동 상태를 형성하는 기본 설정 파일로, `clientData.ts` 데이터베이스와 자동으로 연계되어 있습니다.

---

## 🛠️ 새 납품 업체(Client) 홈페이지 제작 절차

새로운 업체에게 솔루션을 판매하거나 타겟 사이트를 새로 설정하려면 다음 2단계를 진행해 주시면 완벽히 설정됩니다.

### 1단계: `/src/data/clientData.ts` 편집하기
파일을 열고 신규 업체의 실제 프로필과 주력 강점을 텍스트로 적어 넣으십시오.

```typescript
export const CLIENT_DATA = {
  company: {
    name: "새로운_업체명", 
    englishName: "New Company Co., Ltd.",
    representative: "대표자_이름",
    businessNumber: "000-00-00000", // 사업자 등록번호
    address: "성공 비즈니스 대표 주소지 전체 주소",
    phone: "대표 대표 유선 연락번호",
    email: "공식 영업 회신 이메일 주소",
    copyright: "© 2026 New Company Co., Ltd. All Rights Reserved."
  },
  hero: {
    badgeText: "Premium Industrial Solutions",
    mainTitle: "정밀한 기술로 산업의 기준을 만듭니다.", // 메인 슬로건
    subTitle: "슬로건 하단 서브 설명 문장...",
    primaryButtonText: "신속 현장 견적 문의",
    secondaryButtonText: "주요 기술 및 설비 보기",
    backgroundVideoUrl: "https://your-domain.com/video.mp4" // 전용 Cloudinary 혹은 고속 CDN MP4 URL
  },
  // ... metrics, business, capabilities, inquiry, footer 섹션 상세 편집
};
```

### 2단계: 저장 및 웹 앱 구동 확인
파일을 저장하고 개발 모드로 접속하면, **완성도 높은 시각 효과와 애니메이션 디자인**은 100% 동일하게 유지된 채 새로운 업체의 모든 텍스트, 주소, 비디오 및 이미지로 즉각 통합 반영됩니다.

---

## ⚡ 안전한 로컬 동기화 및 덮어쓰기 반치(Anti-Overwrite) 가드

일반적인 React SPA에서는 실시간 Customizer 설정 과정 중 `localStorage`에 임시 저장된 예전 업체 정보(이름, 사업자번호 등)가 브라우저 캐시에 남아, 개발자가 `clientData.ts`를 새 업체 정보로 수정했음에도 화면에 예전 데이터가 계속 리렌더링되는 오작동이 유발될 수 있습니다.

본 고정형 판매 템플릿 제품군은 이 크리티컬한 현상을 방지하기 위해 **클라이언트 전환 감지 엔진 (Client Switch Auto-Detector)**을 탑재하고 있습니다:
*   앱이 브라우저에 구동되는 시점(`App.tsx`), `localStorage` 내부의 업체 정보(이름 및 등록번호)와 `clientData.ts` 파일 내부 정보의 불일치를 판별합니다.
*   다소라도 불일치(새로운 업체의 데이터 업데이트)가 감지되는 즉시, 캐시된 예전 로컬 저장 데이터를 즉시 원클릭 무화(Clean clear) 처리하고 `clientData.ts`를 최종 마스터 데이터 가이드라인으로 강제 초기화 동기 적용합니다.

---

## 🎥 템플릿용 권장 백그라운드 영상 사양

브라우저 오토플레이 및 고성능 랜더링을 최대 효율로 준수하기 위해 아래의 사양의 MP4 영상을 강력 권장합니다:
1.  **호스팅**: Cloudinary, AWS S3 혹은 전용 비디오 전송 스트리밍 최적화 CDN 서버에 업로드된 `HTTPS` 절대 경로 주소
2.  **코덱**: `H.264 / AVC` 프로파일 (모바일 구동 호환성 100%)
3.  **용량**: 프론트 이프레임 원활한 구동을 위해 30MB 이하 권장
4.  **속도 조절**: 음소거 무한 반복 루프 재생 최적화

---
본 템플릿을 통하여 단 5분 만에 대리점 및 엔지니어 정밀 제조 기업들을 위한 최고 수준의 시네마틱 제조사 홈페이지를 성공적으로 대량 빌드 발행하십시오!
