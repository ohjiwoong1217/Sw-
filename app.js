/* ==========================================================================
   GONG-GANG-BAP APPLICATION LOGIC (app.js)
   ========================================================================== */

// --- 1. MOCK DATABASE & INITIAL STATE ---
const DAYS = ['월', '화', '수', '목', '금'];
const TOTAL_PERIODS = 9; // 1 to 9 (09:00 - 18:00)

// Helper: Generate a default empty timetable (true = free/공강, false = class/수업)
// By default, we fill it with some class slots to make it look realistic, and some empty slots.
function getDefaultUserTimetable() {
  return [
    [false, true, true, false, true], // 1교시 (09:00-10:00)
    [false, true, true, false, true], // 2교시 (10:00-11:00)
    [true, false, true, true, false], // 3교시 (11:00-12:00)
    [true, false, true, true, false], // 4교시 (12:00-13:00)
    [true, true, false, true, true],  // 5교시 (13:00-14:00)
    [true, true, false, true, true],  // 6교시 (14:00-15:00)
    [false, true, true, false, true], // 7교시 (15:00-16:00)
    [false, true, true, false, true], // 8교시 (16:00-17:00)
    [true, true, true, true, true]    // 9교시 (17:00-18:00)
  ];
}

// Mock Buddy Data
const MOCK_BUDDIES = [
  {
    id: 'buddy1',
    name: '김태우',
    studentId: '2024129381',
    major: '컴퓨터학과',
    avatar: 'TW',
    foods: ['일식', '돈까스', '라멘'],
    intro: '안녕하세요! 컴퓨터학과 24학번 김태우입니다. 코딩하다 지치면 밥 먹으러 같이 가요!',
    recommendedRestaurant: 'restaurant1',
    // Timetable: Free on Tue 3-4, Thu 4-5, Fri 2-3
    timetable: [
      [false, false, false, false, false], // 1
      [false, false, false, false, true],  // 2 (Free Fri 2)
      [false, true, false, false, true],   // 3 (Free Tue 3, Fri 3)
      [false, true, false, true, false],   // 4 (Free Tue 4, Thu 4)
      [false, false, false, true, false],  // 5 (Free Thu 5)
      [false, false, false, false, false], // 6
      [false, false, false, false, false], // 7
      [false, false, false, false, false], // 8
      [false, false, false, false, false]  // 9
    ]
  },
  {
    id: 'buddy2',
    name: '이지은',
    studentId: '2025110293',
    major: '경영학과',
    avatar: 'JE',
    foods: ['마라탕', '떡볶이', '샐러드'],
    intro: '새로운 학우분들과 맛있는 학식이나 정문 맛집 탐방하고 싶어요! 친해져요~',
    recommendedRestaurant: 'restaurant2',
    // Timetable: Free on Mon 5-6, Thu 2-3, Fri 5-6
    timetable: [
      [false, false, false, false, false], // 1
      [false, false, false, true, false],  // 2 (Free Thu 2)
      [false, false, false, true, false],  // 3 (Free Thu 3)
      [false, false, false, false, false], // 4
      [true, false, false, false, true],   // 5 (Free Mon 5, Fri 5)
      [true, false, false, false, true],   // 6 (Free Mon 6, Fri 6)
      [false, false, false, false, false], // 7
      [false, false, false, false, false], // 8
      [false, false, false, false, false]  // 9
    ]
  },
  {
    id: 'buddy3',
    name: '박민준',
    studentId: '2023130882',
    major: '기계공학과',
    avatar: 'MJ',
    foods: ['국밥', '제육볶음', '한식'],
    intro: '가성비 좋은 밥집 선호합니다! 든든하게 먹고 오후 전공 수업 들으러 가실 분 구함.',
    recommendedRestaurant: 'restaurant3',
    // Timetable: Free on Mon 3-4, Wed 4-5, Thu 6-7
    timetable: [
      [false, false, false, false, false], // 1
      [false, false, false, false, false], // 2
      [true, false, false, false, false],  // 3 (Free Mon 3)
      [true, false, true, false, false],   // 4 (Free Mon 4, Wed 4)
      [false, false, true, false, false],   // 5 (Free Wed 5)
      [false, false, false, true, false],  // 6 (Free Thu 6)
      [false, false, false, true, false],  // 7 (Free Thu 7)
      [false, false, false, false, false], // 8
      [false, false, false, false, false]  // 9
    ]
  },
  {
    id: 'buddy4',
    name: '최수아',
    studentId: '2026115904',
    major: '디자인조형학부',
    avatar: 'SA',
    foods: ['파스타', '피자', '브런치'],
    intro: '26학번 신입생이에요! 캠퍼스 투어도 하고 이쁜 카페랑 브런치 맛집 같이 가요!',
    recommendedRestaurant: 'restaurant4',
    // Timetable: Free on Tue 5-6, Wed 2-3, Thu 4-5
    timetable: [
      [false, false, false, false, false], // 1
      [false, false, true, false, false],   // 2 (Free Wed 2)
      [false, false, true, false, false],   // 3 (Free Wed 3)
      [false, false, false, true, false],  // 4 (Free Thu 4)
      [false, true, false, true, false],   // 5 (Free Tue 5, Thu 5)
      [false, true, false, false, false],  // 6 (Free Tue 6)
      [false, false, false, false, false], // 7
      [false, false, false, false, false], // 8
      [false, false, false, false, false]  // 9
    ]
  },
  {
    id: 'buddy5',
    name: '정우진',
    studentId: '2024140221',
    major: '정치외교학과',
    avatar: 'WJ',
    foods: ['수제버거', '치킨', '일식'],
    intro: '밥약 약속 잡고 정문 투어해요. 공강 메이트 환영합니다!',
    recommendedRestaurant: 'restaurant5',
    // Timetable: Free on Mon 2-3, Tue 7-8, Fri 4-5
    timetable: [
      [false, false, false, false, false], // 1
      [true, false, false, false, false],  // 2 (Free Mon 2)
      [true, false, false, false, false],  // 3 (Free Mon 3)
      [false, false, false, false, true],   // 4 (Free Fri 4)
      [false, false, false, false, true],   // 5 (Free Fri 5)
      [false, false, false, false, false], // 6
      [false, true, false, false, false],  // 7 (Free Tue 7)
      [false, true, false, false, false],  // 8 (Free Tue 8)
      [false, false, false, false, false]  // 9
    ]
  }
];

