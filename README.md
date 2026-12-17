# 나를 소개하는 웹페이지

순수 HTML, CSS, JavaScript로 만든 반응형 포트폴리오 웹사이트입니다.

## 🌐 배포 URL

https://moonlightleft-lab.github.io/1-1/

## 📋 프로젝트 소개

이 프로젝트는 다음을 학습하기 위해 만들었습니다:
- HTML 시맨틱 태그와 구조 설계
- CSS Flexbox/Grid를 이용한 반응형 레이아웃
- JavaScript DOM 조작과 이벤트 처리
- 비동기 처리 (fetch, async/await)
- 외부 API 연동 (GitHub API)
- 상태 관리와 localStorage

## ✨ 주요 기능

### 1. 반응형 디자인
- 모바일, 태블릿, 데스크톱 모두 최적화
- 모바일에서 햄버거 메뉴 활성화

### 2. 다크 모드
- 🌙 버튼으로 테마 전환
- localStorage에 설정 저장 (새로고침 후에도 유지)

### 3. 부드러운 스크롤
- 네비게이션 메뉴 클릭 시 부드럽게 이동
- 스크롤 애니메이션

**구현 방식:**
- 메뉴 클릭 → `window.scrollTo({ top: 0, behavior: 'smooth' });` 실행
- IntersectionObserver로 화면에 나타나는 요소에 애니메이션 적용
- 트리거: 요소가 화면의 20% 이상 보일 때


### 4. GitHub API 연동
- 본인의 GitHub 저장소 목록을 자동으로 가져옴
- 프로젝트 카드에 별 개수, 포크 수 표시
- 로딩/성공/에러/빈 상태 UI 처리

### 5. 폼 유효성 검사
- 이름, 이메일, 메시지 필드 검증
- 이메일 형식 확인
- 에러 메시지 표시

### 6. 스크롤 탑 버튼
- 300px 이상 스크롤 시 나타남
- 클릭하면 맨 위로 부드럽게 이동

## 🛠 사용 기술

- **HTML5** - 시맨틱 마크업
- **CSS3** - Flexbox, Grid, 미디어 쿼리, CSS 변수
- **JavaScript (ES6+)** - 화살표 함수, async/await, 구조분해 할당
- **GitHub API** - 저장소 데이터 조회
- **GitHub Pages** - 배포

## 📁 프로젝트 구조


## 🎯 배운 핵심 개념

### 1. 이벤트 → 상태 → 렌더링 흐름
사용자가 버튼을 클릭하면:
1. 이벤트 리스너가 감지
2. 상태 변수(isDarkMode, isMenuOpen 등)가 변경
3. DOM이 업데이트되어 화면이 변함

**구체적 예시 (다크 모드 토글):**

| 단계 | 코드 위치 | 역할 |
|---|---|---|
| 1️⃣ 이벤트 감지 | `js/script.js:55` `themeToggle.addEventListener('click', toggleTheme)` | 버튼 클릭 감지 |
| 2️⃣ 상태 변경 | `js/script.js:60` `state.isDarkMode = !state.isDarkMode;` | 다크 모드 ON/OFF 전환 |
| 3️⃣ DOM 업데이트 | `js/script.js:63` `document.documentElement.classList.add('dark');` | HTML에 'dark' 클래스 추가 |
| 4️⃣ 화면 변경 | `css/style.css:15` `html.dark { --bg-color: #0f172a; }` | CSS 변수로 배경색 변경 |

**또 다른 예시 (햄버거 메뉴):**

| 단계 | 코드 위치 | 역할 |
|---|---|---|
| 1️⃣ 이벤트 감지 | `js/script.js:72` `hamburger.addEventListener('click', toggleMenu)` | 메뉴 버튼 클릭 감지 |
| 2️⃣ 상태 변경 | `js/script.js:76` `state.isMenuOpen = !state.isMenuOpen;` | 메뉴 열기/닫기 전환 |
| 3️⃣ DOM 업데이트 | `js/script.js:78` `navMenu.classList.toggle('active');` | 메뉴에 'active' 클래스 추가/제거 |
| 4️⃣ 화면 변경 | `css/style.css:280` `.nav-menu.active { display: block; }` | CSS로 메뉴 표시/숨김 |


