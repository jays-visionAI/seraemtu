# 서래미투 - 서래마을 맛집 예약 서비스

모던한 UI의 서래마을 지역 맛집 탐색 및 예약 웹 앱입니다.

## 주요 기능

- 🍽️ **맛집 탐색** - 한식/중식/양식 카테고리별 검색
- 🔍 **검색 기능** - 상호명, 메뉴, 주소로 검색
- 📅 **예약 시스템** - 날짜/시간/인원 선택 예약
- ✅ **자동 승인** - 2명 이하, 오후 2~5시 방문 시 자동 승인
- 🔐 **관리자 승인** - 그 외 경우 관리자 확인 후 승인

## 기술 스택

- React 18 + TypeScript
- Vite (빌드 툴)
- React Router v6
- localStorage (데이터 저장)

## 시작하기

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build
```

## 프로젝트 구조

```
src/
├── components/     # 재사용 컴포넌트
│   ├── Header.tsx
│   ├── CategoryFilter.tsx
│   └── RestaurantCard.tsx
├── pages/          # 페이지 컴포넌트
│   ├── Home.tsx
│   ├── Detail.tsx
│   ├── Reservation.tsx
│   ├── MyReservations.tsx
│   └── AdminDashboard.tsx
├── data/           # 정적 데이터
│   └── restaurants.json
└── App.tsx         # 라우팅 설정
```

## 예약 규칙

- **자동 승인**: 2명 이하 + 오후 2시~5시 방문 → 즉시 승인
- **관리자 승인**: 3명 이상 또는 오후 2시~5시 외 시간 → 관리자 확인 후 승인
- **예약 유형**: 일반 예약 / 주문 예약 선택 가능

## 라이선스

MIT License