// Mock Restaurants Data
const MOCK_RESTAURANTS = [
  {
    id: 'restaurant1',
    name: '야마토라멘 (Yamato Ramen)',
    category: 'japanese',
    rating: '4.8',
    menu: '돈코츠 라멘, 차슈동, 미니 고로케',
    recommender: '김태우',
    recommenderAvatar: 'TW',
    review: '국물이 진짜 진하고 차슈가 입안에서 사르르 녹아요! 면 추가 필수입니다.',
    img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'restaurant2',
    name: '촨촨 마라탕 (Chuan Chuan)',
    category: 'chinese',
    rating: '4.7',
    menu: '셀프 마라탕, 꿔바로우, 마라반',
    recommender: '이지은',
    recommenderAvatar: 'JE',
    review: '고소한 땅콩 소스 맛과 알싸한 마라의 밸런스가 최고! 꿔바로우가 정말 바삭해요.',
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'restaurant3',
    name: '할매 제육백반 (Halmae)',
    category: 'korean',
    rating: '4.9',
    menu: '철판 제육볶음, 차돌된장찌개, 순두부백반',
    recommender: '박민준',
    recommenderAvatar: 'MJ',
    review: '대학로 최고의 든든한 한식! 밥도 계속 리필해 주시고 할머니 손맛 제대로 납니다.',
    img: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'restaurant4',
    name: '쁘띠 브런치 (Petit Brunch)',
    category: 'western',
    rating: '4.6',
    menu: '쉬림프 로제 파스타, 아보카도 토스트, 에그 베네딕트',
    recommender: '최수아',
    recommenderAvatar: 'SA',
    review: '채광도 좋고 감성적인 인테리어라 첫 만남 밥약 장소로 안성맞춤이에요! 로제 파스타가 취향저격.',
    img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 'restaurant5',
    name: '스매쉬 버거랜드 (Smash Burger)',
    category: 'western',
    rating: '4.5',
    menu: '스매쉬 더블 치즈버거, 트러플 감자튀김',
    recommender: '정우진',
    recommenderAvatar: 'WJ',
    review: '소고기 패티의 마이야르 반응이 예술! 수제버거 매니아라면 정문 앞 꼭 가봐야 할 곳.',
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60'
  }
];

// App State Management variables
let currentUser = null;
let userTimetable = [];
let pendingBapyakTarget = null;
let currentChatBuddy = null;
let smsTimerInterval = null;
let simulatedSmsCode = null;

// Initialize app on DOM Load
document.addEventListener('DOMContentLoaded', () => {
  // Update simulated status bar clock
  updateClock();
  setInterval(updateClock, 10000);
  
  // Setup drag & drop for OCR
  setupOCRDragAndDrop();
  
  // Load session or show splash screen
  checkSession();
});

// Update Simulated Status Time
function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  hours = hours < 10 ? '0' + hours : hours;
  minutes = minutes < 10 ? '0' + minutes : minutes;
  document.getElementById('status-time').innerText = `${hours}:${minutes}`;
}


// --- 2. SESSION & NAVIGATION MANAGEMENT ---
function checkSession() {
  const session = localStorage.getItem('gonggangbap_session');
  if (session) {
    currentUser = JSON.parse(session);
    // Load user's saved timetable or set default
    const savedTimetable = localStorage.getItem(`gonggangbap_timetable_${currentUser.studentId}`);
    if (savedTimetable) {
      userTimetable = JSON.parse(savedTimetable);
    } else {
      userTimetable = getDefaultUserTimetable();
      localStorage.setItem(`gonggangbap_timetable_${currentUser.studentId}`, JSON.stringify(userTimetable));
    }
    
    setupLoggedInView();
    navigateTo('main-app-layout');
    switchTab('home');
  } else {
    navigateTo('screen-splash');
  }
}

function navigateTo(screenId) {
  // Hide all screens
  document.querySelectorAll('.screen').forEach(scr => scr.classList.remove('active'));
  document.getElementById('main-app-layout').style.display = 'none';
  
  // Show target
  if (screenId === 'main-app-layout') {
    document.getElementById('main-app-layout').style.display = 'flex';
  } else {
    document.getElementById(screenId).classList.add('active');
  }
}

function switchTab(tabName) {
  // Deactivate active states
  document.querySelectorAll('.tab-pane').forEach(tp => tp.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(ni => ni.classList.remove('active'));
  
  // Activate target
  document.getElementById(`tab-${tabName}`).classList.add('active');
  document.getElementById(`nav-${tabName}`).classList.add('active');
  
  // Perform tab-specific setup logic
  if (tabName === 'home') {
    renderDashboard();
  } else if (tabName === 'timetable') {
    renderTimetableGrid();
  } else if (tabName === 'matching') {
    renderMatchingList('all');
  } else if (tabName === 'chats') {
    renderChatRooms();
  } else if (tabName === 'restaurants') {
    renderRestaurantsList('all');
  }
  
  // Close any overlay
  document.getElementById('notification-drawer').classList.remove('active');
}


// --- 3. REGISTRATION FLOW LOGIC ---

// Simulate OCR scan
function simulateOCR() {
  const scanner = document.getElementById('ocr-scanner');
  scanner.classList.add('scanning');
  
  setTimeout(() => {
    // Fill mockup values
    document.getElementById('reg-name').value = '이수민';
    document.getElementById('reg-student-id').value = '2026131628';
    document.getElementById('reg-major').value = '컴퓨터학과';
    
    scanner.classList.remove('scanning');
    document.getElementById('btn-ocr-next').removeAttribute('disabled');
    
    // Quick success toast
    showToast('학생증 OCR 스캔 완료! 학적 정보가 파싱되었습니다.');
  }, 2500);
}

// Drag and drop events
function setupOCRDragAndDrop() {
  const dropzone = document.getElementById('ocr-dropzone');
  
  dropzone.addEventListener('click', () => {
    document.getElementById('ocr-file-input').click();
  });
  
  document.getElementById('ocr-file-input').addEventListener('change', () => {
    simulateOCR();
  });
  
  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.style.borderColor = 'var(--accent-cyan)';
  });
  
  dropzone.addEventListener('dragleave', () => {
    dropzone.style.borderColor = 'rgba(99, 102, 241, 0.3)';
  });
  
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.style.borderColor = 'rgba(99, 102, 241, 0.3)';
    simulateOCR();
  });
}

