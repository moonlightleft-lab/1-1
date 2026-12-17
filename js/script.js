// ===== 상태 변수 (STATE 객체로 중앙관리) =====
const state = {
  isDarkMode: localStorage.getItem('theme') === 'dark',
  isMenuOpen: false,
  // 폼 상태 추가
  formData: {
    name: '',
    email: '',
    message: ''
  },
  formErrors: {
    name: null,
    email: null,
    message: null
  }
};

// ===== DOM 요소 선택 =====
const themeToggle = document.querySelector('.theme-toggle');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const scrollTopBtn = document.querySelector('.scroll-top');
const header = document.querySelector('header');
const contactForm = document.querySelector('#contact-form');
const projectsContainer = document.querySelector('#projects-container');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');

// ===== 1단계: 초기화 함수 =====
function init() {
    // 저장된 다크 모드 설정 불러오기
    if (state.isDarkMode) {
    document.documentElement.classList.add('dark');
    themeToggle.textContent = '☀️';
    } else {
    document.documentElement.classList.remove('dark');
    themeToggle.textContent = '🌙';
    }

    // GitHub API에서 프로젝트 데이터 가져오기
    fetchProjects();

    // 이벤트 리스너 연결
    attachEventListeners();
}

// ===== 2단계: 이벤트 리스너 연결 =====
function attachEventListeners() {
    // 다크 모드 토글 버튼
    themeToggle.addEventListener('click', toggleTheme);

    // 햄버거 메뉴 버튼
    hamburger.addEventListener('click', toggleMenu);

    // 네비게이션 링크 클릭 시 메뉴 닫기
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (state.isMenuOpen) {
                toggleMenu();
            }
        });
    });

    // 스크롤 이벤트
    window.addEventListener('scroll', handleScroll);

    // 스크롤 탑 버튼
    scrollTopBtn.addEventListener('click', scrollToTop);

    // 폼 제출
    contactForm.addEventListener('submit', handleFormSubmit);

    // ===== NEW: 폼 필드 실시간 검증 =====
    // 이름 필드: input + blur 이벤트
    nameInput.addEventListener('input', (e) => {
        state.formData.name = e.target.value;
        validateName();
    });
    nameInput.addEventListener('blur', validateName);

    // 이메일 필드: input + blur 이벤트
    emailInput.addEventListener('input', (e) => {
        state.formData.email = e.target.value;
        validateEmail();
    });
    emailInput.addEventListener('blur', validateEmail);

    // 메시지 필드: input + blur 이벤트
    messageInput.addEventListener('input', (e) => {
        state.formData.message = e.target.value;
        validateMessage();
    });
    messageInput.addEventListener('blur', validateMessage);
}