### 2. 비동기 처리 (fetch & async/await)
```javascript
async function fetchProjects() {
    const response = await fetch(url);  // API 응답 대기
    const repos = await response.json(); // 데이터 파싱
    // 화면 업데이트
}
**상태별 UI 흐름 (GitHub API 연동 예시):**

| 상태 | UI 표시 | 코드 위치 |
|---|---|---|
| 🔄 로딩 중 | "로딩 중..." 스피너 | `js/script.js:135` `projectsContainer.innerHTML = '<div class="loading">로딩 중...</div>';` |
| ✅ 성공 | 프로젝트 카드 리스트 | `js/script.js:150` `projectsContainer.innerHTML = repos.filter(...).map(repo => ...)` |
| ❌ 에러 | "프로젝트를 불러올 수 없습니다" + 재시도 버튼 | `js/script.js:160` `.innerHTML = '<div class="error-state">...' ` |
| 📭 빈 상태 | "표시할 프로젝트가 없습니다" | `js/script.js:145` `projectsContainer.innerHTML = '<div class="empty-state">...'` |

**작동 원리:**
```javascript
try {
    // 1. 로딩 상태 표시
    projectsContainer.innerHTML = '<div class="loading">로딩 중...</div>';
    
    // 2. API 요청
    const response = await fetch(url);
    if (!response.ok) throw new Error(...);
    
    const repos = await response.json();
    
    // 3. 데이터 없으면 빈 상태 표시
    if (repos.length === 0) {
        projectsContainer.innerHTML = '<div class="empty-state">...</div>';
        return;
    }
    
    // 4. 성공 상태: 카드 렌더링
    projectsContainer.innerHTML = repos.map(repo => `<div>...</div>`).join('');
    
} catch (error) {
    // 5. 에러 상태 표시
    projectsContainer.innerHTML = '<div class="error-state">...</div>';
}

### 3. Flexbox vs Grid - 선택 기준

이 프로젝트에서 두 레이아웃 방식을 구분해 사용했습니다:

**Flexbox (1차원 - 한 줄 방향)**
- 용도: 헤더 네비게이션, 버튼 그룹 정렬
- 특징: 왼쪽↔오른쪽, 위↓아래 중 **한 방향만** 정렬
- 예시: `display: flex; justify-content: space-between;` (로고 왼쪽, 메뉴 오른쪽)

**Grid (2차원 - 행과 열)**
- 용도: Projects 카드 배치
- 특징: 가로×세로 **동시에** 정렬 가능, 반응형 자동 배치
- 예시: `display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));`

**선택 기준:**
- 한 방향 정렬만 필요? → Flexbox
- 가로×세로 모두 조정해야 함? → Grid

### 4. HTML 시맨틱 구조

**왜 시맨틱 태그를 사용할까?**
- 검색 엔진이 페이지 의미를 이해하기 쉬움 (SEO)
- 화면 읽기 프로그램(스크린 리더)이 웹사이트 구조를 파악 가능 (접근성)
- 개발자가 코드 의도를 한눈에 파악 가능 (유지보수)

**이 프로젝트의 구조:**
```html
<header>              <!-- 페이지 상단 영역 -->
  <nav>               <!-- 네비게이션 메뉴 -->
    <a href="#hero">Home</a>
  </nav>
</header>

<main>                <!-- 주요 콘텐츠 영역 -->
  <section id="hero">           <!-- 각 섹션 -->
  <section id="about">
  <section id="projects">
</main>

<footer>              <!-- 페이지 하단 -->
</footer>


---

## 추가 2: #13 Flexbox/Grid 선택 보강

README.md의 **"### 3. Flexbox vs Grid" 섹션에 추가:**

```markdown
**이 프로젝트의 적용 사례:**

```css
/* 헤더 네비게이션 - Flexbox */
header {
    display: flex;
    justify-content: space-between;  /* 양쪽 끝에 배치 */
    align-items: center;             /* 수직 중앙 정렬 */
}
/* 결과: 로고 ←→ 메뉴 (한 줄, 양쪽 끝) */

/* Projects 카드 - Grid */
#projects-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    /* 결과: 화면 크기에 따라 자동으로 1열, 2열, 3열로 배치 */
}


---

## 추가 3: #11 에러 처리 설명

README.md의 **"### 2. 비동기 처리" 섹션에 추가:**

```markdown
**응답 실패 vs 예외 처리의 차이:**