// Password validation
function validatePasswordAndNext() {
  const pw = document.getElementById('reg-password').value;
  const pwConfirm = document.getElementById('reg-password-confirm').value;
  
  if (pw.length < 6) {
    alert('비밀번호는 6자리 이상이어야 합니다.');
    return;
  }
  
  if (pw !== pwConfirm) {
    alert('비밀번호가 일치하지 않습니다.');
    return;
  }
  
  navigateTo('screen-register-phone');
}

// SMS Code trigger
function sendSMSCode() {
  const phone = document.getElementById('reg-phone').value;
  if (!phone || phone.length < 10) {
    alert('올바른 휴대폰 번호를 입력하세요.');
    return;
  }
  
  // Show input group
  document.getElementById('sms-code-group').style.display = 'block';
  
  // Generate random code
  simulatedSmsCode = Math.floor(1000 + Math.random() * 9000).toString();
  
  // Alert prompt simulator representing a real SMS push
  setTimeout(() => {
    alert(`[공강밥] 본인확인 인증번호는 [${simulatedSmsCode}] 입니다.`);
  }, 800);
  
  // SMS Countdown timer
  let timeLeft = 180;
  const timerSpan = document.getElementById('sms-timer');
  
  if (smsTimerInterval) clearInterval(smsTimerInterval);
  
  smsTimerInterval = setInterval(() => {
    timeLeft--;
    const min = Math.floor(timeLeft / 60);
    const sec = timeLeft % 60;
    timerSpan.innerText = `${min < 10 ? '0' + min : min}:${sec < 10 ? '0' + sec : sec}`;
    
    if (timeLeft <= 0) {
      clearInterval(smsTimerInterval);
      alert('인증번호 유효시간이 만료되었습니다. 다시 발송해주세요.');
      simulatedSmsCode = null;
    }
  }, 1000);
  
  // Validate input listener
  const smsInput = document.getElementById('reg-sms-code');
  smsInput.addEventListener('input', () => {
    if (smsInput.value === simulatedSmsCode) {
      clearInterval(smsTimerInterval);
      timerSpan.innerText = '인증 완료';
      timerSpan.style.color = 'var(--accent-teal)';
      document.getElementById('btn-finish-register').removeAttribute('disabled');
      showToast('휴대폰 인증이 성공적으로 완료되었습니다.');
    }
  });
}

// Finish Registration & login session
function finishRegistration() {
  const name = document.getElementById('reg-name').value;
  const studentId = document.getElementById('reg-student-id').value;
  const major = document.getElementById('reg-major').value;
  const password = document.getElementById('reg-password').value;
  
  const newUser = { name, studentId, major, password };
  
  // Save user profile
  localStorage.setItem(`gonggangbap_user_${studentId}`, JSON.stringify(newUser));
  localStorage.setItem('gonggangbap_session', JSON.stringify(newUser));
  
  currentUser = newUser;
  userTimetable = getDefaultUserTimetable();
  localStorage.setItem(`gonggangbap_timetable_${studentId}`, JSON.stringify(userTimetable));
  
  showToast('회원가입 완료! 공강밥에 환영합니다.');
  
  // Setup App
  setupLoggedInView();
  navigateTo('main-app-layout');
  switchTab('home');
}

// Handle login
function handleLogin() {
  const id = document.getElementById('login-student-id').value;
  const pw = document.getElementById('login-password').value;
  
  if (!id || !pw) {
    alert('학번과 비밀번호를 입력해주세요.');
    return;
  }
  
  // Check against LocalStorage or simulate default user if id matches
  let user = null;
  const localSaved = localStorage.getItem(`gonggangbap_user_${id}`);
  
  if (localSaved) {
    const parsed = JSON.parse(localSaved);
    if (parsed.password === pw) {
      user = parsed;
    }
  } else if (id === '2026131628' && pw === '123456') {
    // Default fallback mock login
    user = {
      name: '이수민',
      studentId: '2026131628',
      major: '컴퓨터학과'
    };
    localStorage.setItem(`gonggangbap_user_${id}`, JSON.stringify({...user, password: pw}));
  }
  
  if (user) {
    currentUser = user;
    localStorage.setItem('gonggangbap_session', JSON.stringify(user));
    
    // Load timetable
    const savedTimetable = localStorage.getItem(`gonggangbap_timetable_${user.studentId}`);
    if (savedTimetable) {
      userTimetable = JSON.parse(savedTimetable);
    } else {
      userTimetable = getDefaultUserTimetable();
      localStorage.setItem(`gonggangbap_timetable_${user.studentId}`, JSON.stringify(userTimetable));
    }
    
    setupLoggedInView();
    navigateTo('main-app-layout');
    switchTab('home');
    showToast(`${currentUser.name}님, 로그인되었습니다!`);
  } else {
    alert('일치하는 회원 정보가 없습니다. (테스트 학번: 2026131628, 비밀번호: 123456)');
  }
}

// Log out
function handleLogout() {
  localStorage.removeItem('gonggangbap_session');
  currentUser = null;
  userTimetable = [];
  navigateTo('screen-splash');
}

// Setup static values in LoggedIn view
function setupLoggedInView() {
  document.getElementById('my-name').innerText = currentUser.name;
  document.getElementById('my-major-badge').innerText = currentUser.major;
  
  // Avatar initials
  const initials = currentUser.name ? currentUser.name.substring(0, 2) : 'US';
  document.getElementById('my-avatar').innerText = initials;
}


// --- 4. TIMETABLE LOGIC ---

