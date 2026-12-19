// ===== 설정 값 (README에 명시한 기준값) =====
const GITHUB_USERNAME = 'moonlightleft-lab'; // 본인의 GitHub 사용자명으로 바꾸세요
const HEADER_SCROLL_OFFSET = 60;             // 네비게이션 배경색이 바뀌는 스크롤 위치(px)
const SCROLL_TOP_OFFSET = 300;               // 스크롤 탑 버튼이 나타나는 스크롤 위치(px)
const REVEAL_THRESHOLD = 0.2;                // 스크롤 애니메이션: 요소가 20% 보이면 실행
const TYPING_SPEED = 100;                    // 타이핑 효과: 한 글자가 나타나는 간격(ms)
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ===== 상태 (STATE 객체로 중앙 관리) =====
const savedTheme = localStorage.getItem('theme');

const state = {
    // 저장된 설정이 있으면 그 값, 없으면 시스템 다크 모드 설정을 따름
    isDarkMode: savedTheme
        ? savedTheme === 'dark'
        : window.matchMedia('(prefers-color-scheme: dark)').matches,
    isMenuOpen: false,
    isInitialized: false, // 이벤트 중복 등록 방지용

    // GitHub API 상태
    projects: [],
    apiStatus: 'idle',    // 'idle' | 'loading' | 'success' | 'empty' | 'error'
    apiError: '',

    // 폼 상태
    formData: {
        name: '',
        email: '',
        message: ''
    },
    formErrors: {
        name: null,
        email: null,
        message: null
    },
    isSubmitted: false    // 전송 성공 메시지 표시 여부
};

// ===== DOM 요소 선택 =====
const themeToggle = document.querySelector('.theme-toggle');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const scrollTopBtn = document.querySelector('.scroll-top');
const header = document.querySelector('header');
const heroSubtitle = document.querySelector('#hero p');
const contactForm = document.querySelector('#contact-form');
const projectsContainer = document.querySelector('#projects-container');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');

// 폼 전송 성공 메시지 요소 (폼 아래에 생성)
const formSuccess = document.createElement('p');
formSuccess.className = 'form-success';
formSuccess.setAttribute('role', 'status');
contactForm.append(formSuccess);

// 스크롤 애니메이션 관찰자 (initScrollAnimation에서 생성)
let revealObserver = null;

// ===== 1단계: 초기화 =====
function init() {
    // 중복 초기화 방지: init()이 두 번 호출돼도 이벤트가 두 번 등록되지 않음
    if (state.isInitialized) return;
    state.isInitialized = true;

    renderTheme();          // 저장된 테마 적용
    renderMenu();           // 메뉴 초기 상태 반영
    handleScroll();         // 새로고침 시 현재 스크롤 위치 반영
    initScrollAnimation();  // 스크롤 애니메이션 준비
    startTyping();          // Hero 소개 문구 타이핑 효과
    attachEventListeners(); // 이벤트 연결 (한 번만)
    loadProjects();         // GitHub 프로젝트 불러오기
}

// ===== 2단계: 이벤트 리스너 연결 =====
function attachEventListeners() {
    // 다크 모드 / 햄버거 메뉴
    themeToggle.addEventListener('click', toggleTheme);
    hamburger.addEventListener('click', toggleMenu);

    // [이벤트 위임] 메뉴 링크 전체를 부모(navMenu) 하나에서 처리
    navMenu.addEventListener('click', handleNavClick);

    // 스크롤 (passive: 스크롤 성능 저하 방지)
    window.addEventListener('scroll', handleScroll, { passive: true });
    scrollTopBtn.addEventListener('click', scrollToTop);

    // [이벤트 위임] 매번 새로 그려지는 '다시 시도' 버튼을 부모에서 처리
    projectsContainer.addEventListener('click', handleProjectsClick);

    // 폼 제출
    contactForm.addEventListener('submit', handleFormSubmit);

    // [이벤트 위임] 폼 필드 3개의 실시간 검증을 form 하나에서 처리
    // (blur는 버블링되지 않으므로 버블링되는 focusout 사용)
    contactForm.addEventListener('input', handleFieldEvent);
    contactForm.addEventListener('focusout', handleFieldEvent);
}