```javascript
// 응답 실패: HTTP 상태 코드가 4xx, 5xx인 경우
const response = await fetch(url);
if (!response.ok) {  // 200번대가 아니면
    throw new Error(`HTTP 에러! 상태: ${response.status}`);  // 403 레이트 리밋 등
}

// 예외 처리: 네트워크 오류, JSON 파싱 실패 등
try {
    // ...
} catch (error) {  // 위의

### 5. 이벤트 리스너 분리와 관리

**왜 각 기능별로 리스너를 분리했을까?**

```javascript
// ✅ 좋은 방식: 각 기능별로 명확하게 분리
themeToggle.addEventListener('click', toggleTheme);        // 다크 모드
hamburger.addEventListener('click', toggleMenu);           // 햄버거 메뉴
scrollTopBtn.addEventListener('click', scrollToTop);       // 스크롤 탑
window.addEventListener('scroll', handleScroll);           // 스크롤 이벤트

// ❌ 나쁜 방식: 모두 한곳에 뭉쳐있으면
document.addEventListener('click', (e) => {
    if (e.target === themeToggle) { ... }
    if (e.target === hamburger) { ... }
    if (e.target === scrollTopBtn) { ... }
    // 복잡하고 버그 찾기 어려움
});


3. 상태 관리
let isDarkMode = localStorage.getItem('theme') === 'dark';
// 상태 저장 → localStorage에 기록 → 다음 방문 시 복원
복사
4. DOM 조작
document.querySelector('.hamburger').addEventListener('click', toggleMenu);
navMenu.classList.toggle('active');  // 클래스 추가/제거로 스타일 변경
복사

## 📱 모바일 퍼스트 설계

이 프로젝트는 **모바일 먼저 설계(Mobile-First)** 방식으로 작성되었습니다.

### 모바일 퍼스트란?
- 먼저 모바일(작은 화면) 기준으로 CSS를 작성
- 그 다음 미디어 쿼리로 태블릿, 데스크톱을 추가
- 반대 방식(데스크톱 먼저)보다 효율적

### 왜 모바일 퍼스트를 선택했나?
1. **성능 최적화** - 모바일용 최소 스타일만 로드, 큰 화면에서 추가 스타일만 적용
2. **사용자 중심** - 전 세계 웹 사용자의 60% 이상이 모바일 사용
3. **반응형 설계가 쉬움** - 작은 것에서 큰 것으로 추가하는 게 뺄 때보다 쉬움
4. **유지보수 용이** - 기본 스타일을 건드리지 않고 추가만 하면 됨

### 이 프로젝트의 모바일 퍼스트 예시
```css
/* 먼저: 모바일 기본 스타일 */
body {
    font-size: 1rem;
    padding: 1rem;
}

/* 그 다음: 태블릿에서 추가 */
@media (min-width: 768px) {
    body {
        font-size: 1.1rem;
        padding: 2rem;
    }
}

/* 마지막: 데스크톱에서 추가 */
@media (min-width: 1024px) {
    body {
        font-size: 1.2rem;
        padding: 3rem;
    }
}

📱 반응형 브레이크포인트
모바일: 480px 이하
태블릿: 768px 이하
데스크톱: 1024px 이상
🔧 커스터마이징
GitHub 사용자명 변경
js/script.js의 15줄:

const username = 'your-github-username'; // 본인의 사용자명으로 변경
복사
색상 변경
css/style.css의 CSS 변수 섹션:

:root {
    --primary-color: #2563eb;    /* 주 색상 */
    --secondary-color: #64748b;  /* 보조 색상 */
    /* ... */
}

## 📸 스크린샷

### 라이트 모드
![라이트 모드](./images/스크린샷\ 라이트모드.png)

### 다크 모드
![다크 모드](./images/스크린샷\ 다크모드.png)

### 모바일
![모바일 화면](./images/스크린샷\ 모바일.png)