// Render time table cells
function renderTimetableGrid() {
  const grid = document.getElementById('timetable-slots-grid');
  grid.innerHTML = '';
  
  for (let period = 1; period <= TOTAL_PERIODS; period++) {
    // Hour label cell
    const hourCell = document.createElement('div');
    hourCell.className = 'timetable-cell hour-label';
    hourCell.innerHTML = `<span>${period}교시</span><span style="font-size:0.55rem; color:var(--text-muted);">${period+8}:00</span>`;
    grid.appendChild(hourCell);
    
    // Day cells
    for (let dayIndex = 0; dayIndex < DAYS.length; dayIndex++) {
      const cell = document.createElement('div');
      const isFree = userTimetable[period - 1][dayIndex];
      
      cell.className = `timetable-cell ${isFree ? 'slot-free' : 'slot-class'}`;
      cell.innerHTML = isFree ? '공강' : '수업';
      
      // Click handler to toggle status
      cell.addEventListener('click', () => {
        userTimetable[period - 1][dayIndex] = !isFree;
        renderTimetableGrid();
      });
      
      grid.appendChild(cell);
    }
  }
}

function clearTimetable() {
  if (confirm('모든 교시를 공강 상태로 초기화하시겠습니까?')) {
    // Fill all with true (Free)
    userTimetable = Array(TOTAL_PERIODS).fill(null).map(() => Array(DAYS.length).fill(true));
    renderTimetableGrid();
  }
}

function saveTimetable() {
  localStorage.setItem(`gonggangbap_timetable_${currentUser.studentId}`, JSON.stringify(userTimetable));
  showToast('시간표가 성공적으로 저장되었습니다!');
  
  // Recalculate matches
  renderDashboard();
}


// --- 5. MATCHING SYSTEM ALGORITHM ---

// Find overlaps between currentUser and buddy
function calculateOverlaps(buddy) {
  const overlaps = [];
  
  for (let p = 0; p < TOTAL_PERIODS; p++) {
    for (let d = 0; d < DAYS.length; d++) {
      // Free slot overlap: Both are free (true)
      if (userTimetable[p][d] === true && buddy.timetable[p][d] === true) {
        overlaps.push({ day: DAYS[d], period: p + 1 });
      }
    }
  }
  return overlaps;
}

// Calculate match list with matching percentages
function getMatchedProfiles() {
  const matches = [];
  
  MOCK_BUDDIES.forEach(buddy => {
    const overlaps = calculateOverlaps(buddy);
    
    // Total free periods of buddy to calculate ratio
    let buddyFreeCount = 0;
    buddy.timetable.forEach(row => {
      row.forEach(val => { if (val) buddyFreeCount++; });
    });
    
    if (overlaps.length > 0) {
      // Algorithm: matching score based on overlaps
      const basePercentage = Math.floor((overlaps.length / 4) * 100);
      const score = Math.min(basePercentage, 98); // Max percentage 98%
      
      matches.push({
        buddy,
        score,
        overlaps
      });
    }
  });
  
  // Sort by highest score first
  return matches.sort((a, b) => b.score - a.score);
}

// Render homepage dashboard details
function renderDashboard() {
  // Count free periods today (Mock Friday or current day)
  const todayIndex = new Date().getDay() - 1; // 0=Mon, 4=Fri
  const activeDay = (todayIndex >= 0 && todayIndex <= 4) ? todayIndex : 3; // default Thursday if weekend
  
  let freeTodayCount = 0;
  for (let p = 0; p < TOTAL_PERIODS; p++) {
    if (userTimetable[p][activeDay]) freeTodayCount++;
  }
  
  const statusP = document.getElementById('dashboard-empty-status');
  statusP.innerText = `오늘 (${DAYS[activeDay]}요일) 나에게 잡힌 공강은 총 ${freeTodayCount}개 교시입니다.`;
  
  // 1. Render Quick match recommendations
  const quickList = document.getElementById('dashboard-matching-list');
  quickList.innerHTML = '';
  
  const matches = getMatchedProfiles();
  
  if (matches.length === 0) {
    quickList.innerHTML = `
      <div class="empty-state" style="padding: 20px;">
        <p>공강 겹침 매칭 유저가 없습니다. 시간표를 수정해 보세요!</p>
      </div>`;
    return;
  }
  
  // Display top 2
  matches.slice(0, 2).forEach(m => {
    const card = document.createElement('div');
    card.className = 'quick-match-card';
    card.onclick = () => switchTab('matching');
    
    card.innerHTML = `
      <div class="quick-avatar">${m.buddy.avatar}</div>
      <div class="quick-info">
        <h5>${m.buddy.name} <span class="major-label">(${m.buddy.major})</span></h5>
        <p>${m.overlaps[0].day}요일 ${m.overlaps[0].period}교시 등 겹침</p>
      </div>
      <div class="quick-affinity">
        <span>${m.score}%</span>
        <label>공강 일치도</label>
      </div>
    `;
    quickList.appendChild(card);
  });
  
  // 2. Render Active Bapyak appointment status
  renderActiveBapyakOnDashboard();
}

function renderActiveBapyakOnDashboard() {
  const container = document.getElementById('dashboard-bapyak-card');
  const bapyakData = localStorage.getItem(`gonggangbap_bapyak_${currentUser.studentId}`);
  
  if (bapyakData) {
    const bapyak = JSON.parse(bapyakData);
    container.innerHTML = `
      <div class="bapyak-active-card">
        <div class="card-appointment-info">
          <div class="appointment-meta">
            <h5>${bapyak.status === 'accepted' ? '밥약 체결 완료! 🍽️' : '답장 대기 중... 💬'}</h5>
            <p>${bapyak.time}</p>
          </div>
          <div class="appointment-badge">${bapyak.status === 'accepted' ? '확정' : '대기'}</div>
        </div>
        <div class="appointment-buddy">
          <div class="avatar-mini" style="background:var(--accent-pink);">${bapyak.buddyAvatar}</div>
          <div class="appointment-buddy-name">${bapyak.buddyName} 님과의 식사약속</div>
        </div>
        ${bapyak.status === 'accepted' ? `
          <button class="btn btn-sm btn-primary" onclick="openChatWith('${bapyak.buddyId}')">
            <i class="ri-chat-voice-line"></i> 대화하기
          </button>
        ` : `
          <button class="btn btn-sm btn-outline" disabled>
            상대방 수락 대기중
          </button>
        `}
      </div>
    `;
  } else {
    container.innerHTML = `
      <div class="empty-state-card">
        <i class="ri-restaurant-line"></i>
        <p>잡혀있는 밥약 약속이 없습니다.</p>
        <span class="subtext">매칭 탭에서 같이 밥 먹을 학우를 찾아보세요!</span>
      </div>
    `;
  }
}