// ===== 3단계: 다크 모드 토글 =====
function toggleTheme() {
    state.isDarkMode = !state.isDarkMode;

    if (state.isDarkMode) {
        document.documentElement.classList.add('dark');
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.classList.remove('dark');
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
}

// ===== 4단계: 햄버거 메뉴 토글 =====
function toggleMenu() {
    state.isMenuOpen = !state.isMenuOpen;  // 상태 반전

    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// ===== 5단계: 스크롤 이벤트 처리 =====
function handleScroll() {
    // 헤더 배경색 변경
    if (window.scrollY > 60) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // 스크롤 탑 버튼 표시/숨김
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
}

// ===== 6단계: 맨 위로 스크롤 =====
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== 7단계: GitHub API에서 프로젝트 가져오기 =====
async function fetchProjects() {
    const username = 'moonlightleft-lab';  // 본인의 GitHub 사용자명으로 바꾸세요
    const url = `https://api.github.com/users/${username}/repos`;

    try {
        // 로딩 상태 표시
        projectsContainer.innerHTML = '<div class="loading">로딩 중...</div>';

        // API 요청
        const response = await fetch(url);

        // 에러 처리
        if (!response.ok) {
            throw new Error(`HTTP 에러! 상태: ${response.status}`);
        }

        // 데이터 파싱
        const repos = await response.json();

        // 빈 상태 확인
        if (repos.length === 0) {
            projectsContainer.innerHTML = '<div class="empty-state">표시할 프로젝트가 없습니다.</div>';
            return;
        }

        // 성공 상태: 카드 렌더링
        projectsContainer.innerHTML = repos
            .filter(repo => !repo.fork)  // 포크 저장소 제외
            .map(repo => `
            <div class="project-card">
                <h3>${repo.name}</h3>
                <p>${repo.description || '설명 없음'}</p>
                <div class="project-stats">
                    <span>⭐ ${repo.stargazers_count}</span>
                    <span>🍴 ${repo.forks_count}</span>
                </div>
            </div>
        `).join('');

    } catch (error) {
        // 에러 상태
        projectsContainer.innerHTML = `
            <div class="error-state">
                <p>프로젝트를 불러올 수 없습니다.</p>
                <p style="font-size: 0.9rem; color: var(--secondary-color);">${error.message}</p>
                <button class="btn" onclick="fetchProjects()">다시 시도</button>
            </div>
        `;
    }
}

// ===== 8단계: 폼 유효성 검사 & 제출 =====
function handleFormSubmit(event) {
    event.preventDefault();  // 기본 동작(페이지 새로고침) 방지

    // 모든 필드 검증
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    // 모두 유효하면 성공 메시지
    if (isNameValid && isEmailValid && isMessageValid) {
        alert('메시지가 전송되었습니다!');
        contactForm.reset();
        // 에러 상태 초기화
        state.formErrors = { name: null, email: null, message: null };
        clearAllErrors();
    }
}

// ===== NEW: 실시간 검증 함수들 =====
/**
 * 이름 필드 검증
 * 조건: 1글자 이상
 * @returns {boolean} 유효 여부
 */
function validateName() {
    const name = state.formData.name.trim();

    if (!name) {
        state.formErrors.name = '이름을 입력해주세요.';
        renderFormError('name');
        return false;
    } else {
        state.formErrors.name = null;
        clearError('name');
        return true;
    }
}

/**
 * 이메일 필드 검증
 * 조건: 1. 입력 필수 / 2. 유효한 이메일 형식
 * @returns {boolean} 유효 여부
 */
function validateEmail() {
    const email = state.formData.email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
        state.formErrors.email = '이메일을 입력해주세요.';
        renderFormError('email');
        return false;
    } else if (!emailRegex.test(email)) {
        state.formErrors.email = '유효한 이메일 형식이 아닙니다.';
        renderFormError('email');
        return false;
    } else {
        state.formErrors.email = null;
        clearError('email');
        return true;
    }
}

/**
 * 메시지 필드 검증
 * 조건: 1글자 이상
 * @returns {boolean} 유효 여부
 */
function validateMessage() {
    const message = state.formData.message.trim();

    if (!message) {
        state.formErrors.message = '메시지를 입력해주세요.';
        renderFormError('message');
        return false;
    } else {
        state.formErrors.message = null;
        clearError('message');
        return true;
    }
}

// ===== NEW: 렌더링 함수 (상태 → UI) =====
/**
 * 폼 에러 UI 표시
 * 상태의 formErrors를 DOM에 반영
 * @param {string} fieldId - 필드 ID (name, email, message)
 */
function renderFormError(fieldId) {
    const field = document.querySelector(`#${fieldId}`);
    const errorEl = document.querySelector(`#${fieldId}-error`);
    const formGroup = field.closest('.form-group');

    if (state.formErrors[fieldId]) {
        formGroup.classList.add('error');
        errorEl.textContent = state.formErrors[fieldId];
        errorEl.style.display = 'block';
    }
}

// ===== 9단계: 에러 메시지 표시/숨김 =====
function showError(fieldId, message) {
    const field = document.querySelector(`#${fieldId}`);
    const errorEl = document.querySelector(`#${fieldId}-error`);
    const formGroup = field.closest('.form-group');

    formGroup.classList.add('error');
    errorEl.textContent = message;
}

function clearError(fieldId) {
    const field = document.querySelector(`#${fieldId}`);
    const errorEl = document.querySelector(`#${fieldId}-error`);
    const formGroup = field.closest('.form-group');

    formGroup.classList.remove('error');
    errorEl.textContent = '';
    errorEl.style.display = 'none';
}

function clearAllErrors() {
    clearError('name');
    clearError('email');
    clearError('message');
}

// ===== 10단계: 페이지 로드 시 초기화 =====
init();
