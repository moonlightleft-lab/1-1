# 나를 소개하는 웹페이지

순수 HTML, CSS, JavaScript로 만든 반응형 포트폴리오 웹사이트입니다.

🌐 **배포 URL** : https://moonlightleft-lab.github.io/1-1/

---

## 📑 목차

1. [프로젝트 소개](#-프로젝트-소개)
2. [주요 기능](#-주요-기능)
3. [사용 기술 & 파일 구조](#-사용-기술--파일-구조)
4. [HTML 설계](#-html-설계)
5. [CSS 설계](#-css-설계)
6. [JavaScript 설계](#-javascript-설계)
7. [커스터마이징](#-커스터마이징)
8. [스크린샷](#-스크린샷)

---

## 📋 프로젝트 소개

웹 프론트엔드의 기본기를 익히기 위해 프레임워크 없이 직접 구현했습니다.

| 학습 주제 | 이 프로젝트에서 적용한 부분 |
|---|---|
| HTML 시맨틱 태그 | `header` / `nav` / `main` / `section` / `footer`로 구조 설계 |
| CSS 반응형 레이아웃 | 미디어 쿼리 + Flexbox / Grid + CSS 변수 |
| DOM 조작 & 이벤트 | 다크 모드, 햄버거 메뉴, 스크롤 기능, 실시간 폼 검증 |
| 비동기 처리 | `fetch` + `async/await`로 GitHub API 호출 |
| 상태 관리 | `state` 객체 중앙 관리 + `localStorage` 저장 |

---

## ✨ 주요 기능

| 기능 | 설명 |
|---|---|
| **반응형 디자인** | 데스크톱·태블릿·모바일 대응, 768px 이하에서 햄버거 메뉴 |
| **다크 모드** | 🌙 / ☀️ 버튼으로 전환, `localStorage`에 저장해 새로고침 후에도 유지 |
| **부드러운 스크롤** | 메뉴 클릭 시 해당 섹션으로 smooth 이동 (CSS `scroll-behavior`) |
| **헤더 그림자** | 60px 이상 스크롤 시 헤더에 그림자 표시 |
| **스크롤 탑 버튼** | 300px 이상 스크롤 시 표시, 클릭하면 맨 위로 이동 |
| **GitHub API 연동** | 내 저장소 목록(포크 제외)과 별·포크 수 표시, 로딩/성공/빈 상태/에러 UI |
| **실시간 폼 검증** | 입력할 때마다·필드를 벗어날 때 검사, 이메일 형식 확인, 필드별 에러 메시지 |

---

## 🛠 사용 기술 & 파일 구조

- **HTML5** – 시맨틱 마크업
- **CSS3** – Flexbox, Grid, 미디어 쿼리, CSS 변수
- **JavaScript (ES6+)** – 화살표 함수, 템플릿 리터럴, `async/await`
- **GitHub API** – 저장소 데이터 조회
- **GitHub Pages** – 배포

```
1-1/
├── index.html        # 페이지 구조
├── css/
│   └── style.css     # 변수 → 기본(데스크톱) → 768px 이하 → 480px 이하
├── js/
│   └── script.js     # 상태 → DOM 선택 → 초기화 → 이벤트 → 기능별 함수
└── images/           # 스크린샷
```

---

## 🧱 HTML 설계

### 시맨틱 태그를 쓰는 이유

- **접근성** – 스크린 리더가 페이지 구조(머리말, 메뉴, 본문)를 파악할 수 있음
- **SEO** – 검색 엔진이 콘텐츠의 의미와 중요도를 이해하기 쉬움
- **유지보수** – `div`만 나열하는 것보다 코드 의도가 한눈에 보임

### 태그별 역할

| 태그 | 역할 | 이 프로젝트에서 담은 내용 |
|---|---|---|
| `<header>` | 페이지 상단 영역 | 로고, 네비게이션, 다크 모드 버튼, 햄버거 버튼 (`position: sticky`로 상단 고정) |
| `<nav>` | 주요 이동 링크 묶음 | `.nav-menu` 목록(`ul > li > a`)으로 각 섹션 링크 |
| `<main>` | 페이지의 핵심 콘텐츠 (페이지당 1개) | 모든 `section`을 감쌈 |
| `<section>` | 주제별로 구분된 영역 | `#hero`, `#about`, `#projects`, `#contact` |
| `<form>` | 사용자 입력 영역 | `#contact-form` (이름·이메일·메시지) |
| `<footer>` | 페이지 하단 정보 | 소셜 링크(`.social-links`) |

```html
<header>
  <nav>
    <ul class="nav-menu">...</ul>
  </nav>
</header>

<main>
  <section id="hero">...</section>
  <section id="about">...</section>
  <section id="projects">...</section>
  <section id="contact">
    <form id="contact-form">...</form>
  </section>
</main>

<footer>...</footer>
```

---

## 🎨 CSS 설계

### 1. CSS 변수로 일관성 유지

반복되는 값은 `:root`에 변수로 한 번만 정의하고, 스타일에서는 `var(--변수)`로 참조합니다.

| 분류 | 변수 | 용도 |
|---|---|---|
| 색상 | `--primary-color` | 로고, 버튼, 링크, 카드 제목 |
| | `--secondary-color` | 보조 텍스트, 카드 설명, 통계 |
| | `--text-color` | 본문 글자 |
| | `--bg-color` | 페이지·헤더·입력창 배경 |
| | `--border-color` | 테두리, 카드·푸터 배경 |
| 효과 | `--shadow` | 카드, 버튼 hover, 스크롤된 헤더 그림자 |
| | `--transition` | 모든 전환 효과 (`all 0.3s ease`) |
| 폰트 | `--font-family`, `--font-size-*`, `--line-height` | 글꼴·크기·줄 간격 |

**다크 모드는 같은 변수 이름에 값만 덮어씁니다.**

```css
:root {
    --primary-color: #2563eb;
    --text-color: #1e293b;
    --bg-color: #ffffff;
    --border-color: #e2e8f0;
}

html.dark {
    --primary-color: #60a5fa;
    --text-color: #f1f5f9;
    --bg-color: #0f172a;
    --border-color: #334155;
}
```

- 컴포넌트마다 다크 모드용 스타일을 따로 만들 필요 없이, `html.dark` 한 곳에서 색상 5개만 바꾸면 전체 테마가 바뀝니다.
- `body`, `header`, `input` 등에 `transition: var(--transition)`을 걸어 테마 전환이 부드럽게 보입니다.
- 에러 색상(`#ef4444`)과 버튼 글자색(`white`)은 테마와 관계없이 같아야 하는 값이라 고정했습니다.

### 2. 반응형 작성 순서 (데스크톱 퍼스트)

데스크톱 화면을 **기본 스타일**로 먼저 작성하고, 화면이 작아질 때 바뀌는 부분만 `max-width` 미디어 쿼리로 **덮어씁니다.**

`style.css` 작성 순서:

1. **CSS 변수** – `:root`, `html.dark`
2. **기본 스타일 = 데스크톱** – 미디어 쿼리 없음
3. **태블릿·모바일** – `@media (max-width: 768px)`
4. **소형 모바일** – `@media (max-width: 480px)`

```css
/* 2. 기본: 데스크톱 - 가로 메뉴 */
.nav-menu { display: flex; gap: 2rem; }
.hamburger { display: none; }

/* 3. 768px 이하: 햄버거 메뉴로 전환 */
@media (max-width: 768px) {
    .nav-menu { position: absolute; flex-direction: column; max-height: 0; overflow: hidden; }
    .nav-menu.active { max-height: 300px; }
    .hamburger { display: flex; }
}

/* 4. 480px 이하: 여백과 글자 크기 축소 */
@media (max-width: 480px) {
    main { padding: 0 1rem; }
    section { padding: 2rem 0; }
}
```

**모바일 퍼스트와 비교**

| | 데스크톱 퍼스트 (이 프로젝트) | 모바일 퍼스트 |
|---|---|---|
| 기본 스타일 | 큰 화면 | 작은 화면 |
| 미디어 쿼리 | `max-width` (작아지면 덮어쓰기) | `min-width` (커지면 추가) |
| 장점 | 완성된 데스크톱 디자인에서 출발해 화면별 차이를 파악하기 쉬움 | 모바일 기기가 불필요한 스타일을 덮어쓰지 않음 |

### 3. 브레이크포인트와 의도

| 구간 | 화면 폭 | 기준 기기 | 바뀌는 레이아웃 |
|---|---|---|---|
| 데스크톱 (기본) | 769px 이상 | 노트북, 태블릿 가로 | 가로 메뉴, 프로젝트 카드 자동 배치(최대 3열), About 가로 배치 |
| 태블릿·모바일 | 768px 이하 | 태블릿 세로, 스마트폰 | 햄버거 메뉴, 카드 1열, About·Hero 버튼 세로 배치, 제목 축소 |
| 소형 모바일 | 480px 이하 | 작은 스마트폰 | 좌우 여백·섹션 간격·로고·제목 크기 추가 축소 |

- **768px** – 태블릿 세로 폭. 이보다 좁으면 로고, 메뉴 5개, 테마 버튼을 한 줄에 두기 어려워 햄버거 메뉴로 바꿉니다. 카드도 2열이 되면 너무 좁아져서 1열로 고정합니다.
- **480px** – 작은 스마트폰 폭. 레이아웃은 768px 구간과 같고, 콘텐츠 영역을 넓히기 위해 여백과 글자 크기만 줄입니다.

### 4. Flexbox vs Grid 선택 근거

> **한 방향 정렬이면 Flexbox, 행과 열을 함께 다뤄야 하면 Grid**

| 레이아웃 | 사용 위치 | 선택 이유 |
|---|---|---|
| **Flexbox** | `nav` | 로고·메뉴·버튼을 한 줄에서 양 끝 정렬 (`space-between`) |
| | `.nav-menu` | 가로 메뉴 ↔ 모바일 세로 메뉴를 `flex-direction`만 바꿔서 전환 |
| | `#hero` | 제목·소개·버튼을 세로로 쌓고 화면 중앙 정렬 |
| | `.cta-buttons`, `.about-content`, `.project-stats`, `.social-links` | 요소 몇 개를 한 줄로 나란히 정렬 |
| **Grid** | `#projects-container` | 카드 개수와 화면 폭에 따라 행·열 자동 배치 |
| | `.skills-list` | 기술 항목을 같은 크기 칸으로 여러 줄 배치 |

```css
/* Flexbox: 한 줄 양 끝 정렬 */
nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

/* Grid: 300px 이상 확보되는 만큼 열 개수 자동 결정 */
#projects-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
}
```

---

## ⚙️ JavaScript 설계

### 1. 상태 객체 중앙 관리

화면을 바꾸는 값은 하나의 `state` 객체에 모아 관리합니다.

```javascript
const state = {
  isDarkMode: localStorage.getItem('theme') === 'dark', // 테마
  isMenuOpen: false,                                    // 모바일 메뉴 열림 여부
  formData:   { name: '', email: '', message: '' },     // 폼 입력값
  formErrors: { name: null, email: null, message: null } // 필드별 에러 메시지
};
```

모든 기능은 같은 흐름을 따릅니다.

```
이벤트 발생 → state 변경 → DOM 업데이트 → CSS가 화면에 반영
```

| 단계 | 다크 모드 | 햄버거 메뉴 | 폼 검증 |
|---|---|---|---|
| ① 이벤트 | 테마 버튼 `click` | 햄버거 버튼 `click` | 입력창 `input` / `blur` |
| ② 상태 변경 | `state.isDarkMode` 반전 | `state.isMenuOpen` 반전 | `state.formData`, `state.formErrors` 갱신 |
| ③ DOM 업데이트 | `<html>`에 `dark` 클래스, 아이콘 변경 | `.hamburger`, `.nav-menu`에 `active` 클래스 | `.form-group`에 `error` 클래스, 에러 문구 출력 |
| ④ 화면 반영 | `html.dark`의 CSS 변수로 색상 변경 | `.nav-menu.active { max-height: 300px; }`로 메뉴 펼침 | `.form-group.error input`의 빨간 테두리 |

**장점**
- 현재 화면 상태를 `state`만 보면 알 수 있어 디버깅이 쉬움
- 예) 메뉴 링크 클릭 시 `state.isMenuOpen`이 `true`일 때만 `toggleMenu()`를 호출해, 데스크톱에서 링크를 눌러도 메뉴 상태가 꼬이지 않음

### 2. 함수 역할 분리

`script.js`는 위에서 아래로 실행 순서에 따라 함수를 나눴습니다.

| 역할 | 함수 | 하는 일 |
|---|---|---|
| 초기화 | `init()` | 저장된 테마 적용 → 프로젝트 불러오기 → 이벤트 연결 |
| 이벤트 연결 | `attachEventListeners()` | 모든 이벤트 리스너를 한 곳에서 등록 |
| 상태 변경 + UI | `toggleTheme()`, `toggleMenu()` | 상태 반전 후 클래스 변경 |
| 스크롤 | `handleScroll()`, `scrollToTop()` | 스크롤 위치 감지 / 맨 위로 이동 |
| API | `fetchProjects()` | 요청 → 상태 판단 → 렌더링 |
| 검증 (상태) | `validateName()`, `validateEmail()`, `validateMessage()` | 값 검사 후 `state.formErrors` 갱신, 결과를 `true/false`로 반환 |
| 렌더링 (UI) | `renderFormError()`, `clearError()`, `clearAllErrors()` | `state.formErrors`를 화면에 반영 / 제거 |
| 제출 | `handleFormSubmit()` | 세 검증 함수 결과를 모아 최종 판단 |

**검증과 렌더링을 나눈 이유**
검증 함수는 "값이 올바른가?"만 판단해 상태에 기록하고, 화면 처리는 렌더링 함수가 맡습니다. 그래서 같은 검증 함수를 실시간 검증(`input`, `blur`)과 제출 시 검증(`submit`)에서 그대로 재사용합니다.

### 3. 이벤트 처리 방식 선택 이유

| 선택 | 대신 쓰지 않은 방식 | 이유 |
|---|---|---|
| `addEventListener` | HTML의 `onclick` 속성 | HTML(구조)과 JS(동작) 분리, `attachEventListeners()`에서 한눈에 관리 |
| 입력창에 `input` + `blur` 함께 사용 | `submit` 시에만 검사 | `input`: 타이핑할 때 바로 결과 확인 / `blur`: 아무것도 입력하지 않고 지나쳐도 빈 칸 에러 표시 |
| 폼 `submit` + `preventDefault()` | 버튼 `click` | Enter 키 제출도 함께 처리, 페이지 새로고침 방지 |
| `scroll` 리스너 1개 (`handleScroll`) | 기능마다 리스너 등록 | 스크롤 위치를 한 번 읽어 헤더와 버튼을 함께 갱신 |
| CSS `scroll-behavior: smooth` | JS로 앵커 스크롤 구현 | 메뉴 링크 이동은 CSS 한 줄로 해결, JS 코드 불필요 |

> 단, API 에러 화면의 **"다시 시도" 버튼**은 `innerHTML`로 매번 새로 만들어지는 요소라 `onclick="fetchProjects()"`로 연결했습니다.

### 4. 테마 적용 순서

```
[페이지 로드]
1. state 선언 시 localStorage('theme') 값 확인
   → 'dark'면 isDarkMode = true, 값이 없거나 'light'면 false (기본: 라이트)
2. init()에서 state.isDarkMode 확인
   → true : <html>에 dark 클래스 추가, 버튼 아이콘 ☀️
   → false: dark 클래스 제거, 버튼 아이콘 🌙
3. html.dark의 CSS 변수가 적용되며 전체 색상 변경

[버튼 클릭 → toggleTheme()]
4. state.isDarkMode 반전
5. 2번과 같은 방식으로 클래스·아이콘 변경
6. localStorage에 'dark' / 'light' 저장 → 새로고침 후에도 유지
```

### 5. 스크롤 기능 분리

스크롤 관련 기능 세 가지는 담당하는 곳을 나눴습니다.

| 기능 | 담당 | 동작 |
|---|---|---|
| 메뉴 클릭 시 섹션 이동 | CSS `html { scroll-behavior: smooth; }` | `<a href="#about">` 클릭 시 브라우저가 부드럽게 이동 |
| 스크롤 위치에 따른 UI 변경 | JS `handleScroll()` | `scrollY > 60` → 헤더에 `scrolled` (그림자)<br>`scrollY > 300` → 스크롤 탑 버튼에 `show` |
| 맨 위로 이동 | JS `scrollToTop()` | `window.scrollTo({ top: 0, behavior: 'smooth' })` |

→ **감지**(`handleScroll`)와 **동작**(`scrollToTop`)이 분리되어 있어, 버튼이 나타나는 기준을 바꿔도 이동 기능에는 영향이 없습니다.

### 6. GitHub API 연동

#### `fetchProjects()` 처리 단계

| 단계 | 역할 | 코드 |
|---|---|---|
| ① 로딩 렌더링 | 요청 전 로딩 UI 표시 | `projectsContainer.innerHTML = '<div class="loading">...'` |
| ② API 요청 | 저장소 목록 요청 | `await fetch(url)` |
| ③ 응답 확인 | 실패 응답이면 에러로 전환 | `if (!response.ok) throw new Error(...)` |
| ④ 데이터 파싱 | JSON → 배열 | `await response.json()` |
| ⑤ 빈 상태 판단 | 저장소가 없으면 빈 상태 UI 후 종료 | `if (repos.length === 0) ... return` |
| ⑥ 데이터 변환 | 포크 저장소 제외 | `repos.filter(repo => !repo.fork)` |
| ⑦ 성공 렌더링 | 카드 HTML 생성 후 출력 | `.map(repo => \`<div class="project-card">...\`).join('')` |
| ⑧ 에러 렌더링 | ③ 또는 네트워크 오류 시 | `catch (error) { ... }` |

#### 상태별 UI 전환 조건

| 상태 | 전환 조건 | 표시되는 UI | CSS 클래스 |
|---|---|---|---|
| 🔄 로딩 | `fetchProjects()` 호출 직후 | "로딩 중..." | `.loading` |
| ✅ 성공 | `response.ok`이고 저장소가 1개 이상 | 프로젝트 카드 (이름, 설명, ⭐, 🍴) | `.project-card` |
| 📭 빈 상태 | `response.ok`이지만 배열 길이가 0 | "표시할 프로젝트가 없습니다." | `.empty-state` |
| ❌ 에러 | `response.ok`가 false(403 요청 한도 초과, 404 등) 또는 네트워크 오류 | "프로젝트를 불러올 수 없습니다." + 에러 내용 + 다시 시도 버튼 | `.error-state` |

> "다시 시도" 버튼은 `fetchProjects()`를 다시 호출하므로 **로딩 → 성공 / 빈 상태 / 에러** 순서로 다시 진행됩니다.

---

## 🔧 커스터마이징

**GitHub 사용자명 변경** – `js/script.js`의 `fetchProjects()` 안

```javascript
const username = 'moonlightleft-lab'; // 본인 GitHub 사용자명으로 변경
```

**색상 변경** – `css/style.css`의 변수만 수정하면 전체에 반영됩니다.

```css
:root {          /* 라이트 모드 */
    --primary-color: #2563eb;
    --secondary-color: #64748b;
}

html.dark {      /* 다크 모드 */
    --primary-color: #60a5fa;
    --secondary-color: #cbd5e1;
}
```

---

## 📸 스크린샷

| 라이트 모드 | 다크 모드 | 모바일 |
|---|---|---|
| ![라이트 모드](./images/스크린샷%20라이트모드.png) | ![다크 모드](./images/스크린샷%20다크모드.png) | ![모바일 화면](./images/스크린샷%20모바일.png) |