// Render main matching list
function renderMatchingList(filterType) {
  const container = document.getElementById('matching-cards-container');
  container.innerHTML = '';
  
  let matches = getMatchedProfiles();
  
  if (filterType === 'same-major') {
    matches = matches.filter(m => m.buddy.major === currentUser.major);
  } else if (filterType === 'lunch') {
    // Lunch = 4교시(12:00-13:00) or 5교시(13:00-14:00) or 6교시(14:00-15:00)
    matches = matches.filter(m => m.overlaps.some(o => o.period === 4 || o.period === 5 || o.period === 6));
  }
  
  if (matches.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="ri-search-line"></i>
        <p>해당 조건에 만족하는 학우 매칭 결과가 없습니다.</p>
      </div>`;
    return;
  }
  
  matches.forEach(m => {
    // Format overlapping times string
    const overlapStr = m.overlaps.map(o => `${o.day}(${o.period}교시)`).slice(0, 3).join(', ') + (m.overlaps.length > 3 ? '...' : '');
    
    // Create card
    const card = document.createElement('div');
    card.className = 'match-card';
    
    // Get Bapyak status
    const bapyakData = localStorage.getItem(`gonggangbap_bapyak_${currentUser.studentId}`);
    let actionBtnHTML = `<button class="btn btn-sm btn-primary" onclick="openBapyakModal('${m.buddy.id}')">밥약 신청</button>`;
    
    if (bapyakData) {
      const bapyakObj = JSON.parse(bapyakData);
      if (bapyakObj.buddyId === m.buddy.id) {
        if (bapyakObj.status === 'accepted') {
          actionBtnHTML = `<button class="btn btn-sm btn-secondary" onclick="openChatWith('${m.buddy.id}')">대화방 입장</button>`;
        } else {
          actionBtnHTML = `<button class="btn btn-sm btn-outline" disabled>신청중</button>`;
        }
      }
    }
    
    card.innerHTML = `
      <div class="match-card-glow"></div>
      <div class="match-header">
        <div class="avatar-mid">${m.buddy.avatar}</div>
        <div class="match-user-info">
          <h4>${m.buddy.name} <span class="major-label">${m.buddy.major}</span></h4>
          <div class="match-food-tags">
            ${m.buddy.foods.map(f => `<span class="food-tag">#${f}</span>`).join('')}
          </div>
        </div>
        <div class="match-score">
          <span class="percent">${m.score}%</span>
          <span class="lbl">일치도</span>
        </div>
      </div>
      <div class="match-body">
        <div class="match-time-tag">
          <i class="ri-time-line"></i> <span>공강 교집합: ${overlapStr}</span>
        </div>
        <p class="match-intro-text">"${m.buddy.intro}"</p>
      </div>
      <div class="match-actions">
        ${actionBtnHTML}
      </div>
    `;
    container.appendChild(card);
  });
}

function filterMatches(filterType) {
  // Update tabs
  document.querySelectorAll('#tab-matching .filter-tab').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
  
  renderMatchingList(filterType);
}


// --- 6. BAPYAK REQUESTS & NOTIFICATIONS ---

function openBapyakModal(buddyId) {
  const buddy = MOCK_BUDDIES.find(b => b.id === buddyId);
  pendingBapyakTarget = buddy;
  
  document.getElementById('modal-user-name').innerText = buddy.name;
  document.getElementById('modal-user-details').innerText = `${buddy.major} / ${buddy.studentId.substring(0,4)}학번`;
  document.getElementById('modal-user-avatar').innerText = buddy.avatar;
  
  // Fill overlapping times in select
  const select = document.getElementById('modal-time-select');
  select.innerHTML = '';
  
  const overlaps = calculateOverlaps(buddy);
  overlaps.forEach(o => {
    const opt = document.createElement('option');
    opt.value = `${o.day}요일 ${o.period}교시`;
    opt.innerText = `${o.day}요일 ${o.period}교시 (공동 공강)`;
    select.appendChild(opt);
  });
  
  // Set default message
  document.getElementById('modal-request-message').value = `안녕하세요! 시간표 보니까 ${overlaps[0].day}요일 ${overlaps[0].period}교시 공강이 겹치시네요. 같이 정문 돈까스 먹으러 갈래요?`;
  
  document.getElementById('bapyak-modal').style.display = 'flex';
}

function closeBapyakModal() {
  document.getElementById('bapyak-modal').style.display = 'none';
  pendingBapyakTarget = null;
}

function submitBapyakRequest() {
  const selectedTime = document.getElementById('modal-time-select').value;
  const reqMsg = document.getElementById('modal-request-message').value;
  
  // Save Bapyak status
  const bapyak = {
    buddyId: pendingBapyakTarget.id,
    buddyName: pendingBapyakTarget.name,
    buddyAvatar: pendingBapyakTarget.avatar,
    time: selectedTime,
    message: reqMsg,
    status: 'pending' // pending -> accepted
  };
  
  localStorage.setItem(`gonggangbap_bapyak_${currentUser.studentId}`, JSON.stringify(bapyak));
  
  closeBapyakModal();
  switchTab('home');
  showToast('밥약 신청이 전달되었습니다. 상대방 답변을 기다려주세요.');
  
  // Simulate automated acceptance after 4 seconds
  simulateBapyakAcceptance(pendingBapyakTarget.id);
}

function simulateBapyakAcceptance(buddyId) {
  setTimeout(() => {
    const bapyakData = localStorage.getItem(`gonggangbap_bapyak_${currentUser.studentId}`);
    if (bapyakData) {
      const bapyakObj = JSON.parse(bapyakData);
      if (bapyakObj.buddyId === buddyId) {
        // Change status to accepted
        bapyakObj.status = 'accepted';
        localStorage.setItem(`gonggangbap_bapyak_${currentUser.studentId}`, JSON.stringify(bapyakObj));
        
        // Push notification
        pushNotification(buddyId, '밥약 수락됨', `${bapyakObj.buddyName}님이 밥약을 수락했습니다! 대화방이 활성화되었습니다.`);
        
        // Create initial chat logs
        createInitialChatLogs(buddyId, bapyakObj.time, bapyakObj.message);
        
        // Update view if current
        if (document.getElementById('main-app-layout').style.display === 'flex') {
          renderDashboard();
          showToast(`🔔 ${bapyakObj.buddyName}님이 밥약 신청을 수락했습니다!`);
        }
      }
    }
  }, 4500);
}

// Notifications drawer simulator
function toggleNotifications() {
  const drawer = document.getElementById('notification-drawer');
  drawer.classList.toggle('active');
  
  if (drawer.classList.contains('active')) {
    renderNotificationsList();
  }
}

function pushNotification(buddyId, title, content) {
  const notis = JSON.parse(localStorage.getItem(`gonggangbap_notis_${currentUser.studentId}`) || '[]');
  
  notis.unshift({
    id: Date.now(),
    buddyId,
    title,
    content,
    time: '방금 전',
    unread: true
  });
  
  localStorage.setItem(`gonggangbap_notis_${currentUser.studentId}`, JSON.stringify(notis));
  
  // Update header notification badge count
  updateNotiBadge();
}

function updateNotiBadge() {
  const notis = JSON.parse(localStorage.getItem(`gonggangbap_notis_${currentUser.studentId}`) || '[]');
  const unreadCount = notis.filter(n => n.unread).length;
  
  const badge = document.getElementById('noti-badge');
  if (unreadCount > 0) {
    badge.innerText = unreadCount;
    badge.style.display = 'block';
  } else {
    badge.style.display = 'none';
  }
}

function renderNotificationsList() {
  const list = document.getElementById('notification-list');
  list.innerHTML = '';
  
  const notis = JSON.parse(localStorage.getItem(`gonggangbap_notis_${currentUser.studentId}`) || '[]');
  
  if (notis.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <i class="ri-notification-off-line"></i>
        <p>알림 내역이 없습니다.</p>
      </div>`;
    return;
  }
  
  notis.forEach(n => {
    const item = document.createElement('div');
    item.className = `notification-item ${n.unread ? 'unread' : ''}`;
    item.onclick = () => {
      // Mark as read
      n.unread = false;
      localStorage.setItem(`gonggangbap_notis_${currentUser.studentId}`, JSON.stringify(notis));
      updateNotiBadge();
      
      toggleNotifications();
      openChatWith(n.buddyId);
    };
    
    item.innerHTML = `
      <div class="notification-item-icon"><i class="ri-restaurant-line"></i></div>
      <div class="notification-item-text">
        <h5>${n.title}</h5>
        <p>${n.content}</p>
      </div>
      <span class="notification-item-time">${n.time}</span>
    `;
    list.appendChild(item);
  });
}