// ===== 3단계: 다크 모드 =====
function toggleTheme() {
    state.isDarkMode = !state.isDarkMode;                              // 상태 변경
    localStorage.setItem('theme', state.isDarkMode ? 'dark' : 'light'); // 저장
    renderTheme();                                                     // 렌더링
}

function renderTheme() {
    // <html data-theme="dark"> → CSS의 [data-theme="dark"] 변수가 적용됨
    document.documentElement.dataset.theme = state.isDarkMode ? 'dark' : 'light';
    themeToggle.textContent = state.isDarkMode ? '☀️' : '🌙';
}

// ===== 4단계: 햄버거 메뉴 =====
function toggleMenu() {
    state.isMenuOpen = !state.isMenuOpen;
    renderMenu();
}

function closeMenu() {
    state.isMenuOpen = false;
    renderMenu();
}

function renderMenu() {
    hamburger.classList.toggle('active', state.isMenuOpen);
    navMenu.classList.toggle('active', state.isMenuOpen);
    hamburger.setAttribute('aria-expanded', String(state.isMenuOpen));
}

function handleNavClick(event) {
    // 클릭된 요소가 링크(a)일 때만, 메뉴가 열려 있을 때만 닫기
    if (!event.target.closest('a')) return;
    if (state.isMenuOpen) closeMenu();
}

// ===== 5단계: 스크롤 =====
// 감지: 스크롤 위치에 따라 네비게이션 배경색 / 스크롤 탑 버튼 표시
function handleScroll() {
    const { scrollY } = window;
    header.classList.toggle('scrolled', scrollY > HEADER_SCROLL_OFFSET);
    scrollTopBtn.classList.toggle('show', scrollY > SCROLL_TOP_OFFSET);
}

// 동작: 맨 위로 부드럽게 이동
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 스크롤 애니메이션: 요소가 화면에 20% 이상 보이면 나타나기
function initScrollAnimation() {
    if (!('IntersectionObserver' in window)) return; // 미지원 브라우저는 애니메이션 없이 바로 표시

    revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(({ isIntersecting, target }) => {
            if (!isIntersecting) return;
            target.classList.add('visible');
            observer.unobserve(target); // 한 번 나타난 요소는 더 이상 관찰하지 않음
        });
    }, { threshold: REVEAL_THRESHOLD });

    // Hero는 첫 화면이므로 제외, 프로젝트 카드는 렌더링 후 따로 등록
    observeReveal(document.querySelectorAll('main section:not(#hero) > *:not(#projects-container)'));
}

function observeReveal(elements) {
    if (!revealObserver) return;
    elements.forEach(element => {
        element.classList.add('reveal');
        revealObserver.observe(element);
    });
}

// 타이핑 효과: Hero 소개 문구를 한 글자씩 보여 주기
function startTyping() {
    // 움직임 줄이기 설정을 켠 사용자는 문구를 그대로 표시
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const fullText = heroSubtitle.textContent.trim(); // HTML에 적힌 원래 문구
    if (!fullText) return;                             // 문구가 비어 있으면 실행하지 않음
    heroSubtitle.setAttribute('aria-label', fullText); // 화면 낭독기는 완성된 문장을 읽음
    heroSubtitle.classList.add('typing');              // 깜빡이는 커서 표시
    heroSubtitle.textContent = '';

    let index = 0;
    const timer = setInterval(() => {
        index += 1;
        heroSubtitle.textContent = fullText.slice(0, index);

        if (index === fullText.length) {
            clearInterval(timer);                      // 다 쓰면 반복 중지
            heroSubtitle.classList.remove('typing');   // 커서 숨김
        }
    }, TYPING_SPEED);
}

