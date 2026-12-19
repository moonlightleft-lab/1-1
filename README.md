# 나를 소개하는 웹페이지 처음부터 만들기

외부 라이브러리 없이 **순수 HTML, CSS, JavaScript**만으로 만든 반응형 포트폴리오 웹사이트입니다.
"사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현하는 것을 목표로 했습니다.

🌐 **배포 URL** : https://moonlightleft-lab.github.io/1-1/

---

## 📑 목차

1. [용어 및 개념설명 바로가기](#용어-및-개념설명-바로가기)
2. [프로젝트 소개](#-프로젝트-소개)
3. [주요 기능](#-주요-기능)
4. [사용 기술 & 개발 환경](#-사용-기술--개발-환경)
5. [폴더 구조](#-폴더-구조)
6. [기준값 정리](#-기준값-정리)
7. [HTML 설계](#-html-설계)
8. [CSS 설계](#-css-설계)
9. [JavaScript 설계](#-javascript-설계)
10. [요구사항 체크리스트](#-요구사항-체크리스트)
11. [커스터마이징](#-커스터마이징)
12. [보너스 과제](#-보너스-과제)
13. [스크린샷](#-스크린샷)

---

## 용어 및 개념설명 바로가기

| 개념 | README 위치 |
|---|---|
| 이벤트 → 상태 변경 → 화면 업데이트 흐름 | [DOM 선택 → 이벤트 연결 흐름](#1-dom-선택--이벤트-연결-흐름), [상태 → 렌더링 흐름](#4-상태--렌더링-흐름-핸들러--state--렌더-함수) |
| `async/await`와 `try/catch`로 성공·실패 분기 | [응답 판정 순서](#응답-판정-순서) |
| `map`, `filter`로 GitHub 데이터를 카드로 변환 | [데이터 → 카드 변환 과정](#데이터--카드-변환-과정), [ES6+ 문법 & 배열 메서드](#2-es6-문법--배열-메서드) |
| Flexbox와 Grid의 적용 위치와 선택 이유 | [Flexbox vs Grid 선택 근거](#4-flexbox-vs-grid-선택-근거) |

---

## 📋 프로젝트 소개

| 학습 주제 | 이 프로젝트에서 적용한 부분 |
|---|---|
| HTML 시맨틱 태그 | `header` / `nav` / `main` / `section` / `article` / `footer`로 구조 설계 |
| CSS 레이아웃 & 반응형 | 모바일 퍼스트(768px·1024px) + Flexbox / Grid + CSS 변수 |
| DOM 조작 & 이벤트 | `querySelector` + `addEventListener` + `classList`, 이벤트 위임 |
| ES6+ 문법 | 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map` / `filter` / `forEach` |
| 비동기 처리 | `fetch` + `async/await` + `try/catch`로 GitHub API 호출 |
| 상태 관리 | `state` 객체 중앙 관리 + `localStorage` 저장 |

---

## ✨ 주요 기능

| 기능 | 설명 |
|---|---|
| **반응형 디자인** | 모바일 퍼스트, 768px 미만에서는 메뉴 숨김 + 햄버거 버튼, 768px 이상에서는 가로 메뉴 |
| **다크 모드** | 🌙 / ☀️ 버튼으로 전환, `localStorage`에 저장해 새로고침 후에도 유지, 저장값이 없으면 시스템 설정 감지 |
| **부드러운 스크롤** | 메뉴 클릭 시 해당 섹션으로 smooth 이동 |
| **네비게이션 스타일 변경** | 60px 이상 스크롤 시 네비게이션 배경색 변경 + 그림자 |
| **스크롤 탑 버튼** | 300px 이상 스크롤 시 표시, 클릭하면 맨 위로 이동 |
| **스크롤 애니메이션** | `IntersectionObserver`(threshold 0.2)로 요소가 화면에 보이면 아래에서 위로 나타남 |
| **GitHub API 연동** | 내 저장소 목록(포크 제외)을 카드로 표시, 로딩(스피너)/성공/빈 상태/에러 UI, 다시 시도 |
| **폼 유효성 검사** | 필수값·이메일 형식 실시간 검사, 입력 필드 아래 에러 메시지, 전송 성공 메시지 |
| **타이핑 효과** (보너스) | Hero 소개 문구가 깜빡이는 커서와 함께 한 글자씩 나타남 |

---

## 🛠 사용 기술 & 개발 환경

| 구분 | 내용 |
|---|---|
| 언어 | HTML5, CSS3, JavaScript (ES6+) |
| API | GitHub REST API (`https://api.github.com/users/moonlightleft-lab/repos`) |
| 개발 도구 | VS Code + Live Server (저장 시 브라우저 자동 새로고침) |
| 배포 | GitHub Pages |
| 브라우저 | 최신 Chrome 기준 동작 확인 |
| 외부 라이브러리 | 사용하지 않음 (React, jQuery, Bootstrap, Tailwind 등 미사용) |

---

## 📁 폴더 구조

```
1-1/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
└── README.md
```

| 경로 | 역할 | 내부 작성 순서 |
|---|---|---|
| `index.html` | 메인 페이지 (시맨틱 마크업) | `header` → `main`(Hero·About·Skills·Projects·Contact) → `footer` |
| `css/style.css` | 외부 스타일시트 | CSS 변수 → 기본(모바일) → `min-width: 768px` → `min-width: 1024px` |
| `js/script.js` | JavaScript (`defer`로 연결) | 설정값 → `state` → DOM 선택 → 초기화 → 이벤트 → 기능별 함수 |
| `images/` | 프로필 이미지, 스크린샷 | — |

```html
<link rel="stylesheet" href="css/style.css">
<script src="js/script.js" defer></script>
```

> `defer`를 붙이면 HTML을 모두 읽은 뒤 스크립트가 실행되므로, `querySelector`가 요소를 찾지 못하는 문제가 없습니다.

### 파일을 분리한 이유

| 파일 | 담당 | 한 줄 설명 |
|---|---|---|
| `index.html` | 구조 | 페이지에 **무엇이** 있는가 |
| `css/style.css` | 표현 | 그것이 **어떻게 보이는가** |
| `js/script.js` | 동작 | 사용자 행동에 **어떻게 반응하는가** |

1. **수정 범위가 좁아짐** – 색을 바꿀 때는 CSS만, 동작을 바꿀 때는 JS만 열면 됩니다. 한 파일에 섞여 있으면 스타일을 고치다 동작 코드를 건드릴 수 있습니다.
2. **브라우저 캐시** – 외부 파일은 브라우저가 한 번 내려받으면 저장해 두고 재사용합니다. HTML 안에 넣으면 페이지를 열 때마다 다시 받아야 합니다.
3. **역할 분담과 재사용** – 구조·디자인·동작을 각각 따로 작업하고 검토할 수 있고, 같은 CSS·JS 파일을 다른 페이지에서도 연결해 쓸 수 있습니다.

---

## 📏 기준값 정리

과제에서 "자유 변경 가능하나 README에 명시"하도록 한 값들입니다. 모두 `js/script.js` 맨 위 상수로 관리합니다.

| 항목 | 상수 | 값 | 선택 이유 |
|---|---|---|---|
| 네비게이션 배경색 변경 | `HEADER_SCROLL_OFFSET` | **60px** | 헤더 높이만큼 내려갔을 때 본문과 헤더를 구분 |
| 스크롤 탑 버튼 표시 | `SCROLL_TOP_OFFSET` | **300px** | 첫 화면을 어느 정도 벗어났을 때만 버튼 표시 |
| 스크롤 애니메이션 임계값 | `REVEAL_THRESHOLD` | **0.2** | 요소가 20% 보였을 때 실행 (과제 권장값 0.2 이상) |
| 타이핑 속도 | `TYPING_SPEED` | **100ms** | 한 글자씩 읽히면서도 문장이 1~2초 안에 완성되는 속도 |
| 브레이크포인트 | CSS 미디어 쿼리 | **768px / 1024px** | 과제 지정 태블릿 / 데스크톱 기준 |

---

## 🧱 HTML 설계

### 시맨틱 태그를 쓰는 이유

- **접근성** – 스크린 리더가 태그를 "랜드마크"로 인식해, 사용자가 머리말·메뉴·본문·하단으로 바로 건너뛸 수 있음
- **SEO** – 검색 엔진이 어떤 부분이 핵심 콘텐츠(`main`)이고 어떤 부분이 메뉴(`nav`)인지 구분 가능
- **유지보수** – `div`만 나열하는 것보다 코드 의도가 한눈에 보임

### 구조 설계 기준

1. 페이지를 **머리말(`header`) → 본문(`main`) → 꼬리말(`footer`)** 세 영역으로 나눔
2. 본문은 내용 주제별로 `section`을 나누고, 각 `section`에 `id`를 붙여 메뉴의 앵커 링크(`#about`)와 연결
3. 독립적으로 의미가 있는 콘텐츠(프로젝트 카드 하나)는 `article`로 감쌈

### 태그별 역할과 접근성 효과

| 태그 | 역할 | 이 프로젝트에서 담은 내용 | 접근성 효과 |
|---|---|---|---|
| `<header>` | 페이지 상단 영역 | 로고, 네비게이션, 다크 모드·햄버거 버튼 (`sticky`로 상단 고정) | "배너" 랜드마크 |
| `<nav>` | 주요 이동 링크 | 각 섹션으로 가는 앵커 링크 목록 (`ul > li > a`) | "탐색" 랜드마크, 메뉴 항목 수를 목록으로 읽어 줌 |
| `<main>` | 핵심 콘텐츠 (페이지당 1개) | 모든 `section`을 감쌈 | 메뉴를 건너뛰고 본문으로 바로 이동 |
| `<section>` | 주제별 영역 | `#hero`, `#about`, `#skills`, `#projects`, `#contact` | 섹션 제목(`h2`)으로 페이지를 훑어볼 수 있음 |
| `<article>` | 독립적인 콘텐츠 | GitHub 저장소 카드 1개 | 카드 하나하나를 별도 항목으로 인식 |
| `<form>` | 사용자 입력 | `#contact-form` (이름·이메일·메시지) | `label for`와 입력창 `id` 연결, 에러 시 `aria-invalid="true"` |
| `<footer>` | 하단 정보 | 저작권, 소셜 링크 | "콘텐츠 정보" 랜드마크 |

- 다크 모드 버튼: `aria-label="다크 모드 토글"` → 아이콘만 있어도 용도를 읽어 줌
- 햄버거 버튼: `aria-expanded` → 메뉴가 열렸는지 알려 줌 (JS가 상태에 맞춰 갱신)
- 모든 이미지에 의미 있는 `alt`, 모든 입력창에 `for-id`로 연결된 `<label>` 사용

```html
<header>
  <nav>
    <a class="logo" href="#hero">Logo</a>
    <ul class="nav-menu">
      <li><a href="#about">About</a></li>
      ...
    </ul>
  </nav>
</header>

<main>
  <section id="hero">...</section>
  <section id="about">...</section>
  <section id="skills">...</section>
  <section id="projects">
    <div id="projects-container">
      <article class="project-card">...</article>  <!-- JS가 생성 -->
    </div>
  </section>
  <section id="contact">
    <form id="contact-form">
      <label for="name">이름</label>
      <input id="name">
      ...
    </form>
  </section>
</main>

<footer>...</footer>
```

---

## 🎨 CSS 설계

### 1. CSS 변수 (라이트 `:root` / 다크 `[data-theme="dark"]`)

색상·폰트·간격은 모두 `:root`에 변수로 정의하고, 스타일에서는 값을 직접 쓰지 않고 `var(--변수)`로만 참조합니다.

| 분류 | 변수 | 용도 |
|---|---|---|
| 색상 | `--primary-color` | 로고, 버튼, 링크, 카드 제목 |
| | `--secondary-color` | 보조 텍스트, 카드 설명 |
| | `--text-color` / `--bg-color` | 본문 글자 / 배경 |
| | `--header-scrolled-bg` | 스크롤 시 네비게이션 배경 |
| | `--border-color` | 테두리, 카드·푸터 배경 |
| | `--error-color` / `--success-color` | 에러 문구 / 전송 성공 문구 |
| | `--on-primary-color` | primary 배경 위의 글자색 |
| | `--focus-ring` | 입력창 포커스 테두리 |
| 효과 | `--shadow`, `--shadow-hover`, `--transition` | 그림자, hover 그림자, 전환 효과 |
| 폰트 | `--font-family`, `--line-height`, `--font-size-base` / `-large` / `-xl` | 글꼴, 줄 간격, 1rem / 1.5rem / 2rem |
| 간격 | `--space-xs` ~ `--space-xl`, `--radius` | 0.5rem ~ 4rem 여백, 모서리 둥글기 |

**다크 모드는 같은 변수 이름에 값만 덮어씁니다.**

```css
:root {
    --primary-color: #2563eb;
    --bg-color: #ffffff;
}

[data-theme="dark"] {
    --primary-color: #60a5fa;
    --bg-color: #0f172a;
}
```

JS는 `<html>`에 `data-theme="dark"` 속성만 바꾸고, 색상 변경은 CSS 변수가 처리합니다. 컴포넌트마다 다크 모드 스타일을 따로 만들 필요가 없습니다.

### 2. 모바일 퍼스트 작성 순서

가장 작은 화면(모바일)의 스타일을 **기본값**으로 먼저 작성하고, 화면이 커질 때 필요한 스타일만 `min-width` 미디어 쿼리로 **추가**합니다.

| 순서 | 구간 | 하는 일 |
|---|---|---|
| ① | CSS 변수 | `:root`, `[data-theme="dark"]` |
| ② | 기본 스타일 (미디어 쿼리 없음) | **모바일 기준**: 메뉴 숨김 + 햄버거 버튼, 카드 1열, 세로 배치, 좁은 여백 |
| ③ | `@media (min-width: 768px)` | **태블릿**: 햄버거 → 가로 메뉴, 카드 2열, 버튼·About 가로 배치, 여백 확대 |
| ④ | `@media (min-width: 1024px)` | **데스크톱**: 제목 확대, 메뉴 간격 확대, 카드 3열 |

```css
/* ② 기본 = 모바일 */
.hamburger { display: flex; }
.nav-menu  { position: absolute; flex-direction: column; max-height: 0; overflow: hidden; }

/* ③ 태블릿 */
@media (min-width: 768px) {
    .hamburger { display: none; }
    .nav-menu  { position: static; flex-direction: row; max-height: none; }
}

/* ④ 데스크톱 */
@media (min-width: 1024px) {
    section h2 { font-size: var(--font-size-xl); }
    #hero h1   { font-size: 3rem; }
}
```

**모바일 퍼스트를 선택한 이유**

1. **성능** – 모바일 기기는 기본 스타일만 적용하고, 큰 화면용 스타일을 받았다가 다시 덮어쓰지 않음
2. **콘텐츠 우선순위** – 가장 좁은 화면에서 꼭 필요한 요소부터 배치하고, 넓은 화면에서 레이아웃을 늘려 감
3. **충돌이 적은 코드** – "작은 화면에서 숨겼다가 다시 보여주는" 대신 "큰 화면에서 추가"하는 한 방향 흐름
4. **유지보수** – 기본 스타일은 그대로 두고 각 구간에 필요한 규칙만 추가

| | 데스크톱 퍼스트 | 모바일 퍼스트 (이 프로젝트) |
|---|---|---|
| 기본 스타일 | 큰 화면 | 작은 화면 |
| 미디어 쿼리 | `max-width` (작아지면 덮어쓰기) | `min-width` (커지면 추가) |
| 모바일에서 적용되는 규칙 | 데스크톱 규칙 + 모바일 덮어쓰기 | 기본 규칙만 |

### 3. 브레이크포인트와 의도

| 구간 | 화면 폭 | 기준 기기 | 레이아웃 |
|---|---|---|---|
| 모바일 (기본) | 0 ~ 767px | 스마트폰 | 메뉴 숨김 + 햄버거, 카드 1열, Hero 버튼·About 세로 배치 |
| 태블릿 | 768 ~ 1023px | 태블릿 세로 | 가로 메뉴, 카드 2열, Hero 버튼·About 가로 배치 |
| 데스크톱 | 1024px 이상 | 태블릿 가로, 노트북 | 큰 제목, 넓은 메뉴 간격, 카드 3열 |

- **768px** – 로고·메뉴·테마 버튼을 한 줄에 둘 수 있는 폭이라 햄버거 메뉴를 가로 메뉴로 바꾸고, 300px 카드 2개가 들어갈 공간이 생깁니다.
- **1024px** – 콘텐츠 폭이 충분해 제목을 크게 키우고, 화면이 더 넓어지면 카드가 3열로 배치됩니다.

### 4. Flexbox vs Grid 선택 근거

> **한 방향 정렬이면 Flexbox, 행과 열을 함께 다뤄야 하면 Grid**

| | Flexbox | Grid |
|---|---|---|
| 방향 | 1차원 (가로 **또는** 세로) | 2차원 (가로 **와** 세로) |
| 장점 | 요소 크기에 맞춰 유연하게 늘고 줄며, `flex-direction`만 바꿔 가로↔세로 전환 | 칸 크기를 정해 두면 여러 줄이 되어도 열이 가지런히 맞음 |
| 단점 | 여러 줄이 되면 줄마다 정렬이 따로 놀아 열이 맞지 않음 | 한 줄 정렬에 쓰면 코드가 불필요하게 복잡함 |

| 레이아웃 | 사용 위치 | 선택 이유 |
|---|---|---|
| **Flexbox** | `nav` | 로고 왼쪽, 메뉴 오른쪽 (`justify-content: space-between`) |
| | `.nav-menu` | 모바일 세로 메뉴 ↔ 태블릿 이상 가로 메뉴를 `flex-direction`만 바꿔 전환 |
| | `#hero` | 제목·소개·버튼을 세로로 쌓고 중앙 정렬 |
| | `.cta-buttons`, `#about`, `.about-content` | 모바일 세로 → 태블릿 이상 가로로 방향만 전환 |
| | `.project-stats`, `.social-links` | 요소 몇 개를 한 줄로 정렬 |
| **Grid** | `#projects-container` | `auto-fit` + `minmax`로 화면 폭에 따라 카드 열 개수 자동 결정 |
| | `.skills-list` | 기술 항목을 같은 크기 칸으로 여러 줄 배치 |

```css
nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

#projects-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: var(--space-lg);
}
```

### 5. 시각 효과

| 대상 | 효과 |
|---|---|
| 버튼 `.btn` | hover 시 살짝 위로 이동 + 그림자, `transition` 적용 |
| 프로젝트 카드 `.project-card` | 기본 `box-shadow`, hover 시 위로 이동 + 그림자 진하게 |
| 스킬 항목 `.skill-item` | hover 시 primary 색 배경으로 전환 |
| 스크롤 애니메이션 `.reveal` | 투명 + 30px 아래 → `.visible`이 붙으면 제자리로 나타남 |
| 로딩 스피너 `.spinner` | `@keyframes`로 회전 |

> 운영체제에서 "동작 줄이기"를 켠 사용자에게는 `prefers-reduced-motion`으로 애니메이션을 끕니다.

---

## ⚙️ JavaScript 설계

### 1. DOM 선택 → 이벤트 연결 흐름

```
① querySelector로 요소 선택      const themeToggle = document.querySelector('.theme-toggle');
② addEventListener로 이벤트 연결  themeToggle.addEventListener('click', toggleTheme);
③ 핸들러에서 state 변경            state.isDarkMode = !state.isDarkMode;
④ 렌더 함수에서 DOM 변경           textContent / innerHTML / classList / dataset
```

| DOM API | 사용 위치 |
|---|---|
| `querySelector` | 버튼, 메뉴, 폼, 컨테이너 등 단일 요소 선택 |
| `querySelectorAll` | 스크롤 애니메이션 대상 요소들, 렌더링된 프로젝트 카드들 |
| `textContent` | 테마 아이콘(🌙/☀️), 폼 에러 메시지, 전송 성공 메시지 |
| `innerHTML` | Projects 영역의 로딩/카드/빈 상태/에러 UI |
| `classList.add` | 스크롤 애니메이션 `.reveal`, `.visible`, 성공 메시지 `.show` |
| `classList.remove` | 성공 메시지 숨김 |
| `classList.toggle` | 햄버거·메뉴 `.active`, 헤더 `.scrolled`, 스크롤 탑 `.show`, 폼 `.error` |

| 이벤트 | 사용 위치 |
|---|---|
| `click` | 다크 모드, 햄버거, 메뉴 링크, 스크롤 탑, 다시 시도 버튼 |
| `submit` | 문의 폼 제출 (`event.preventDefault()`로 새로고침 방지) |
| `scroll` | 네비게이션 배경색, 스크롤 탑 버튼 표시 |
| `input` / `focusout` | 폼 필드 실시간 검증 |

### 2. ES6+ 문법 & 배열 메서드

| 문법 | 왜 필요한가 | 코드 예시 |
|---|---|---|
| `const` / `let` | `var`는 블록을 무시하고 재선언이 가능해 실수가 생김. 바뀌지 않는 값은 `const`로 보호 | 전체 코드에서 `var` 미사용 |
| 화살표 함수 | 콜백을 짧게 작성 | `elements.forEach(element => { ... })` |
| 템플릿 리터럴 | 변수를 넣은 HTML을 읽기 쉽게 생성 | `` `<span>⭐ ${stars}</span>` `` |
| 구조분해 할당 | 객체에서 필요한 값만 꺼내 변수 이름을 줄임 | `const { id, value } = event.target;` |
| | | `.map(({ name, description, html_url }) => ...)` |
| | | `entries.forEach(({ isIntersecting, target }) => ...)` |
| `filter` | 조건에 맞는 항목만 남김 | `repos.filter(({ fork }) => !fork)` → 포크 저장소 제외 |
| `map` | 배열을 다른 형태로 변환 | 원본 데이터 → 화면용 데이터, 화면용 데이터 → 카드 HTML |
| `forEach` | 배열 순회 | 애니메이션 대상 등록, 폼 필드 에러 초기화 |
| `every` | 모든 항목이 조건을 만족하는지 확인 | `results.every(Boolean)` → 세 필드 모두 통과했는지 |

### 3. 상태 객체 중앙 관리

화면을 바꾸는 값은 모두 하나의 `state` 객체에 모아 관리합니다.

```javascript
const state = {
    isDarkMode: ...,      // 테마 (저장값 → 없으면 시스템 설정)
    isMenuOpen: false,    // 모바일 메뉴 열림 여부
    isInitialized: false, // 이벤트 중복 등록 방지

    projects: [],         // 화면에 표시할 프로젝트 데이터
    apiStatus: 'idle',    // 'idle' | 'loading' | 'success' | 'empty' | 'error'
    apiError: '',         // 에러 메시지

    formData:   { name: '', email: '', message: '' },
    formErrors: { name: null, email: null, message: null },
    isSubmitted: false    // 전송 성공 메시지 표시 여부
};
```

```
이벤트 발생 → 핸들러가 state 변경 → 렌더 함수가 state를 읽어 DOM 업데이트 → CSS가 화면에 반영
```

**state로 렌더링을 관리하면 좋은 점**

- **화면 = state의 결과** – 렌더 함수는 state만 보고 그리므로, 같은 state면 항상 같은 화면
- **렌더 함수 재사용** – 페이지 로드와 버튼 클릭이 같은 `renderTheme()`을 호출해 결과가 다를 수 없음
- **필요한 부분만 다시 그림** – 메뉴가 바뀌면 `renderMenu()`만, 이메일 에러가 바뀌면 `renderFieldError('email')`만 실행
- **디버깅이 쉬움** – 콘솔에서 `state`만 출력하면 현재 화면 상태를 확인 가능
- **React로 이어짐** – React의 `useState` + 렌더링 흐름과 같은 구조

**그냥 변수로 만들면 안 될까?**

`let isDarkMode = false;`처럼 따로 선언해도 **동작은 똑같습니다.** 객체로 모은 이유는 동작이 아니라 **관리** 때문입니다.

| | 변수를 따로 선언 | `state` 객체로 모음 |
|---|---|---|
| 현재 상태 파악 | 파일 곳곳에 흩어진 변수를 찾아야 함 | `state` 하나만 보면 됨 (`console.log(state)`) |
| 상태와 다른 값 구분 | `themeToggle`(DOM 요소), `HEADER_SCROLL_OFFSET`(설정값)과 섞임 | `state.`이 붙은 값만 화면을 결정한다는 규칙이 생김 |
| 묶음 처리 | 폼 초기화 시 변수 6개를 하나씩 비워야 함 | `state.formData = {...}`, `state.formErrors = {...}` 두 줄 |
| 기능이 늘어날 때 | 전역 변수가 계속 늘어나 이름이 겹칠 위험 | 관련 값끼리 `formData`, `formErrors`처럼 묶어서 확장 |

> `const state`인데 값을 바꿀 수 있는 이유: `const`는 `state`라는 이름이 **다른 객체를 가리키지 못하게** 막을 뿐, 객체 **안의 속성**(`state.isDarkMode`)은 바꿀 수 있습니다.

### 4. 상태 → 렌더링 흐름 (핸들러 ↔ state ↔ 렌더 함수)

| # | 기능 | 이벤트 | 핸들러 | 변경되는 state | 렌더 함수 | 화면 반영 |
|---|---|---|---|---|---|---|
| 1 | 다크 모드 | 테마 버튼 `click` | `toggleTheme()` | `isDarkMode` (+ `localStorage`) | `renderTheme()` | `data-theme` 변경 → CSS 변수로 전체 색상 변경 |
| 2 | API 호출 | 페이지 로드 / 다시 시도 `click` | `loadProjects()` | `apiStatus`, `projects`, `apiError` | `renderProjects()` | 로딩 / 카드 / 빈 상태 / 에러 UI |
| 3 | 폼 입력 | 입력창 `input` / `focusout` | `handleFieldEvent()` | `formData`, `formErrors` | `renderFieldError()` | 필드 아래 에러 메시지 표시/숨김, 빨간 테두리 |
| 4 | 폼 제출 | 폼 `submit` | `handleFormSubmit()` | `formErrors`, `isSubmitted` | `renderFieldError()`, `renderFormSuccess()` | 에러 표시 또는 전송 성공 메시지 |
| 5 | 햄버거 메뉴 | 햄버거 `click` / 메뉴 링크 `click` | `toggleMenu()` / `closeMenu()` | `isMenuOpen` | `renderMenu()` | `.nav-menu.active`로 메뉴 펼침/접힘 |

### 5. 이벤트 처리 방식 선택 이유

**`addEventListener`를 선택한 이유 (HTML `onclick` 속성 대신)**

| # | 이유 | 이 프로젝트에서의 적용 |
|---|---|---|
| 1 | **구조와 동작의 분리** | HTML에는 `onclick`을 한 줄도 쓰지 않고, 모든 이벤트를 `attachEventListeners()` 한 곳에서 등록 |
| 2 | **이벤트 위임 가능** | 버블링을 이용해 부모 요소 하나에서 여러 자식의 이벤트를 처리 (아래 표) |
| 3 | **중복 등록 제어와 옵션 설정** | 같은 요소에 여러 동작을 등록하거나 `removeEventListener`로 해제할 수 있고, `{ passive: true }` 같은 옵션 지정 가능 |

**이벤트 위임 적용 위치**

| 부모 요소 | 처리하는 자식 | 위임한 이유 |
|---|---|---|
| `.nav-menu` | 모든 메뉴 링크 `a` | 링크마다 리스너를 붙이지 않고 1개로 처리, 메뉴가 늘어나도 코드 수정 불필요 |
| `#projects-container` | "다시 시도" 버튼 `.retry-btn` | `innerHTML`로 매번 새로 만들어지는 버튼도 다시 연결할 필요 없음 |
| `#contact-form` | 이름·이메일·메시지 입력창 | 리스너 6개(3개 × input/blur)를 2개로 줄이고, `validators` 객체로 필드별 검증 함수 선택 |

> `blur`는 버블링되지 않아 위임할 수 없으므로, 같은 시점에 발생하면서 버블링되는 `focusout`을 사용했습니다.

**중복 등록·중복 실행 방지**

| 상황 | 방지 방법 |
|---|---|
| `init()`이 두 번 호출되어 리스너가 2번 등록되는 경우 | `state.isInitialized` 플래그로 두 번째 호출부터 무시 |
| 다시 렌더링된 요소에 리스너를 또 붙이는 경우 | 이벤트 위임으로 부모에 **한 번만** 등록 |
| "다시 시도" 연타로 API가 여러 번 요청되는 경우 | `state.apiStatus === 'loading'`이면 `loadProjects()` 즉시 종료 (레이트 리밋 보호) |

### 6. 테마 적용 순서

```
[페이지 로드]
1. localStorage('theme') 확인
   → 'dark' / 'light' 저장값이 있으면 그 값 사용
   → 없으면 prefers-color-scheme으로 시스템 다크 모드 여부 감지
2. state.isDarkMode에 반영
3. init() → renderTheme()
   → <html data-theme="dark|light"> 설정 + 아이콘 ☀️ / 🌙
4. [data-theme="dark"]의 CSS 변수가 적용되며 전체 색상 변경

[버튼 클릭 → toggleTheme()]
5. state.isDarkMode 반전
6. localStorage에 'dark' / 'light' 저장 → 새로고침 후에도 유지
7. renderTheme() → 3~4번과 같은 방식으로 화면 갱신
```

### 7. 스크롤 기능 분리

| 기능 | 담당 | 기준 | 동작 |
|---|---|---|---|
| 메뉴 클릭 시 섹션 이동 | CSS `scroll-behavior: smooth` | 앵커 링크 클릭 | 해당 `section`으로 부드럽게 이동 |
| 네비게이션 스타일 변경 | JS `handleScroll()` | `scrollY > 60` | 헤더에 `.scrolled` → 배경색 변경 + 그림자 |
| 스크롤 탑 버튼 표시 | JS `handleScroll()` | `scrollY > 300` | 버튼에 `.show` → 표시 |
| 맨 위로 이동 | JS `scrollToTop()` | 버튼 클릭 | `window.scrollTo({ top: 0, behavior: 'smooth' })` |
| 스크롤 애니메이션 | JS `initScrollAnimation()` | 요소가 20% 보임 (`threshold: 0.2`) | `.visible` 추가 → 나타남, 이후 관찰 해제 |

- **감지와 동작 분리** – `handleScroll()`은 표시 여부만, `scrollToTop()`은 이동만 담당
- **`scroll` 이벤트 vs `IntersectionObserver`** – 위치 숫자(60px, 300px) 기준은 `scroll` 이벤트로, "요소가 보이는가" 기준은 스크롤마다 계산하지 않는 `IntersectionObserver`로 처리
- **애니메이션 대상** – Hero는 첫 화면이라 제외하고, 각 섹션의 내용과 프로젝트 카드(렌더링 후 등록)를 관찰합니다. 섹션 전체가 아니라 내부 요소를 관찰해, 카드가 많아 섹션이 길어져도 20% 기준을 채울 수 있습니다.
- **새로고침 대응** – `init()`에서 `handleScroll()`을 한 번 호출해 중간 위치에서 새로고침해도 상태가 바로 맞춰집니다.

### 7-1. 타이핑 효과 (보너스)

Hero의 소개 문구(`#hero p`)를 한 글자씩 보여 줍니다.

```
[init() → startTyping()]
1. HTML에 적힌 원래 문구를 읽어 둠 → fullText
2. 문구를 비우고 .typing 클래스 추가 → CSS ::after로 깜빡이는 커서 '|' 표시
3. setInterval로 100ms마다 fullText.slice(0, index)를 textContent에 넣음
4. 마지막 글자까지 쓰면 clearInterval로 반복 중지 + .typing 제거(커서 숨김)
```

- **문구는 HTML에 그대로 둠** – JS가 꺼져 있거나 실패해도 문장이 보이고, 문구를 바꿀 때 HTML만 고치면 됩니다.
- **접근성** – 글자가 바뀌는 동안 화면 낭독기가 조각난 글자를 읽지 않도록 `aria-label`에 완성된 문장을 넣었습니다.
- **움직임 줄이기 설정 존중** – `prefers-reduced-motion`이 켜져 있으면 타이핑 없이 문장을 바로 표시합니다.
- **레이아웃 고정** – 글자가 0개일 때도 커서가 한 줄을 차지해, 아래 버튼이 위아래로 들썩이지 않습니다.
- **state에 넣지 않은 이유** – 몇 번째 글자까지 썼는지(`index`)는 잠깐 쓰이는 연출용 값이고, 다른 기능이 읽지 않아 함수 안의 지역 변수로 두었습니다.

### 8. GitHub API 연동

#### 함수 역할 분리

| 구분 | 함수 | 하는 일 |
|---|---|---|
| **API 처리** | `fetchRepos(username)` | 요청 → 응답 판정 → JSON 반환 |
| **데이터 변환** | `toProjects(repos)` | 포크 제외(`filter`), 필요한 필드만 추출(`map` + 구조분해) |
| **렌더링** | `createProjectCard(project)` | 프로젝트 1개 → `<article>` 카드 HTML 1개 |
| | `renderProjects()` | `state.apiStatus`에 맞는 UI 출력 |
| **흐름 제어** | `loadProjects()` | 위 함수들을 순서대로 호출하고 `state` 갱신 |

#### 응답 판정 순서

```javascript
async function fetchRepos(username) {
    const response = await fetch(`https://api.github.com/users/${username}/repos`);

    // ① 403: 인증 없는 요청 한도(시간당 60회) 초과
    if (response.status === 403) {
        throw new Error('GitHub API 요청 한도(시간당 60회)를 초과했습니다. ...');
    }

    // ② 그 밖의 실패 응답(404 사용자 없음 등)
    if (!response.ok) {
        throw new Error(`HTTP 에러! 상태: ${response.status}`);
    }

    // ③ 성공 → JSON 배열 반환 (빈 배열일 수도 있음)
    return response.json();
}

async function loadProjects() {
    if (state.apiStatus === 'loading') return; // 중복 요청 방지

    state.apiStatus = 'loading';
    renderProjects();

    try {
        const repos = await fetchRepos(GITHUB_USERNAME);
        state.projects = toProjects(repos);
        // ④ 포크를 제외한 "후"의 개수로 성공 / 빈 상태 판단
        state.apiStatus = state.projects.length > 0 ? 'success' : 'empty';
    } catch (error) {
        // ⑤ 응답 실패 또는 네트워크 오류
        state.apiError = error.message;
        state.apiStatus = 'error';
    }

    renderProjects();
}
```

**"응답 실패"와 "빈 배열"의 차이**
- **응답 실패** – 데이터를 받지 못함 (`response.ok === false` 또는 네트워크 오류) → **에러** 화면 + 다시 시도 버튼
- **빈 배열** – 요청은 성공했지만 보여줄 저장소가 없음 → 오류가 아니므로 **빈 상태** 안내만 표시
- 포크 저장소만 있는 경우도 빈 상태가 되도록, 포크를 제외한 **후에** 개수를 확인합니다.

#### 데이터 → 카드 변환 과정

```
GitHub API 원본 (저장소마다 필드 수십 개)
   │  toProjects()
   │    filter(({ fork }) => !fork)       → 포크 제외
   │    map(({ name, ... }) => ({ ... })) → 필요한 5개 필드만 남김
   ▼
{ name, description, url, stars, forks }
   │  createProjectCard() → 템플릿 리터럴로 <article> 카드 1개 생성
   ▼
'<article class="project-card">...</article>'
   │  renderProjects() → map(createProjectCard).join('')
   ▼
#projects-container에 카드 목록 출력 → 카드마다 스크롤 애니메이션 등록
```

- 원본 데이터를 바로 HTML로 만들지 않고 **화면용 데이터로 먼저 변환**해, 카드 디자인을 바꿔도 변환 코드는 그대로 둡니다.
- 설명이 없는 저장소는 `'설명 없음'`으로 채우고, 저장소 이름은 GitHub 페이지 링크로 연결합니다.
- 이름·설명은 `escapeHTML()`을 거쳐 출력해 특수문자가 HTML 태그로 해석되지 않게 했습니다.

#### 상태별 UI 전환 조건

| 상태 | 전환 조건 | 표시되는 UI | CSS 클래스 |
|---|---|---|---|
| 🔄 로딩 | `loadProjects()` 시작 직후 | 회전 스피너 + "로딩 중..." | `.loading`, `.spinner` |
| ✅ 성공 | 응답 성공 + 포크 제외 후 1개 이상 | 프로젝트 카드 (이름, 설명, ⭐, 🍴) | `.project-card` |
| 📭 빈 상태 | 응답 성공 + 포크 제외 후 0개 | "표시할 프로젝트가 없습니다." | `.empty-state` |
| ❌ 에러 | 403(레이트 리밋), 404 등 실패 응답 또는 네트워크 오류 | "프로젝트를 불러올 수 없습니다." + 원인 + 다시 시도 버튼 | `.error-state` |

**다시 시도 후 흐름**

```
❌ 에러 → "다시 시도" 클릭 → handleProjectsClick() (이벤트 위임)
→ loadProjects() 재호출 (요청 중이면 무시)
→ 🔄 로딩 → ✅ 성공 / 📭 빈 상태 / ❌ 에러 중 하나로 다시 전환
```

### 9. 폼 유효성 검사

| 필드 | 검증 함수 | 조건 | 에러 메시지 |
|---|---|---|---|
| 이름 | `validateName()` | 앞뒤 공백 제외 1글자 이상 | "이름을 입력해주세요." |
| 이메일 | `validateEmail()` | ① 앞뒤 공백 제외 1글자 이상 | "이메일을 입력해주세요." |
| | | ② `아이디@도메인.최상위도메인` 형식 (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) | "유효한 이메일 형식이 아닙니다." |
| 메시지 | `validateMessage()` | 앞뒤 공백 제외 1글자 이상 | "메시지를 입력해주세요." |

| 시점 | 이벤트 | 동작 |
|---|---|---|
| 입력할 때마다 | `input` | 해당 필드만 즉시 검증 |
| 필드를 벗어날 때 | `focusout` | 입력하지 않고 지나친 필드도 에러 표시 |
| 제출할 때 | `submit` | `event.preventDefault()` 후 세 필드 **모두** 검사 → 하나라도 실패하면 제출 불가, 모두 통과하면 폼 초기화 + 성공 메시지 |

- 에러 메시지는 각 입력 필드 바로 아래(`#name-error` 등)에 표시됩니다.
- 검증 함수는 `state.formErrors`에 기록하고 `true/false`만 반환하며, 화면 처리는 렌더 함수가 맡아 세 시점에서 그대로 재사용합니다.

---

## ✅ 요구사항 체크리스트

미션의 기능 요구사항과 구현 위치입니다.

### 프로젝트 기본 구성

| 요구사항 | | 구현 |
|---|---|---|
| `index.html`, `css/`, `js/`, `images/` 분리 | ✅ | [폴더 구조](#-폴더-구조) |
| 외부 스타일시트·JS 파일 연결 | ✅ | `<link rel="stylesheet">`, `<script defer>` |
| VS Code + Live Server 개발 환경 | ✅ | [사용 기술 & 개발 환경](#-사용-기술--개발-환경) |

### HTML 구조

| 요구사항 | | 구현 |
|---|---|---|
| 시맨틱 태그 (`header`, `nav`, `main`, `section`, `article`, `footer`) | ✅ | `article`은 프로젝트 카드로 JS가 생성 |
| Hero (인사말, CTA 버튼) | ✅ | `#hero` – 인사말 + "프로젝트 보기" / "연락하기" |
| About (자기소개, 프로필 이미지) | ✅ | `#about` – `images/profile.jpg` |
| Skills (기술 스택 목록) | ✅ | `#skills` – `.skills-list` |
| Projects (GitHub API 연동 카드) | ✅ | `#projects` – `#projects-container` |
| Contact (문의 폼) | ✅ | `#contact` – `#contact-form` |
| Footer (저작권, 소셜 링크) | ✅ | `footer` – 저작권 + GitHub / LinkedIn |
| 네비게이션 앵커 링크 | ✅ | `#hero`, `#about`, `#skills`, `#projects`, `#contact` |
| 모든 이미지에 의미 있는 `alt` | ✅ | `alt="프로필 사진"` |
| `<label>` for-id 연결 | ✅ | `name`, `email`, `message` |

### CSS 스타일링

| 요구사항 | | 구현 |
|---|---|---|
| 외부 스타일시트 `css/style.css` | ✅ | |
| CSS 변수(`:root`)로 색상·폰트·간격 정의 | ✅ | [CSS 변수](#1-css-변수-라이트-root--다크-data-themedark) |
| 다크 모드 변수 `[data-theme="dark"]` | ✅ | 같은 변수 이름에 값만 덮어쓰기 |
| 네비게이션 Flexbox (로고 왼쪽, 메뉴 오른쪽) | ✅ | `nav { justify-content: space-between; }` |
| Projects 카드 Grid (`auto-fit`, `minmax`) | ✅ | `#projects-container` |
| 모바일 퍼스트 | ✅ | [모바일 퍼스트 작성 순서](#2-모바일-퍼스트-작성-순서) |
| 브레이크포인트 768px / 1024px | ✅ | `@media (min-width: 768px)`, `@media (min-width: 1024px)` |
| 모바일에서 메뉴 숨김 + 햄버거 버튼 | ✅ | 768px 미만 |
| 버튼·카드 hover + `transition` | ✅ | `.btn:hover`, `.project-card:hover` |
| 카드 `box-shadow` | ✅ | `.project-card` |

### JavaScript 기초

| 요구사항 | | 구현 |
|---|---|---|
| `defer`로 연결 | ✅ | `<script defer src="js/script.js">` |
| `var` 없이 `const`, `let`만 사용 | ✅ | 전체 코드에 `var` 없음 |
| HTML `onclick` 없이 `addEventListener` | ✅ | `attachEventListeners()`에서 일괄 등록 |
| `querySelector`, `querySelectorAll` | ✅ | [DOM 선택 → 이벤트 연결 흐름](#1-dom-선택--이벤트-연결-흐름) |
| `textContent`, `innerHTML` | ✅ | 테마 아이콘·에러 문구 / Projects 영역 |
| `classList.add`, `remove`, `toggle` | ✅ | 애니메이션 / 성공 메시지 / 메뉴·헤더·폼 |
| `click`, `submit`, `scroll`, `input` 이벤트 | ✅ | `focusout`도 함께 사용 |
| `event.preventDefault()` | ✅ | `handleFormSubmit()` |

### 인터랙션

| 요구사항 | | 구현 |
|---|---|---|
| 햄버거 메뉴 토글 (`classList.toggle('active')`) | ✅ | `toggleMenu()` → `renderMenu()` |
| 부드러운 스크롤 | ✅ | `html { scroll-behavior: smooth; }` |
| 스크롤 탑 버튼 (300px) | ✅ | `handleScroll()`, `scrollToTop()` |
| 네비게이션 스타일 변경 (60px) | ✅ | `handleScroll()` → `header.scrolled` |
| 다크 모드 + `localStorage` 유지 | ✅ | `toggleTheme()` → `renderTheme()` |
| 스크롤 애니메이션 (threshold 0.2) | ✅ | `initScrollAnimation()` |
| 문의 폼 (이름, 이메일, 메시지) | ✅ | `#contact-form` |
| 필수값 검증 | ✅ | `validateName()`, `validateEmail()`, `validateMessage()` |
| 이메일 형식 검증 | ✅ | `EMAIL_REGEX` |
| 입력 필드 근처 에러 메시지 | ✅ | `#name-error` 등, `renderFieldError()` |
| 제출 시 `preventDefault()` + 성공 메시지 | ✅ | `handleFormSubmit()` → `renderFormSuccess()` |

### ES6+ 문법 & 배열 메서드

| 요구사항 | | 구현 |
|---|---|---|
| 화살표 함수 | ✅ | `filter`, `map`, `forEach` 콜백 등 |
| 템플릿 리터럴로 HTML 생성 | ✅ | `createProjectCard()`, `renderProjects()` |
| 구조분해 할당 | ✅ | `const { id, value } = event.target` 등 |
| `map` – GitHub 데이터를 카드로 변환 | ✅ | `toProjects()`, `state.projects.map(createProjectCard)` |
| `filter` – 조건에 맞는 프로젝트만 표시 | ✅ | 포크 저장소 제외 |
| `forEach` – 배열 순회 | ✅ | 애니메이션 대상 등록, 폼 에러 초기화 |

### 비동기 처리 & API 연동

| 요구사항 | | 구현 |
|---|---|---|
| `fetch` + `async/await` | ✅ | `fetchRepos()`, `loadProjects()` |
| 엔드포인트 `https://api.github.com/users/{아이디}/repos` | ✅ | `GITHUB_USERNAME` = `moonlightleft-lab` |
| 로딩 상태 (스피너 / "로딩 중...") | ✅ | |
| 성공 상태 (카드 리스트) | ✅ | |
| 에러 상태 ("프로젝트를 불러올 수 없습니다" + 재시도 버튼) | ✅ | 원인 문구 함께 표시 |
| 빈 상태 ("표시할 프로젝트가 없습니다") | ✅ | 포크 제외 후 0개일 때 |
| `try/catch` 에러 처리 | ✅ | `loadProjects()` |
| 레이트 리밋(403) 시 에러 UI | ✅ | `fetchRepos()`에서 403 먼저 판정 |

### 상태 관리 패턴

| 요구사항 | | 구현 |
|---|---|---|
| "상태 → 렌더링" 흐름 3가지 이상 | ✅ | 5가지 – [상태 → 렌더링 흐름](#4-상태--렌더링-흐름-핸들러--state--렌더-함수) |

### 배포와 제약 사항

| 요구사항 | | 구현 |
|---|---|---|
| GitHub Pages 배포 | ✅ | https://moonlightleft-lab.github.io/1-1/ |
| README (프로젝트 설명, 사용 기술, 배포 URL, 스크린샷) | ✅ | 이 문서 |
| 외부 라이브러리 미사용 | ✅ | 순수 HTML / CSS / JavaScript |
| 인라인 스타일(`style="..."`) 미사용 | ✅ | |

---

## 🔧 커스터마이징

```javascript
const GITHUB_USERNAME = 'moonlightleft-lab'; // 본인 GitHub 사용자명
const HEADER_SCROLL_OFFSET = 60;             // 네비게이션 배경색이 바뀌는 위치(px)
const SCROLL_TOP_OFFSET = 300;               // 스크롤 탑 버튼이 나타나는 위치(px)
const REVEAL_THRESHOLD = 0.2;                // 스크롤 애니메이션 임계값
const TYPING_SPEED = 100;                    // 타이핑 효과 글자 간격(ms)
```

색상은 `css/style.css`의 변수만 바꾸면 전체에 반영됩니다.

```css
:root               { --primary-color: #2563eb; }  /* 라이트 모드 */
[data-theme="dark"] { --primary-color: #60a5fa; }  /* 다크 모드 */
```

---

## 🎁 보너스 과제
| 과제 | 구현 여부 | 비고 |
|---|---|---|
| 프로젝트 필터링 | ❌ | 미구현 |
| 타이핑 효과 | ✅ | Hero 소개 문구, `startTyping()` ([7-1](#7-1-타이핑-효과-보너스)) |
| 폼 실제 전송 | ❌ | 미구현 |
| 시스템 다크 모드 감지 | ✅ | prefers-color-scheme 사용 |

---

## 📸 스크린샷

| 데스크톱 (라이트 모드) | 다크 모드 | 모바일 |
|---|---|---|
| ![데스크톱 라이트 모드](./images/스크린샷%20라이트모드.png) | ![다크 모드](./images/스크린샷%20다크모드.png) | ![모바일 화면](./images/스크린샷%20모바일.png) |