// --- 7. CHATTING SYSTEM LOGIC ---

function createInitialChatLogs(buddyId, bapyakTime, bapyakMsg) {
  const chatKey = `gonggangbap_chat_${currentUser.studentId}_${buddyId}`;
  
  const initialMessages = [
    {
      sender: 'me',
      text: `[밥약 신청 메시지] 약속 일시: ${bapyakTime}\n"${bapyakMsg}"`,
      time: '오후 12:00'
    },
    {
      sender: 'other',
      text: '안녕하세요! 매칭 신청 감사해요 ㅎㅎ 마침 저 그때 딱 공강이고 돈까스 너무 좋아해서 수락했어요! 어디서 만날까요?',
      time: '오후 12:01'
    }
  ];
  
  localStorage.setItem(chatKey, JSON.stringify(initialMessages));
}

function renderChatRooms() {
  const container = document.getElementById('chat-rooms-container');
  container.innerHTML = '';
  
  const bapyakData = localStorage.getItem(`gonggangbap_bapyak_${currentUser.studentId}`);
  
  if (!bapyakData) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="ri-message-3-line"></i>
        <p>열려있는 대화방이 없습니다.</p>
        <span style="font-size:0.75rem; color:var(--text-muted);">매칭을 진행해 밥약을 시작해보세요!</span>
      </div>`;
    return;
  }
  
  const bapyak = JSON.parse(bapyakData);
  if (bapyak.status !== 'accepted') {
    container.innerHTML = `
      <div class="empty-state">
        <i class="ri-time-line"></i>
        <p>밥약 수락 대기중인 대화방이 있습니다.</p>
        <span style="font-size:0.75rem; color:var(--text-muted);">${bapyak.buddyName} 님과의 약속 대기 중</span>
      </div>`;
    return;
  }
  
  // Render active chat
  const chatKey = `gonggangbap_chat_${currentUser.studentId}_${bapyak.buddyId}`;
  const messages = JSON.parse(localStorage.getItem(chatKey) || '[]');
  const lastMsg = messages.length > 0 ? messages[messages.length - 1].text : '약속이 완료되었습니다.';
  
  const item = document.createElement('div');
  item.className = 'chat-room-item';
  item.onclick = () => openChatWith(bapyak.buddyId);
  
  item.innerHTML = `
    <div class="avatar-mid" style="background:var(--accent-pink);">${bapyak.buddyAvatar}</div>
    <div class="chat-info">
      <div class="chat-meta-row">
        <h4>${bapyak.buddyName}</h4>
        <span class="chat-time">오늘</span>
      </div>
      <div class="chat-preview-row">
        <p>${lastMsg}</p>
      </div>
    </div>
  `;
  container.appendChild(item);
}

function openChatWith(buddyId) {
  const buddy = MOCK_BUDDIES.find(b => b.id === buddyId);
  currentChatBuddy = buddy;
  
  // Show chat screen sub-view
  document.getElementById('chat-list-view').style.display = 'none';
  document.getElementById('chat-room-view').style.display = 'flex';
  
  document.getElementById('chat-partner-name').innerText = buddy.name;
  
  // Render messages
  renderMessages();
}

function backToChatList() {
  document.getElementById('chat-room-view').style.display = 'none';
  document.getElementById('chat-list-view').style.display = 'block';
  currentChatBuddy = null;
  renderChatRooms();
}

function renderMessages() {
  const box = document.getElementById('chat-messages-box');
  box.innerHTML = '';
  
  const chatKey = `gonggangbap_chat_${currentUser.studentId}_${currentChatBuddy.id}`;
  const messages = JSON.parse(localStorage.getItem(chatKey) || '[]');
  
  messages.forEach(m => {
    const wrapper = document.createElement('div');
    wrapper.className = `msg-wrapper ${m.sender === 'me' ? 'sent' : 'received'}`;
    
    // Check if message is a shared restaurant card
    let bubbleContent = `<div class="msg-bubble">${m.text.replace(/\n/g, '<br>')}</div>`;
    
    if (m.isSharedCard) {
      const rest = MOCK_RESTAURANTS.find(r => r.id === m.restaurantId);
      bubbleContent = `
        <div class="msg-bubble-container">
          <div class="msg-bubble">식당 추천 카드를 보냈습니다.</div>
          <div class="chat-shared-card">
            <div class="shared-card-img" style="background-image: url('${rest.img}')"></div>
            <div class="shared-card-body">
              <h5>${rest.name}</h5>
              <p>${rest.menu}</p>
              <a href="#" class="shared-card-action" onclick="showSpecificRestaurant('${rest.id}')">
                식당정보 보기 <i class="ri-arrow-right-s-line"></i>
              </a>
            </div>
          </div>
        </div>`;
    }
    
    if (m.sender === 'me') {
      wrapper.innerHTML = `
        <span class="msg-time">${m.time}</span>
        ${bubbleContent}
      `;
    } else {
      wrapper.innerHTML = `
        <div class="msg-avatar">${currentChatBuddy.avatar}</div>
        <div class="msg-bubble-container">
          ${bubbleContent}
        </div>
        <span class="msg-time">${m.time}</span>
      `;
    }
    
    box.appendChild(wrapper);
  });
  
  // Auto scroll to bottom
  box.scrollTop = box.scrollHeight;
}

function sendChatMessage(textOverride = null) {
  const input = document.getElementById('chat-input-text');
  const text = textOverride || input.value.trim();
  
  if (!text) return;
  
  if (!textOverride) input.value = '';
  
  const chatKey = `gonggangbap_chat_${currentUser.studentId}_${currentChatBuddy.id}`;
  const messages = JSON.parse(localStorage.getItem(chatKey) || '[]');
  
  // Get current time formatted
  const now = new Date();
  let hr = now.getHours();
  let mn = now.getMinutes();
  const ampm = hr >= 12 ? '오후' : '오전';
  hr = hr % 12;
  hr = hr ? hr : 12; // 0 should be 12
  mn = mn < 10 ? '0' + mn : mn;
  const timeStr = `${ampm} ${hr}:${mn}`;
  
  messages.push({
    sender: 'me',
    text,
    time: timeStr
  });
  
  localStorage.setItem(chatKey, JSON.stringify(messages));
  renderMessages();
  
  // Simulate bot chat replies after 1.5 seconds
  simulateBotResponse(text);
}

function sendSuggestionMsg(text) {
  sendChatMessage(text);
}

// Bot Chatbot simulator logic
function simulateBotResponse(userMsg) {
  setTimeout(() => {
    if (!currentChatBuddy) return;
    
    const chatKey = `gonggangbap_chat_${currentUser.studentId}_${currentChatBuddy.id}`;
    const messages = JSON.parse(localStorage.getItem(chatKey) || '[]');
    
    // Simple response mapping based on key terms
    let replyText = '좋아요! 그러면 우리 만나서 맛있는 식사하고 공강 유익하게 보내요 ㅎㅎ';
    
    if (userMsg.includes('뭐 먹') || userMsg.includes('메뉴') || userMsg.includes('추천')) {
      const rest = MOCK_RESTAURANTS.find(r => r.id === currentChatBuddy.recommendedRestaurant);
      replyText = `음! 저는 제가 평소에 자주 가는 [${rest.name}] 어떠세요? 마침 제가 추천해 드리는 맛집 목록에도 있어요!`;
    } else if (userMsg.includes('학식')) {
      replyText = '학관 학식도 가성비 최고죠! 오늘의 메뉴 확인해 보고 가볼까요? 학생회관 앞에서 뵈어요!';
    } else if (userMsg.includes('만날') || userMsg.includes('어디서')) {
      replyText = '저희 전공 건물 중간 지점이나, 정문 입구 쪽에 있는 올리브영 앞에서 12시 10분에 뵙는 건 어떨까요?';
    } else if (userMsg.includes('돈까스')) {
      replyText = '돈까스는 진짜 못 참죠! 정문 돈까스 맛집 가봅시다 고고!!';
    }
    
    const now = new Date();
    let hr = now.getHours();
    let mn = now.getMinutes();
    const ampm = hr >= 12 ? '오후' : '오전';
    hr = hr % 12;
    hr = hr ? hr : 12;
    mn = mn < 10 ? '0' + mn : mn;
    const timeStr = `${ampm} ${hr}:${mn}`;
    
    messages.push({
      sender: 'other',
      text: replyText,
      time: timeStr
    });
    
    localStorage.setItem(chatKey, JSON.stringify(messages));
    renderMessages();
  }, 1500);
}

// Shared picker functions
function showRestaurantPicker() {
  const container = document.getElementById('picker-restaurant-list');
  container.innerHTML = '';
  
  MOCK_RESTAURANTS.forEach(r => {
    const item = document.createElement('div');
    item.className = 'picker-item';
    item.onclick = () => shareRestaurantCard(r.id);
    
    item.innerHTML = `
      <div class="picker-img" style="background-image: url('${r.img}')"></div>
      <div class="picker-info">
        <h5>${r.name}</h5>
        <p>${r.menu}</p>
      </div>
      <i class="ri-share-forward-line" style="color:var(--accent-cyan);"></i>
    `;
    container.appendChild(item);
  });
  
  document.getElementById('restaurant-picker-modal').style.display = 'flex';
}

function closeRestaurantPicker() {
  document.getElementById('restaurant-picker-modal').style.display = 'none';
}

function shareRestaurantCard(restId) {
  closeRestaurantPicker();
  
  const chatKey = `gonggangbap_chat_${currentUser.studentId}_${currentChatBuddy.id}`;
  const messages = JSON.parse(localStorage.getItem(chatKey) || '[]');
  
  const now = new Date();
  let hr = now.getHours();
  let mn = now.getMinutes();
  const ampm = hr >= 12 ? '오후' : '오전';
  hr = hr % 12;
  hr = hr ? hr : 12;
  mn = mn < 10 ? '0' + mn : mn;
  const timeStr = `${ampm} ${hr}:${mn}`;
  
  messages.push({
    sender: 'me',
    text: '식당 카드를 추천 공유했습니다.',
    time: timeStr,
    isSharedCard: true,
    restaurantId: restId
  });
  
  localStorage.setItem(chatKey, JSON.stringify(messages));
  renderMessages();
  
  // Bot reacts to restaurant recommendation
  setTimeout(() => {
    if (!currentChatBuddy) return;
    
    const rest = MOCK_RESTAURANTS.find(item => item.id === restId);
    
    const replyMsgs = [
      `와! 여기 대박이죠 ㅠㅠ 안 그래도 한 번 가보고 싶었어요!`,
      `오! 여기 제 최애 식당인데 통했네요 ㅋㅋㅋ 무조건 고고입니다!`,
      `오옹 맛있어 보여요! 오늘은 여기로 장소 확정하시죠!`
    ];
    
    const rText = replyMsgs[Math.floor(Math.random() * replyMsgs.length)];
    
    const botMsgs = JSON.parse(localStorage.getItem(chatKey) || '[]');
    botMsgs.push({
      sender: 'other',
      text: rText,
      time: timeStr
    });
    
    localStorage.setItem(chatKey, JSON.stringify(botMsgs));
    renderMessages();
  }, 1800);
}

function showSpecificRestaurant(restId) {
  switchTab('restaurants');
  
  // Small scroll trick to focus card
  setTimeout(() => {
    const el = document.getElementById(`rest-card-${restId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.style.borderColor = 'var(--accent-pink)';
      setTimeout(() => { el.style.borderColor = 'var(--glass-border)'; }, 3000);
    }
  }, 100);
}

