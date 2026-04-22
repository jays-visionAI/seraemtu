# Implementation Plan: 서래미투

## Summary
서래미투 지역 맛집을 소개하는 웹 앱. 한식/중식/양식 등 다양한 음식점을 카테고리별로 탐색하고, 날짜/시간/인원을 선택하여 예약을 신청할 수 있는 서비스.

## Scope
### In Scope
- 맛집 목록 (카테고리별 필터링, 검색)
- 맛집 상세 정보 (주차, 룸 구비 여부 포함)
- 예약 시스템 (날짜/시간/인원 선택 + 관리자 승인)

### Out of Scope
- 실제 결제 기능
- 관리자 대시보드
- 지도 연동

## Design
- **Style**: Modern Modern (모던 모던)
- **Color Palette**: 
  - Primary: #6366F1 (Indigo)
  - Secondary: #F59E0B (Amber)
  - Background: #FAFAFA
  - Surface: #FFFFFF
  - Text: #1F2937

## Data Model
### Restaurant
```typescript
interface Restaurant {
  id: string;
  name: string;
  category: string;
  subCategory: string;
  address: string;
  phone: string;
  imageUrl: string;
  rating: number;
  menu: string[];
  hours: string;
  parking: boolean;
  room: boolean;
}
```

### Reservation
```typescript
interface Reservation {
  id: string;
  restaurantId: string;
  date: string;
  time: string;
  partySize: number;
  name: string;
  phone: string;
  status: 'pending' | 'approved' | 'auto-approved';
}
```

## Planned Changes
| File | Action | Purpose |
|------|--------|---------|
| src/data/restaurants.json | Create | 맛집 데이터 (한식/중식/양식 + 세부카테고리) |
| src/types/index.ts | Create | TypeScript 인터페이스 정의 |
| src/components/Header.tsx | Create | 헤더 (로고 + 검색) |
| src/components/RestaurantCard.tsx | Create | 맛집 카드 컴포넌트 |
| src/components/CategoryFilter.tsx | Create | 카테고리 필터 |
| src/pages/Home.tsx | Create | 메인 페이지 |
| src/pages/Detail.tsx | Create | 맛집 상세 페이지 |
| src/pages/Reservation.tsx | Create | 예약 페이지 |
| src/App.tsx | Create | 라우팅 설정 |
| src/index.css | Create | 글로벌 스타일 |
| src/App.css | Create | App 스타일 |

## Technical Approach
- **Stack**: Vite + React + TypeScript
- **Routing**: React Router v6
- **Styling**: CSS Modules 또는 일반 CSS
- **Data**: 정적 JSON 파일
- **State**: React useState/useContext

## Categories (세부 카테고리 포함)
- **한식**: 찌개/전골, 삼겹살, 치킨, 해장, 한정식, 냉면
- **중식**: 짜장면, 마라, 양꼬치, 딤섬,훠궈
- **양식**: 스테이크, 파스타, 피자, 브런치

## Reservation Flow
1. 맛집 선택 → 상세 페이지
2. "예약하기" 버튼 클릭
3. 날짜/시간/인원/이름/연락처 입력
4. 제출 시:
   - 조건 충족 시: 자동 승인 (확인 메시지)
   - 조건 미충족 시: 관리자 승인 대기 (대기 메시지)

## Estimated Complexity
Medium — CRUD + Routing + JSON Data

## Risk Assessment
- 데이터 품질: 실제 맛집 정보 유사 데이터 생성