// ===== 6단계: GitHub API =====
/**
 * [API 처리] 저장소 목록 요청
 * 응답 판정 순서:
 *   ① 403 → 요청 한도(시간당 60회) 초과 에러
 *   ② 그 밖의 실패 응답(404 사용자 없음 등) → 에러
 *   ③ 성공 → JSON 배열 반환 (빈 배열일 수도 있음)
 *   ※ 네트워크 오류는 fetch 자체가 에러를 throw
 */
async function fetchRepos(username) {
    const response = await fetch(`https://api.github.com/users/${username}/repos`);

    if (response.status === 403) {
        throw new Error('GitHub API 요청 한도(시간당 60회)를 초과했습니다. 잠시 후 다시 시도해주세요.');
    }

    if (!response.ok) {
        throw new Error(`HTTP 에러! 상태: ${response.status}`);
    }

    return response.json();
}

/**
 * [데이터 변환] API 원본 데이터 → 화면에 필요한 프로젝트 데이터
 * 포크 저장소를 제외하고 필요한 필드만 구조분해 할당으로 추출
 */
function toProjects(repos) {
    return repos
        .filter(({ fork }) => !fork)
        .map(({ name, description, html_url, stargazers_count, forks_count }) => ({
            name,
            description: description || '설명 없음',
            url: html_url,
            stars: stargazers_count,
            forks: forks_count
        }));
}

/**
 * [렌더링] 프로젝트 데이터 1개 → 카드 HTML 1개 (템플릿 리터럴)
 */
function createProjectCard({ name, description, url, stars, forks }) {
    return `
        <article class="project-card">
            <h3>
                <a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)}</a>
            </h3>
            <p>${escapeHTML(description)}</p>
            <div class="project-stats">
                <span>⭐ ${stars}</span>
                <span>🍴 ${forks}</span>
            </div>
        </article>
    `;
}

/**
 * [렌더링] state.apiStatus에 맞는 UI 출력
 */
function renderProjects() {
    switch (state.apiStatus) {
        case 'loading':
            projectsContainer.innerHTML = `
                <div class="loading">
                    <span class="spinner"></span>
                    <p>로딩 중...</p>
                </div>
            `;
            break;

        case 'empty':
            projectsContainer.innerHTML = '<div class="empty-state">표시할 프로젝트가 없습니다.</div>';
            break;

        case 'error':
            projectsContainer.innerHTML = `
                <div class="error-state">
                    <p>프로젝트를 불러올 수 없습니다.</p>
                    <p class="error-detail">${escapeHTML(state.apiError)}</p>
                    <button type="button" class="btn retry-btn">다시 시도</button>
                </div>
            `;
            break;

        case 'success':
            projectsContainer.innerHTML = state.projects.map(createProjectCard).join('');
            observeReveal(projectsContainer.querySelectorAll('.project-card'));
            break;
    }
}

/**
 * [흐름 제어] 요청 → 변환 → 상태 결정 → 렌더링
 */
async function loadProjects() {
    // 이미 요청 중이면 중복 요청 방지 ('다시 시도' 연타 대비)
    if (state.apiStatus === 'loading') return;

    state.apiStatus = 'loading';
    renderProjects();

    try {
        const repos = await fetchRepos(GITHUB_USERNAME);
        state.projects = toProjects(repos);

        // 포크를 제외한 "후"의 개수로 성공 / 빈 상태 판단
        state.apiStatus = state.projects.length > 0 ? 'success' : 'empty';
    } catch (error) {
        state.apiError = error.message;
        state.apiStatus = 'error';
    }

    renderProjects();
}

function handleProjectsClick(event) {
    if (event.target.closest('.retry-btn')) {
        loadProjects();
    }
}

// ===== 7단계: 폼 유효성 검사 =====
// 필드 id → 검증 함수 매핑 (이벤트 위임에서 사용)
const validators = {
    name: validateName,
    email: validateEmail,
    message: validateMessage
};