function showRestaurantRecommends() {
  if (currentChatBuddy) {
    showSpecificRestaurant(currentChatBuddy.recommendedRestaurant);
  }
}


// --- 8. RESTAURANTS VIEW LOGIC ---

function renderRestaurantsList(categoryFilter) {
  const container = document.getElementById('restaurants-container');
  container.innerHTML = '';
  
  let list = MOCK_RESTAURANTS;
  if (categoryFilter !== 'all') {
    list = list.filter(r => r.category === categoryFilter);
  }
  
  list.forEach(r => {
    const card = document.createElement('div');
    card.className = 'restaurant-card';
    card.id = `rest-card-${r.id}`;
    
    card.innerHTML = `
      <div class="restaurant-img" style="background-image: url('${r.img}')">
        <span class="restaurant-tag-badge">${getCategoryName(r.category)}</span>
      </div>
      <div class="restaurant-card-body">
        <div class="restaurant-title-row">
          <h4>${r.name}</h4>
          <span class="restaurant-rating"><i class="ri-star-fill"></i> ${r.rating}</span>
        </div>
        <p class="restaurant-menu-desc">대표메뉴: ${r.menu}</p>
        <div class="restaurant-recommend-box">
          <div class="recommender-avatar">${r.recommenderAvatar}</div>
          <p class="recommend-text"><strong>${r.recommender} 학우 한마디:</strong> "${r.review}"</p>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function filterRestaurants(category) {
  document.querySelectorAll('.category-pill').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
  
  renderRestaurantsList(category);
}

function getCategoryName(cat) {
  switch(cat) {
    case 'korean': return '한식';
    case 'japanese': return '일식';
    case 'chinese': return '중식/마라';
    case 'western': return '양식';
    default: return '음식';
  }
}


// --- 9. UTILITY UI TOAST ---
function showToast(message) {
  // Create toast container if not present
  let box = document.getElementById('app-toast-container');
  if (!box) {
    box = document.createElement('div');
    box.id = 'app-toast-container';
    box.style.position = 'absolute';
    box.style.bottom = '80px';
    box.style.left = '50%';
    box.style.transform = 'translateX(-50%)';
    box.style.zIndex = '99';
    box.style.display = 'flex';
    box.style.flexDirection = 'column';
    box.style.gap = '8px';
    box.style.width = '85%';
    box.style.pointerEvents = 'none';
    
    const targetParent = document.querySelector('.mobile-container');
    if (targetParent) targetParent.appendChild(box);
  }
  
  const toast = document.createElement('div');
  toast.style.background = 'rgba(10, 11, 22, 0.95)';
  toast.style.border = '1px solid var(--primary)';
  toast.style.borderRadius = '12px';
  toast.style.padding = '12px 16px';
  toast.style.color = '#fff';
  toast.style.fontSize = '0.8rem';
  toast.style.fontWeight = '600';
  toast.style.textAlign = 'center';
  toast.style.boxShadow = '0 8px 24px rgba(0,0,0,0.5)';
  toast.style.opacity = '0';
  toast.style.transform = 'translateY(15px)';
  toast.style.transition = 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
  
  toast.innerText = message;
  box.appendChild(toast);
  
  // Trigger animation reflow
  setTimeout(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
  }, 50);
  
  // Fade out and remove
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-10px)';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
}
