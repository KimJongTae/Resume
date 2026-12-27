/**
 * 개인 이력 데이터 파일 (Single Source of Truth)
 * -------------------------------------------------------------------
 * 향후 이력, 프로젝트, 자격증, LinkedIn 주소 등을 업데이트할 때
 * 이 파일만 수정한 뒤 GitHub에 커밋·푸시하면 홈페이지에 자동 반영됩니다.
 *
 * [개인정보 보호 안내]
 * 공개 홈페이지 배포를 위해 전화번호, 자택 주소, 생년월일 등
 * 민감한 개인정보는 포함하지 않았습니다.
 */

window.RESUME_DATA = {
  profile: {
    name: "김종태",
    englishName: "Jongtae Kim",
    role: "Salesforce CRM & ERP 전문가",
    subRole: "Executive Manager · IT Project PM / Architect",
    affiliation: "㈜SBT글로벌 이사 (재직 중)",
    photo: "./assets/images/profile.jpg",
    updatedAt: "2026.12",
    stats: [
      { value: "26년+", label: "IT 경력" },
      { value: "21종", label: "Salesforce 자격" },
      { value: "28+", label: "수행 프로젝트" }
    ],
    // 공개 연락처: 이메일 및 LinkedIn만 표시
    contacts: {
      email: "blackkjt@gmail.com",
      // 본인의 실제 LinkedIn 프로필 URL로 수정해 주세요 (예: "https://www.linkedin.com/in/your-id/")
      linkedin: "https://www.linkedin.com/in/",
      linkedinLabel: "LinkedIn 프로필"
    }
  },

  about: {
    headline: "비즈니스와 기술을 연결하는 Salesforce CRM · ERP 전문가입니다.",
    paragraphs: [
      "26년 이상 IT 기획·개발·컨설팅·프로젝트 관리(PM) 전반을 수행해 온 Salesforce Trailblazer이자 엔터프라이즈 시스템 전문가입니다. 패션·제조·바이오·공공·서비스 등 다양한 산업군에서 ERP 구축으로 다진 비즈니스 프로세스 이해를 바탕으로, 현재는 Salesforce 기반 CRM 아키텍처 설계와 구축 PM을 주도하고 있습니다.",
      "Application Architect를 포함한 21종의 Salesforce 자격증을 보유하고 있으며, 단순한 시스템 구축을 넘어 ERP·SAP·MRP·CTI 등 기간계 시스템과의 유기적 통합을 통해 기업의 실질적인 디지털 혁신과 고객 경험 향상을 실현하는 데 집중하고 있습니다.",
      "\"최고보다는 최선을 다하자\"는 철학과 신뢰·혁신·고객 성공이라는 Trailblazer 가치를 실천하며, Salesforce Saturday Seoul Community 리더로서 월 2회 정기 모임을 이끌고 지식 공유와 생태계 발전에도 기여하고 있습니다."
    ],
    services: [
      {
        icon: "cloud",
        title: "Salesforce CRM 구축 & 컨설팅",
        description:
          "Sales Cloud, Service Cloud, Experience Cloud(Partner Portal), Field Service 등 멀티 클라우드 분석·설계 및 맞춤형 솔루션 구축을 리딩합니다."
      },
      {
        icon: "layers",
        title: "대형 프로젝트 총괄 PM & 아키텍처",
        description:
          "26년간 축적된 SI/CRM/ERP 프로젝트 관리 노하우로 요구사항 정의, WBS·일정·리스크 관리, 품질 확보 및 안정화까지 전 과정을 총괄합니다."
      },
      {
        icon: "link",
        title: "ERP · SAP · 옴니채널 시스템 통합",
        description:
          "SAP, 영림원, MRP, 나라장터, CTI·Happytalk·Messaging, E-HR(HUNEL) 등 이기종 엔터프라이즈 시스템 간 안정적인 I/F 설계 및 연동을 수행합니다."
      },
      {
        icon: "users",
        title: "커뮤니티 리더십 & 기술 멘토링",
        description:
          "Salesforce Saturday Seoul Community 리더로 활동하며 실무자·개발자 간 경험 공유, 베스트 프랙티스 확산 및 팀 역량 강화에 힘쓰고 있습니다."
      }
    ],
    highlights: [
      {
        badge: "Trailblazer Community",
        title: "Salesforce Saturday Seoul Community 리더",
        description:
          "월 2회 정기 모임을 운영하며 Salesforce 사용자와 개발자들이 지식과 프로젝트 경험을 나누는 커뮤니티 활동을 지속하고 있습니다."
      },
      {
        badge: "Multi-Domain Mastery",
        title: "ERP에서 CRM·E-HR까지 아우르는 26년 실전 경험",
        description:
          "영업·물류(SCM/WMS)·생산·원가·회계·인사(E-HR)·고객상담(CTI)까지 기업 핵심 업무 전반을 직접 개발하고 PM으로 총괄했습니다."
      }
    ],
    clients: [
      "코웨이",
      "한국공항공사",
      "콘센트릭스",
      "SPIGEN",
      "HLI",
      "삼성바이오로직스",
      "루닛",
      "파크시스템스",
      "DRGEM",
      "RS Automation",
      "SPEEDRACK",
      "FILA KOREA",
      "㈜한섬",
      "롯데면세점",
      "인천·울산도시공사",
      "보건복지부"
    ]
  },

  resume: {
    experience: [
      {
        period: "2025.09 ~ 현재",
        company: "㈜SBT글로벌",
        position: "이사 (Executive Manager)",
        role: "E-HR / SAP / CRM 구축 PM",
        summary:
          "코웨이 자회사 E-HR(HUNEL) 구축 및 유지보수 PM, 한국공항공사 계약 및 사업관리 고도화(SAP + 나라장터 연동) PM 수행."
      },
      {
        period: "2023.05 ~ 2025.07",
        company: "콘센트릭스 서비스 코리아 (Concentrix)",
        position: "부장 · 팀장",
        role: "CRM 구축 PM · 분석/설계",
        summary:
          "HLI Service Cloud CREAM(CTI·Happytalk·Messaging), SPIGEN Sales Cloud + Partner Portal, Recent CREAM 및 Service Cloud CREAM 개발 프로젝트 PM 총괄."
      },
      {
        period: "2022.11 ~ 2023.04",
        company: "㈜솔로몬텍",
        position: "이사 · 팀장",
        role: "CRM 구축 PM · 분석/설계",
        summary:
          "RS Automation CRM 구축, SPEEDRACK Service Cloud 유지보수, 유원엔지니어링 CRM 시스템 구축 프로젝트 PM 수행."
      },
      {
        period: "2017.08 ~ 2022.10",
        company: "㈜SBT글로벌 (구 ㈜소베텍)",
        position: "이사 · 팀장",
        role: "CRM / ERP 구축 PM · 분석/설계",
        summary:
          "루닛(SAP 연동), DRGEM(MRP 연동), 파크시스템스(영림원 연동), 사이넥스, 뉴엔네트웍스, 대흥 R&T, 삼성바이오로직스 등 다수 Salesforce 구축 및 InTheF ERP, 인천/울산도시공사 구분회계시스템 PM 수행."
      },
      {
        period: "2014.12 ~ 2017.08",
        company: "소프트원",
        position: "부장",
        role: "분석/설계 · PM/PL",
        summary:
          "FILA KOREA ERP 구축(PL) 및 SCM 전체 영역 유지보수(PM), ㈜한섬 통합 ERP(물류 PL), 보건복지부 사회보장정보시스템 맞춤형급여(PL) 수행."
      },
      {
        period: "2012.10 ~ 2014.11",
        company: "라온IT㈜",
        position: "부장",
        role: "분석/설계 · PM/PL",
        summary:
          "㈜로만손 E-Biz BackOffice 및 WMS 시스템 구축, ㈜쌍방울 경영정보·원가·BI 시스템 구축 PM/PL 수행."
      },
      {
        period: "2010.02 ~ 2012.10",
        company: "KMSTech",
        position: "부장",
        role: "분석/설계/개발 · PL",
        summary:
          "롯데면세점 통합 ERP(경영기획/성과관리), S.J.DUKO ERP(기획/생산), 태진인터내셔널 ERP(영업/POS) 개발 PL 수행."
      },
      {
        period: "1996.08 ~ 2010.01",
        company: "평안섬유공업㈜ / ㈜예신퍼슨스 / InTheF",
        position: "주임 ~ 차장",
        role: "전산기획 · ERP 개발 및 운영",
        summary:
          "패션 기업 전산실 및 ERP 시스템(영업관리, WEB POS, 인사/급여, 회계, 물류) 13년 이상 직접 개발 및 운영 총괄."
      }
    ],
    education: [
      {
        period: "1989.03 ~ 1997.02",
        school: "국립 한밭대학교",
        major: "전자계산학과 학사 졸업",
        detail: "컴퓨터공학 및 소프트웨어 시스템 기초 전공"
      }
    ],
    skillBars: [
      { name: "Salesforce CRM (Sales / Service / Experience / FSL)", level: 95 },
      { name: "IT 프로젝트 총괄 관리 (PM / 분석·설계 / 아키텍처)", level: 95 },
      { name: "ERP · SAP · MRP · E-HR 시스템 통합 및 I/F 연동", level: 90 },
      { name: "Salesforce 개발 (Apex / LWC / Flow / Data Modeling)", level: 88 },
      { name: "Web / Enterprise 개발 (Java / JSP / Nexacro / Linux)", level: 85 }
    ],
    skillGroups: [
      {
        category: "Salesforce Platform",
        items: [
          "Sales Cloud",
          "Service Cloud",
          "Experience Cloud",
          "Field Service (FSL)",
          "CRM Analytics",
          "Application Architecture",
          "LWC",
          "Apex",
          "Flow"
        ]
      },
      {
        category: "Enterprise & Integration",
        items: [
          "SAP I/F 연동",
          "ERP / MRP 연동",
          "E-HR (HUNEL)",
          "CTI · Happytalk · Messaging",
          "나라장터 연동",
          "구분회계 / 원가 / BI",
          "WMS / SCM"
        ]
      },
      {
        category: "Development & Platform",
        items: [
          "Java",
          "JSP / Servlet",
          "Nexacro / Xplatform / Miplatform",
          "Linux",
          "PowerBuilder",
          "VB Script"
        ]
      }
    ]
  },

  projects: [
    {
      title: "코웨이 자회사 E-HR(HUNEL) 구축 및 유지보수",
      period: "2026.01 ~ 2026.10",
      client: "코웨이",
      company: "㈜SBT글로벌",
      role: "PM",
      category: "sap-ehr",
      categoryLabel: "SAP / E-HR",
      tech: ["E-HR (HUNEL)", "Web", "PM"],
      summary: "코웨이 자회사 대상 E-HR(HUNEL) 시스템 도입 구축 및 안정화·유지보수 프로젝트 총괄 PM 수행."
    },
    {
      title: "계약 및 사업관리 고도화 (SAP + 나라장터 연동)",
      period: "2025.09 ~ 2025.12",
      client: "한국공항공사",
      company: "㈜SBT글로벌",
      role: "PM",
      category: "sap-ehr",
      categoryLabel: "SAP / E-HR",
      tech: ["SAP", "나라장터 I/F", "PM"],
      summary: "한국공항공사 SAP 기반 계약·사업관리 시스템 고도화 및 나라장터 외부 연계 프로젝트 총괄 PM 수행."
    },
    {
      title: "HLI CREAM 구축 (CTI + Happytalk + Messaging)",
      period: "2025.04 ~ 2025.06",
      client: "HLI",
      company: "콘센트릭스",
      role: "PM",
      category: "salesforce",
      categoryLabel: "Salesforce CRM",
      tech: ["Service Cloud", "CTI", "Happytalk", "Messaging"],
      summary: "Salesforce Service Cloud 기반 CREAM 상담 플랫폼에 CTI, 해피톡, 메시징 등 옴니채널 상담 통합 구축 총괄."
    },
    {
      title: "SPIGEN Sales Cloud + Partner Portal 구축",
      period: "2024.11 ~ 2025.03",
      client: "SPIGEN",
      company: "콘센트릭스",
      role: "PM",
      category: "salesforce",
      categoryLabel: "Salesforce CRM",
      tech: ["Sales Cloud", "Experience Cloud", "Partner Portal"],
      summary: "글로벌 모바일 액세서리 기업 SPIGEN의 B2B 영업 관리(Sales Cloud) 및 파트너 포털 분석·설계·구축 PM 수행."
    },
    {
      title: "Recent Salesforce CREAM 구축",
      period: "2024.08 ~ 2024.10",
      client: "콘센트릭스 서비스 코리아",
      company: "콘센트릭스",
      role: "PM / 분석·설계",
      category: "salesforce",
      categoryLabel: "Salesforce CRM",
      tech: ["Salesforce", "Service Cloud", "CREAM"],
      summary: "Salesforce 기반 CREAM 시스템 요구사항 분석, 아키텍처 설계 및 구축 프로젝트 관리 수행."
    },
    {
      title: "Salesforce Service Cloud CREAM 개발",
      period: "2023.08 ~ 2024.04",
      client: "콘센트릭스 서비스 코리아",
      company: "콘센트릭스",
      role: "PM / 분석·설계",
      category: "salesforce",
      categoryLabel: "Salesforce CRM",
      tech: ["Service Cloud", "LWC", "Apex"],
      summary: "Service Cloud 기반 표준 고객상담 솔루션(CREAM) 분석·설계 및 개발 프로젝트 총괄 PM 수행."
    },
    {
      title: "RS Automation CRM 구축",
      period: "2022.12 ~ 2023.04",
      client: "RS Automation",
      company: "㈜솔로몬텍",
      role: "PM",
      category: "salesforce",
      categoryLabel: "Salesforce CRM",
      tech: ["Sales Cloud", "Salesforce"],
      summary: "로봇 모션·에너지 제어 제조기업 RS Automation의 Sales Cloud 기반 CRM 시스템 구축 PM 수행."
    },
    {
      title: "SPEEDRACK Service Cloud 유지보수",
      period: "2022.11 ~ 2022.12",
      client: "SPEEDRACK",
      company: "㈜솔로몬텍",
      role: "PM",
      category: "salesforce",
      categoryLabel: "Salesforce CRM",
      tech: ["Service Cloud", "Salesforce"],
      summary: "Service Cloud 운영 안정화, 기능 개선 및 유지보수 관리 수행."
    },
    {
      title: "유원엔지니어링 CRM 시스템 구축",
      period: "2022.09 ~ 2022.10",
      client: "유원엔지니어링",
      company: "㈜솔로몬텍",
      role: "PM",
      category: "salesforce",
      categoryLabel: "Salesforce CRM",
      tech: ["Sales Cloud", "Salesforce"],
      summary: "엔지니어링 수주·영업 파이프라인 관리용 Salesforce CRM 시스템 구축 PM 수행."
    },
    {
      title: "사이넥스 CRM 고도화",
      period: "2022.08 ~ 2022.09",
      client: "사이넥스",
      company: "㈜소베텍",
      role: "PM / Consultant",
      category: "salesforce",
      categoryLabel: "Salesforce CRM",
      tech: ["Salesforce", "CRM 컨설팅"],
      summary: "헬스케어 컨설팅 기업 사이넥스의 기존 CRM 업무 프로세스 개선 및 기능 고도화 수행."
    },
    {
      title: "루닛 CRM 고도화 (SAP 연동 외)",
      period: "2022.06 ~ 2022.08",
      client: "루닛",
      company: "㈜소베텍",
      role: "PM / Consultant",
      category: "salesforce",
      categoryLabel: "Salesforce CRM",
      tech: ["Salesforce", "SAP I/F", "Sales Cloud"],
      summary: "의료 AI 기업 루닛의 Salesforce CRM 고도화 및 SAP 기간계 시스템 연동 I/F 설계·구축 총괄."
    },
    {
      title: "DRGEM CRM 고도화 (MRP 연동 외)",
      period: "2022.05 ~ 2022.07",
      client: "㈜디알젬",
      company: "㈜소베텍",
      role: "PM / Consultant",
      category: "salesforce",
      categoryLabel: "Salesforce CRM",
      tech: ["Salesforce", "MRP I/F"],
      summary: "의료기기 제조기업 디알젬의 제조 MRP 데이터 연동 및 글로벌 영업 파이프라인 고도화 수행."
    },
    {
      title: "파크시스템스 CRM 고도화 (영림원 연동 외)",
      period: "2022.03 ~ 2022.06",
      client: "㈜파크시스템스",
      company: "㈜소베텍",
      role: "PM",
      category: "salesforce",
      categoryLabel: "Salesforce CRM",
      tech: ["Salesforce", "영림원 ERP I/F"],
      summary: "원자현미경 글로벌 기업 파크시스템스의 Salesforce CRM 고도화 및 영림원 ERP 연동 프로젝트 총괄."
    },
    {
      title: "뉴엔네트웍스 CRM 시스템 구축",
      period: "2022.01 ~ 2022.05",
      client: "㈜뉴엔네트웍스",
      company: "㈜소베텍",
      role: "PM / Consultant",
      category: "salesforce",
      categoryLabel: "Salesforce CRM",
      tech: ["Sales Cloud", "Salesforce"],
      summary: "신규 Salesforce CRM 도입 컨설팅, 영업 프로세스 정립 및 시스템 구축 PM 수행."
    },
    {
      title: "㈜소베텍 사내 업무 관리 CRM 구축",
      period: "2022.01 ~ 2022.02",
      client: "㈜소베텍",
      company: "㈜소베텍",
      role: "PM",
      category: "salesforce",
      categoryLabel: "Salesforce CRM",
      tech: ["Salesforce", "사내 CRM"],
      summary: "사내 영업·프로젝트·업무 관리를 위한 자체 Salesforce CRM 도입 및 표준 프로세스 정립."
    },
    {
      title: "대흥 R&T 사전영업 관리 Salesforce 구축",
      period: "2021.05 ~ 2021.12",
      client: "대흥 R&T",
      company: "㈜소베텍",
      role: "PM / Consultant",
      category: "salesforce",
      categoryLabel: "Salesforce CRM",
      tech: ["Sales Cloud", "Service Cloud"],
      summary: "자동차 부품 제조기업 대흥 R&T의 사전영업·수주 및 서비스 관리 Salesforce 파일럿 및 구축 총괄."
    },
    {
      title: "삼성바이오로직스 Salesforce CRM 서비스 구축",
      period: "2020.10 ~ 2021.10",
      client: "삼성바이오로직스",
      company: "㈜소베텍",
      role: "PL / 구축 지원",
      category: "salesforce",
      categoryLabel: "Salesforce CRM",
      tech: ["Salesforce", "CRM"],
      summary: "삼성바이오로직스 엔터프라이즈 Salesforce CRM 서비스 구축 및 안정화 수행."
    },
    {
      title: "SAP 개인정보 암호화 솔루션 유지보수",
      period: "2020.01 ~ 2020.12",
      client: "㈜소베텍",
      company: "㈜소베텍",
      role: "PM",
      category: "sap-ehr",
      categoryLabel: "SAP / E-HR",
      tech: ["SAP", "개인정보 암호화"],
      summary: "SAP 시스템 내 개인정보 보호·암호화 솔루션 운영 및 유지보수 프로젝트 관리."
    },
    {
      title: "㈜InTheF 통합 ERP 시스템 구축",
      period: "2019.01 ~ 2020.01",
      client: "㈜InTheF",
      company: "㈜소베텍",
      role: "총괄 PM",
      category: "erp-si",
      categoryLabel: "ERP / SI",
      tech: ["Nexacro", "Java", "패션 ERP"],
      summary: "패션 전문기업 InTheF의 차세대 통합 ERP 시스템 전면 재구축 프로젝트 총괄 PM 수행."
    },
    {
      title: "손익/수익성 분석 솔루션 개발",
      period: "2018.08 ~ 2018.11",
      client: "㈜소베텍",
      company: "㈜소베텍",
      role: "총괄 PM",
      category: "erp-si",
      categoryLabel: "ERP / SI",
      tech: ["경영정보", "손익/원가", "PM"],
      summary: "기업 손익 및 수익성 분석 자사 솔루션 기획·분석·설계·개발 총괄 PM 수행."
    },
    {
      title: "인천·울산도시공사 구분회계시스템 구축",
      period: "2017.09 ~ 2018.08",
      client: "인천도시공사 / 울산도시공사",
      company: "㈜소베텍",
      role: "PM",
      category: "erp-si",
      categoryLabel: "ERP / SI",
      tech: ["Java", "JSP", "공공 회계"],
      summary: "지방공기업(인천도시공사·울산도시공사) 사업별 구분회계시스템 구축 프로젝트 PM 수행."
    },
    {
      title: "FILA KOREA ERP 시스템 구축 및 유지보수",
      period: "2016.06 ~ 2017.08",
      client: "FILA KOREA",
      company: "소프트원",
      role: "PM / PL",
      category: "erp-si",
      categoryLabel: "ERP / SI",
      tech: ["Xplatform", "Java", "SCM / ERP"],
      summary: "FILA KOREA ERP 기획·구매·생산 모듈 설계/개발 PL(2016) 및 SCM 전체 영역 유지보수 PM(2017) 수행."
    },
    {
      title: "㈜한섬 통합 ERP 시스템 구축",
      period: "2015.07 ~ 2016.05",
      client: "㈜한섬",
      company: "소프트원",
      role: "개발 PL (물류)",
      category: "erp-si",
      categoryLabel: "ERP / SI",
      tech: ["Xplatform", "Java", "물류 ERP"],
      summary: "국내 대표 패션기업 한섬의 통합 ERP 구축 프로젝트에서 물류 영역 분석·설계 및 개발 리딩."
    },
    {
      title: "사회보장정보시스템 맞춤형급여시스템 구축",
      period: "2014.12 ~ 2015.07",
      client: "보건복지부",
      company: "소프트원 / 대보정보",
      role: "개발 PL",
      category: "erp-si",
      categoryLabel: "ERP / SI",
      tech: ["Miplatform", "Java", "공공 SI"],
      summary: "보건복지부 국가 사회보장정보시스템 맞춤형급여 조사·결정 영역 개발 PL 수행."
    },
    {
      title: "㈜로만손 E-Biz BackOffice / WMS 구축",
      period: "2014.04 ~ 2014.10",
      client: "㈜로만손",
      company: "라온IT㈜",
      role: "PM / PL",
      category: "erp-si",
      categoryLabel: "ERP / SI",
      tech: ["Miplatform", "Java", "WMS"],
      summary: "쇼핑몰 백오피스 및 물류창고관리시스템(WMS) 구축 PM/PL 수행."
    },
    {
      title: "㈜쌍방울 경영정보·원가·BI / E-Biz BackOffice 구축",
      period: "2013.01 ~ 2014.03",
      client: "㈜쌍방울",
      company: "라온IT㈜",
      role: "PM / PL",
      category: "erp-si",
      categoryLabel: "ERP / SI",
      tech: ["Miplatform", "Java", "BI / 원가"],
      summary: "경영정보(EIS), 원가관리, BI 및 E-Biz 백오피스 시스템 분석·설계·구축 수행."
    },
    {
      title: "롯데면세점 통합 ERP / S.J.DUKO · 태진인터내셔널 ERP 구축",
      period: "2010.03 ~ 2012.12",
      client: "롯데면세점 / S.J.DUKO / 태진인터내셔널",
      company: "KMSTech / 소프트원",
      role: "PM / PL",
      category: "erp-si",
      categoryLabel: "ERP / SI",
      tech: ["Miplatform", "Java", "ERP / POS"],
      summary: "롯데면세점 경영기획·성과관리(2012), S.J.DUKO 기획·생산(2011), 태진인터내셔널 영업·POS(2010) ERP 구축 수행."
    },
    {
      title: "패션 기업 ERP 시스템 개발 및 전산 운영",
      period: "1996.08 ~ 2010.01",
      client: "평안섬유㈜ / ㈜예신퍼슨스 / InTheF",
      company: "평안섬유 / 예신 / InTheF",
      role: "개발자 ~ 차장",
      category: "erp-si",
      categoryLabel: "ERP / SI",
      tech: ["PowerBuilder", "VB Script", "JSP/Servlet", "WEB POS"],
      summary: "13년 이상 패션 영업관리, WEB POS, 인사/급여, 회계 등 전사 ERP 시스템을 직접 개발 및 운영."
    }
  ],

  certifications: {
    summary: {
      totalSalesforce: 21,
      totalNational: 1,
      tagline: "Salesforce Application Architect 포함 총 21종 + 국가기술자격 정보처리기사 보유"
    },
    tracks: [
      { id: "all", label: "전체" },
      { id: "architect", label: "Architect (6)" },
      { id: "consultant", label: "Consultant (8)" },
      { id: "developer", label: "Developer (3)" },
      { id: "admin", label: "Admin (4)" },
      { id: "national", label: "국가기술자격 (1)" }
    ],
    items: [
      {
        track: "architect",
        trackLabel: "Salesforce Architect",
        name: "Salesforce Certified Application Architect",
        issuer: "Salesforce",
        date: "2023.01",
        highlight: true,
        note: "데이터·보안·공유·아키텍처 도메인 상위 인증"
      },
      {
        track: "architect",
        trackLabel: "Salesforce Architect",
        name: "Sharing and Visibility Architect",
        issuer: "Salesforce",
        date: "2023.01",
        note: "엔터프라이즈 권한·보안·공유 모델 설계"
      },
      {
        track: "architect",
        trackLabel: "Salesforce Architect",
        name: "Data Architect",
        issuer: "Salesforce",
        date: "2023.01",
        note: "대용량 데이터 모델링·거버넌스·성능 최적화"
      },
      {
        track: "architect",
        trackLabel: "Salesforce Architect",
        name: "Development Lifecycle and Deployment Architect",
        issuer: "Salesforce",
        date: "2023.01",
        note: "CI/CD·거버넌스·대규모 배포 전략"
      },
      {
        track: "architect",
        trackLabel: "Salesforce Architect",
        name: "Heroku Architect 외 Architect 트랙 총 6종",
        issuer: "Salesforce",
        date: "2023.01",
        note: "클라우드 확장 아키텍처 및 통합 설계"
      },
      {
        track: "consultant",
        trackLabel: "Salesforce Consultant",
        name: "Sales Cloud Consultant",
        issuer: "Salesforce",
        date: "2023.01",
        highlight: true,
        note: "B2B/B2C 영업 파이프라인 및 예측 프로세스 설계"
      },
      {
        track: "consultant",
        trackLabel: "Salesforce Consultant",
        name: "Service Cloud Consultant",
        issuer: "Salesforce",
        date: "2023.01",
        highlight: true,
        note: "고객센터·옴니채널·CTI·케이스 관리 컨설팅"
      },
      {
        track: "consultant",
        trackLabel: "Salesforce Consultant",
        name: "Experience Cloud Consultant",
        issuer: "Salesforce",
        date: "2023.01",
        note: "고객·파트너 포털(PRM) 구축 컨설팅"
      },
      {
        track: "consultant",
        trackLabel: "Salesforce Consultant",
        name: "Field Service Consultant (FSL)",
        issuer: "Salesforce",
        date: "2023.01",
        note: "현장 서비스 스케줄링·모바일 워크포스 관리"
      },
      {
        track: "consultant",
        trackLabel: "Salesforce Consultant",
        name: "CRM Analytics & Einstein Discovery Consultant",
        issuer: "Salesforce",
        date: "2023.01",
        note: "데이터 분석 대시보드 및 AI 인사이트"
      },
      {
        track: "consultant",
        trackLabel: "Salesforce Consultant",
        name: "Business Analyst (BA) 외 Consultant 트랙 총 8종",
        issuer: "Salesforce",
        date: "2023.01",
        note: "비즈니스 요구사항 분석 및 CRM 프로세스 혁신"
      },
      {
        track: "developer",
        trackLabel: "Salesforce Developer",
        name: "Platform Developer I (PD I) 외 총 3종",
        issuer: "Salesforce",
        date: "2022.11",
        note: "Apex, LWC, SOQL 및 커스텀 비즈니스 로직 개발"
      },
      {
        track: "admin",
        trackLabel: "Salesforce Administrator",
        name: "Advanced Administrator",
        issuer: "Salesforce",
        date: "2021.10",
        note: "고급 자동화·보안·조직 운영 최적화"
      },
      {
        track: "admin",
        trackLabel: "Salesforce Administrator",
        name: "Salesforce Administrator 외 Admin 트랙 총 4종",
        issuer: "Salesforce",
        date: "2021.10",
        note: "Salesforce 플랫폼 핵심 구성 및 운영 관리"
      },
      {
        track: "national",
        trackLabel: "국가기술자격",
        name: "정보처리기사 (1급)",
        issuer: "한국산업인력공단",
        date: "1996.06.02",
        highlight: true,
        note: "소프트웨어 공학 및 정보시스템 구축 국가공인 자격"
      }
    ]
  }
};
