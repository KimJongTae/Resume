# 김종태 개인 이력 관리 홈페이지 (vCard Portfolio)

`codewithsadee/vcard-personal-portfolio` 스타일을 기반으로 제작된 **한국어 전용 개인 이력 관리 홈페이지**입니다.  
별도의 빌드 과정 없이 순수 HTML5 / CSS3 / Vanilla JS로 동작하며, **GitHub Pages**에 바로 배포할 수 있습니다.

## 주요 기능

- **vCard 프로필 사이드바**: 최신 프로필 사진, 핵심 경력 요약(26년+ / Salesforce 21종 / 28+ 프로젝트), 공개 연락처(이메일 · LinkedIn)
- **5개 탭 구성**: `소개` · `이력` · `프로젝트` · `자격증` · `연락처`
- **프로젝트 필터링 및 검색**: `Salesforce CRM`, `SAP / E-HR`, `ERP / SI` 분류 필터, 키워드 검색, 상세 보기 모달
- **자격증 트랙별 보기**: Architect / Consultant / Developer / Admin / 국가기술자격 필터
- **다크 / 라이트 모드 전환** 및 **PDF 저장 / 인쇄 전용 레이아웃** 지원
- **단일 데이터 파일 관리**: [`assets/js/resume-data.js`](./assets/js/resume-data.js)만 수정하면 전체 내용이 자동 업데이트

## 폴더 구조

```text
.
├── index.html                  # 메인 페이지
├── .nojekyll                   # GitHub Pages 정적 배포 설정
├── .github/workflows/
│   └── deploy.yml              # GitHub Pages 자동 배포 워크플로우
└── assets/
    ├── css/style.css           # vCard 다크/라이트 및 인쇄용 스타일시트
    ├── js/resume-data.js       # 이력·프로젝트·자격증·연락처 데이터 (수정 대상)
    ├── js/script.js            # 렌더링 및 인터랙션 로직
    └── images/profile.jpg      # 프로필 사진
```

## 이력 내용 수정 방법

1. `assets/js/resume-data.js` 파일을 엽니다.
2. **LinkedIn 주소 설정**: `profile.contacts.linkedin`에 본인 LinkedIn URL을 입력합니다.
3. **경력 / 프로젝트 / 자격증 추가**: 각 배열(`resume.experience`, `projects`, `certifications.items`)의 맨 위에 항목을 추가합니다.
4. `git add . && git commit -m "Update resume" && git push` 하면 GitHub Pages에 자동 반영됩니다.

## 로컬 미리보기

```bash
python3 -m http.server 8000
```

브라우저에서 `http://localhost:8000`으로 접속하여 확인할 수 있습니다.

## GitHub Pages 배포 방법

1. GitHub에 새 저장소를 생성합니다 (예: `Myresume` 또는 `<username>.github.io`).
2. 이 폴더를 연결하고 `main` 브랜치로 푸시합니다:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial commit: vCard personal resume homepage"
   git remote add origin https://github.com/<GitHub아이디>/<저장소명>.git
   git push -u origin main
   ```
3. GitHub 저장소의 **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택하면 `.github/workflows/deploy.yml`을 통해 자동 배포됩니다.
