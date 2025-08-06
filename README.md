# HTML Template Project

HTML 기반 정적 페이지 템플릿 - SCSS + Gulp 기반 퍼블리싱 프로젝트

## 프로젝트 개요

이 프로젝트는 HTML 기반의 정적 웹페이지를 효율적으로 개발하기 위한 템플릿입니다. Gulp를 활용한 자동화된 빌드 시스템과 SCSS를 통한 스타일 관리, 그리고 모듈화된 HTML 구조를 제공합니다.

### 주요 기능

- **모듈화된 HTML 구조**: Header, Footer 등 공통 요소를 별도 파일로 관리
- **SCSS 기반 스타일링**: 변수, 믹스인 등을 활용한 효율적인 CSS 관리
- **자동화된 빌드 시스템**: Gulp를 통한 컴파일, 압축, 최적화
- **실시간 개발 환경**: BrowserSync를 통한 라이브 리로드
- **깊이별 페이지 지원**: 다단계 폴더 구조의 HTML 페이지 빌드 지원

## 설치

```bash
npm install
```

## 사용법

### 개발 서버 (자동 빌드 + 새로고침)

```bash
npm run dev
```

개발 서버가 `http://localhost:3000`에서 실행됩니다.

### 빌드만 실행

```bash
npm run build
```

## 프로젝트 구조

```
├── pages/                    # HTML 페이지 파일들 (모든 depth 지원)
│   ├── index.html           # 메인 페이지
│   └── board/
│       └── typeList/
│           └── board_list.html
├── src/
│   ├── css/                 # SCSS 파일들
│   │   ├── common.scss      # 공통 스타일
│   │   ├── reset.scss       # CSS 리셋
│   │   ├── _var.scss        # SCSS 변수
│   │   └── lib/             # 외부 라이브러리 CSS
│   ├── js/                  # JavaScript 파일들
│   │   ├── common.js        # 공통 JS
│   │   ├── _basicFunction.js # 기본 함수들
│   │   └── lib/             # 외부 라이브러리 JS
│   ├── images/              # 이미지 파일들
│   └── includes/            # HTML 템플릿 파일들
│       ├── header.html      # 공통 헤더
│       ├── footer.html      # 공통 푸터
│       └── top.html         # 상단 네비게이션
└── dist/                    # 빌드 결과물
    ├── index.html           # 컴파일된 HTML
    ├── board/
    │   └── typeList/
    │       └── board_list.html
    └── assets/              # 컴파일된 리소스
        ├── css/             # 컴파일된 CSS
        ├── js/              # 복사된 JS
        └── images/          # 복사된 이미지
```

## HTML Include 시스템

### 사용법

모든 HTML 파일에서 공통 요소를 다음과 같이 포함할 수 있습니다:

```html
@@include('src/includes/header.html') @@include('src/includes/top.html')

<!-- 페이지 콘텐츠 -->

@@include('src/includes/footer.html')
```

### 특징

- **절대 경로 사용**: 모든 depth의 페이지에서 동일한 경로로 include 가능
- **자동 경로 해결**: gulpfile.js에서 basepath를 프로젝트 루트로 설정
- **실시간 업데이트**: include 파일 변경 시 자동으로 모든 관련 페이지 업데이트

## 리소스 경로 시스템

모든 CSS, JS, 이미지 파일은 절대 경로(`/assets/`)를 사용하여 depth에 관계없이 정확한 경로로 로드됩니다:

```html
<link rel="stylesheet" href="/assets/css/common.css" />
<script src="/assets/js/common.js"></script>
<img src="/assets/images/sample.jpg" alt="샘플 이미지" />
```

## Browser Sync 기능

- **자동 새로고침**: HTML, SCSS, JS 파일 변경 시 브라우저 자동 새로고침
- **실시간 동기화**: CSS 변경 시 페이지 새로고침 없이 스타일 적용
- **로컬 서버**: `http://localhost:3000`에서 프로젝트 확인
- **자동 브라우저 열기**: 서버 시작 시 브라우저 자동 실행

## 페이지 접근 방법

개발 서버 실행 후 다음 URL로 각 페이지에 접근할 수 있습니다:

- 메인 페이지: `http://localhost:3000/`
- 게시판 목록: `http://localhost:3000/board/typeList/board_list.html`

## 개발 워크플로우

1. `npm run dev`로 개발 서버 시작
2. `pages/` 폴더에서 HTML 파일 작성/수정
3. `src/css/`에서 SCSS 파일 수정
4. `src/js/`에서 JavaScript 파일 수정
5. 브라우저에서 실시간으로 변경사항 확인
