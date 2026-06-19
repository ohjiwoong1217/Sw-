# 🍽️ 공강밥 (Gong-Gang-Bap)

> **공강 시간을 더 가치 있게, 밥약을 더 쉽게!**  
> 대학생들의 공강 시간표를 자동으로 분석하여 같이 밥 먹을 학우를 매칭해 주는 캠퍼스 밥약 매칭 서비스입니다.

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)

---

## ✨ 주요 기능 (Key Features)

### 1. 💳 학생증 안전 인증 & 회원가입
* **학생증 OCR 스캔 시뮬레이션**: 업로드된 학생증 이미지를 스캔하여 이름, 학번, 학과 정보를 자동으로 추출하고 파싱합니다.
* **휴대폰 SMS 인증**: 본인 인증번호 발송 및 3분 유효시간 타이머 기능을 제공합니다.

### 2. 📅 인터랙티브 시간표 등록
* **요일/교시별 그리드 편집**: 마우스 클릭이나 모바일 터치로 자신의 수업 일정을 직관적으로 등록할 수 있습니다.
* **공강 자동 연산**: 등록되지 않은 빈 교시를 시스템이 자동으로 '공강 시간'으로 인식하여 매칭 풀(Pool)에 등록합니다.

### 3. 🤝 스마트 공강 매칭
* **공강 일치율 산출**: 학우들과의 시간표 교집합을 실시간 비트 연산하여 매칭 Affinity(일치도 %)를 보여줍니다.
* **맞춤형 필터링**: 동일학과 학우 찾기, 점심 시간대(12:00~15:00) 공강 겹침 친구 필터링 기능을 탑재하고 있습니다.

### 4. 💬 밥약 신청 & 실시간 메신저
* **밥약(식사 약속) 제안**: 원하는 요일/교시를 조율하여 밥약을 제안합니다.
* **자동 수락 알림**: 신청 완료 수 초 후 상대방 학우가 제안을 수락했다는 실시간 푸시 알림이 발송됩니다.
* **가상 챗봇 채팅**: 약속이 성사되면 개설되는 채팅방에서 챗봇과의 대화를 통해 약속 장소와 메뉴를 정할 수 있습니다.
* **식당 카드 공유**: 대화 중 맛집 정보를 카드 형태로 채팅 메시지에 즉시 공유하는 기능이 포함되어 있습니다.

### 5. 🍜 학우 추천 로컬 맛집
* 밥약 성공 멤버들이 남긴 캠퍼스 근처 생생한 한식, 일식, 중식, 양식 맛집 정보와 학우 리뷰를 제공합니다.

---

## 🛠️ 기술 스택 (Tech Stack)

* **Frontend**: HTML5, Vanilla CSS (Custom Properties, Grid & Flexbox, Keyframe Animations), Vanilla JavaScript (ES6)
* **Data Persistence**: 브라우저 `LocalStorage`를 활용한 모의 데이터베이스(Mock DB) 및 로그인 세션 영구 유지
* **Icons**: Remix Icon Font CDN
* **Fonts**: Google Fonts (Pretendard & Outfit)

---

## 🚀 실행 및 배포 방법 (How to Run & Deploy)

### 1. 로컬 환경에서 실행
본 프로젝트는 순수 프론트엔드 파일(Static Asset)로만 이루어져 있어 별도의 서버 실행 명령어 없이 바로 구동 가능합니다.
1. 이 레포지토리를 클론합니다:
   ```bash
   git clone https://github.com/사용자이름/gonggangbap.git
   ```
2. `gonggangbap` 폴더 안의 `index.html` 파일을 더블 클릭하여 크롬이나 사파리 등 브라우저로 엽니다.

* **체험용 테스트 로그인 계정 정보**:
  * **학번**: `2026131628`
  * **비밀번호**: `123456`

### 2. GitHub Pages 무료 배포 (권장)
GitHub Pages를 통해 본 서비스를 10초 만에 실제 웹사이트로 무료 배포할 수 있습니다.
1. GitHub 레포지토리를 생성하고 코드를 푸시합니다.
2. 레포지토리의 **Settings** -> **Pages** 메뉴로 이동합니다.
3. Build and deployment의 Source를 `Deploy from a branch`로 설정합니다.
4. Branch를 `main` (또는 `master`) / `/root` 로 선택하고 **Save** 버튼을 누릅니다.
5. 약 1~2분 뒤 생성되는 배포 URL(`https://사용자이름.github.io/gonggangbap`)로 모바일이나 PC에서 즉시 접속 가능합니다.

---

## 📂 폴더 구조 (Folder Structure)

```text
gonggangbap/
├── index.html     # SPA 전체 화면 및 모달 모음
├── style.css      # 미려한 네온 글래스모피즘 테마 및 레이아웃 CSS
├── app.js         # 매칭 알고리즘, 챗봇 동작, 세션 관리 핵심 스크립트
├── .gitignore     # 불필요한 빌드/설정 파일 추적 제외 설정
└── README.md      # 프로젝트 설명서 (현재 파일)
```

---

## 📄 라이선스 (License)

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