/**
 * 폼 필드의 input / focusout 이벤트를 한 곳에서 처리
 * 입력값을 state에 저장한 뒤 해당 필드만 검증
 */
function handleFieldEvent(event) {
    const { id, value } = event.target;
    if (!validators[id]) return; // 버튼 등 검증 대상이 아니면 무시

    // 새로 입력을 시작하면 이전 전송 성공 메시지 숨김
    if (event.type === 'input' && state.isSubmitted) {
        state.isSubmitted = false;
        renderFormSuccess();
    }

    state.formData[id] = value;
    validators[id]();
}

/**
 * 이름 검증 - 조건: 공백 제외 1글자 이상
 * @returns {boolean} 유효 여부
 */
function validateName() {
    const name = state.formData.name.trim();
    state.formErrors.name = name ? null : '이름을 입력해주세요.';
    renderFieldError('name');
    return state.formErrors.name === null;
}

/**
 * 이메일 검증 - 조건: 1. 입력 필수 / 2. '아이디@도메인.최상위도메인' 형식
 * @returns {boolean} 유효 여부
 */
function validateEmail() {
    const email = state.formData.email.trim();

    if (!email) {
        state.formErrors.email = '이메일을 입력해주세요.';
    } else if (!EMAIL_REGEX.test(email)) {
        state.formErrors.email = '유효한 이메일 형식이 아닙니다.';
    } else {
        state.formErrors.email = null;
    }

    renderFieldError('email');
    return state.formErrors.email === null;
}

/**
 * 메시지 검증 - 조건: 공백 제외 1글자 이상
 * @returns {boolean} 유효 여부
 */
function validateMessage() {
    const message = state.formData.message.trim();
    state.formErrors.message = message ? null : '메시지를 입력해주세요.';
    renderFieldError('message');
    return state.formErrors.message === null;
}

/**
 * [렌더링] state.formErrors[fieldId]를 입력 필드 아래에 반영
 * 에러가 있으면 표시, 없으면 제거
 */
function renderFieldError(fieldId) {
    const field = document.querySelector(`#${fieldId}`);
    const errorEl = document.querySelector(`#${fieldId}-error`);
    const message = state.formErrors[fieldId];

    field.closest('.form-group').classList.toggle('error', Boolean(message));
    field.setAttribute('aria-invalid', String(Boolean(message)));
    errorEl.textContent = message || '';
}

/**
 * [렌더링] state.isSubmitted에 따라 전송 성공 메시지 표시/숨김
 */
function renderFormSuccess() {
    if (state.isSubmitted) {
        formSuccess.textContent = '메시지가 전송되었습니다! 감사합니다 😊';
        formSuccess.classList.add('show');
    } else {
        formSuccess.textContent = '';
        formSuccess.classList.remove('show');
    }
}

// ===== 8단계: 폼 제출 =====
function handleFormSubmit(event) {
    event.preventDefault(); // 기본 동작(페이지 새로고침) 방지

    // 자동완성 등으로 input 이벤트가 없었던 경우를 대비해 현재 값 동기화
    state.formData.name = nameInput.value;
    state.formData.email = emailInput.value;
    state.formData.message = messageInput.value;

    // 세 필드를 모두 검사해 에러를 한꺼번에 표시
    const results = [validateName(), validateEmail(), validateMessage()];

    if (results.every(Boolean)) {
        resetForm();
        state.isSubmitted = true;
        renderFormSuccess();
    }
}

function resetForm() {
    contactForm.reset();
    state.formData = { name: '', email: '', message: '' };
    state.formErrors = { name: null, email: null, message: null };
    Object.keys(validators).forEach(renderFieldError);
}

// ===== 유틸 =====
// API 데이터를 innerHTML에 넣기 전에 HTML 태그로 해석되지 않게 변환
function escapeHTML(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===== 9단계: 초기화 실행 (script 태그의 defer로 HTML 파싱 후 실행됨) =====
init();