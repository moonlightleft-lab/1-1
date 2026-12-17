// ===== 상태 변수 (STATE 객체로 중앙관리) =====
const state = {
  isDarkMode: localStorage.getItem('theme') === 'dark',
  isMenuOpen: false
};

// ===== DOM 요소 선택 =====
const themeToggle = document.querySelector('.theme-toggle');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const scrollTopBtn = document.querySelector('.scroll-top');
const header = document.querySelector('header');
const contactForm = document.querySelector('#contact-form');
const projectsContainer = document.querySelector('#projects-container');

// ===== 1단계: 초기화 함수 =====
function init() {
    // 저장된 다크 모드 설정 불러오기
    if (state.isDarkMode) {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️';
    } else {
        document.documentElement.removeAttribute('data-theme');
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
}

// ===== 3단계: 다크 모드 토글 =====
function toggleTheme() {
    state.isDarkMode = !state.isDarkMode;  // 상태 반전 (true ↔ false)

    if (state.isDarkMode) {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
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
                <button class="btn" onclick="location.reload()">다시 시도</button>
            </div>
        `;
    }
}

// ===== 8단계: 폼 유효성 검사 & 제출 =====
function handleFormSubmit(event) {
    event.preventDefault();  // 기본 동작(페이지 새로고침) 방지

    // 입력값 가져오기
    const name = document.querySelector('#name').value.trim();
    const email = document.querySelector('#email').value.trim();
    const message = document.querySelector('#message').value.trim();

    // 유효성 검사
    let isValid = true;

    // 이름 검사
    if (!name) {
        showError('name', '이름을 입력해주세요.');
        isValid = false;
    } else {
        clearError('name');
    }

    // 이메일 검사
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
        showError('email', '이메일을 입력해주세요.');
        isValid = false;
    } else if (!emailRegex.test(email)) {
        showError('email', '유효한 이메일 형식이 아닙니다.');
        isValid = false;
    } else {
        clearError('email');
    }

    // 메시지 검사
    if (!message) {
        showError('message', '메시지를 입력해주세요.');
        isValid = false;
    } else {
        clearError('message');
    }

    // 모두 유효하면 성공 메시지
    if (isValid) {
        alert('메시지가 전송되었습니다!');
        contactForm.reset();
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
}

// ===== 10단계: 페이지 로드 시 초기화 =====
init();
