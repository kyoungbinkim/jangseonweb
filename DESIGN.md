# Jangseon Tools Design System

## 1. Atmosphere & Identity

정확한 수치와 검토 근거를 차분하게 다루는 유신 엔지니어링 작업대다. 기존 화면의 파란색을 계승하되, 짙은 청록빛 네이비 사이드바와 밝은 작업면을 대비시킨다. 시그니처는 홈 중앙의 단단한 유신 워드마크와, 모든 결과 화면에서 반복되는 얇은 청록 강조선이다.

## 2. Color

| Role | Token | Value | Usage |
|---|---|---|---|
| Canvas | `--color-canvas` | `#eef2f3` | 앱 배경 |
| Surface | `--color-surface` | `#ffffff` | 입력·결과 패널 |
| Surface muted | `--color-surface-muted` | `#f5f7f7` | 보조 영역 |
| Sidebar | `--color-sidebar` | `#102b32` | 고정 내비게이션 |
| Sidebar active | `--color-sidebar-active` | `#1d4851` | 현재 메뉴 |
| Text | `--color-text` | `#172529` | 본문 |
| Text muted | `--color-text-muted` | `#607176` | 설명·라벨 |
| Border | `--color-border` | `#d7e0e2` | 구분선 |
| Accent | `--color-accent` | `#087f8c` | 주요 동작·포커스 |
| Accent hover | `--color-accent-hover` | `#066a75` | 주요 동작 호버 |
| Accent soft | `--color-accent-soft` | `#d9f0f1` | 강조 결과 배경 |
| Success | `--color-success` | `#2f7d61` | 완료 상태 |
| Error | `--color-error` | `#b43b3b` | 입력 오류·삭제 |
| Warning | `--color-warning` | `#9a6417` | 주의 정보 |

색상은 위 토큰으로만 사용한다. 강조색은 상호작용과 중요한 계산 결과에만 쓴다.

## 3. Typography

| Level | Token | Size | Weight | Line height | Usage |
|---|---|---:|---:|---:|---|
| Display | `--type-display` | `clamp(2.25rem, 6vw, 4.5rem)` | 800 | 1 | 홈 워드마크 |
| H1 | `--type-h1` | `2rem` | 750 | 1.2 | 화면 제목 |
| H2 | `--type-h2` | `1.25rem` | 700 | 1.3 | 패널 제목 |
| Body | `--type-body` | `1rem` | 400 | 1.6 | 기본 본문 |
| Body small | `--type-small` | `0.875rem` | 400 | 1.5 | 보조 정보 |
| Caption | `--type-caption` | `0.75rem` | 650 | 1.4 | 필드 라벨·메타 |

- Primary: `"Pretendard Variable", Pretendard, "Noto Sans KR", system-ui, sans-serif`
- Numeric: `"SFMono-Regular", Consolas, "Liberation Mono", monospace`
- 숫자에는 `font-variant-numeric: tabular-nums`를 적용한다.

## 4. Spacing & Layout

기본 단위는 4px이다.

| Token | Value | Usage |
|---|---:|---|
| `--space-1` | `0.25rem` | 아이콘 내부 |
| `--space-2` | `0.5rem` | 인라인 간격 |
| `--space-3` | `0.75rem` | 필드 내부 |
| `--space-4` | `1rem` | 기본 간격 |
| `--space-5` | `1.25rem` | 작은 패널 |
| `--space-6` | `1.5rem` | 패널 패딩 |
| `--space-8` | `2rem` | 섹션 간격 |
| `--space-10` | `2.5rem` | 화면 상단 |
| `--space-12` | `3rem` | 큰 화면 여백 |

- 앱 셸: `15rem / minmax(0, 1fr)` 고정 사이드바 그리드.
- 모바일 사이드바: `4.5rem`; 텍스트 라벨은 숨기고 아이콘과 툴팁을 유지한다.
- 콘텐츠 최대 폭: `76rem`.
- 결과 그리드: `repeat(auto-fit, minmax(min(13rem, 100%), 1fr))`.
- 메인 작업 영역만 수직 스크롤을 소유한다. 사이드바는 고정된다.

## 5. Components

### App shell
- **Structure**: `aside > nav` + `main`.
- **States**: 내비게이션 기본, 호버, 현재, 포커스.
- **Accessibility**: 현재 메뉴는 `aria-current="page"`, 모바일 항목은 `aria-label` 제공.
- **Motion**: 색상과 `transform`만 150ms.
- **Layout**: `fixed-sidenav-shell`; `main`이 유일한 스크롤 소유자.

### Field
- **Structure**: `label > span + input|select`.
- **States**: 기본, 호버, 포커스, 비활성, 오류.
- **Accessibility**: 모든 입력은 화면에 보이는 라벨과 연결한다.
- **Spacing**: `--space-2`, `--space-3`.

### Button
- **Variants**: primary, secondary, quiet, danger.
- **States**: 기본, 호버, 활성, 포커스, 비활성, loading.
- **Accessibility**: 색상 외에도 텍스트와 상태 속성으로 의미를 전달한다.
- **Motion**: 누름 시 `translateY(1px)`, 150ms.

### Work panel
- **Structure**: `section > header + body`.
- **Variants**: input, result, history.
- **States**: 기본, empty, error, populated.
- **Depth**: 흰 표면, 얇은 테두리, 한 방향의 낮은 그림자.
- **Layout**: 내부 `stack`; 긴 문자열은 줄바꿈한다.

### Metric
- **Structure**: label + tabular value.
- **Variants**: default, emphasized.
- **States**: populated, empty.
- **Accessibility**: 단위가 값과 함께 읽힌다.

## 6. Motion & Interaction

| Type | Duration | Easing | Usage |
|---|---:|---|---|
| Micro | 150ms | ease-out | 버튼·메뉴 |
| Standard | 240ms | ease-in-out | 화면 진입 |

- `transform`과 `opacity`만 애니메이션한다.
- `prefers-reduced-motion: reduce`에서는 비필수 애니메이션을 제거한다.
- 모든 상호작용 요소에 명확한 `:focus-visible` 링을 제공한다.

## 7. Depth & Surface

전략은 `mixed`다. 패널은 `1px` 테두리와 한 방향의 낮은 그림자를 함께 사용하고, 중첩된 결과 요소는 색조 변화만으로 구분한다. 사이드바는 그림자 없이 캔버스와 명도 차이로 분리한다.

| Token | Value | Usage |
|---|---|---|
| `--shadow-panel` | `0 12px 32px rgba(16, 43, 50, 0.08)` | 작업 패널 |
| `--radius-sm` | `0.5rem` | 입력·작은 버튼 |
| `--radius-md` | `0.875rem` | 메트릭 |
| `--radius-lg` | `1.25rem` | 패널 |

## 8. Accessibility Constraints & Accepted Debt

### Constraints

- WCAG 2.2 AA: 본문 4.5:1, 큰 글자 3:1 이상의 대비.
- 전체 키보드 접근, 보이는 포커스, 최소 44px 터치 영역.
- 375px에서 주 콘텐츠의 수평 스크롤이 없어야 한다.
- 오류는 `role="alert"`로 알리고 입력 근처에 표시한다.
- `prefers-reduced-motion`과 인쇄 모드를 지원한다.

### Accepted Debt

| Item | Location | Why accepted | Owner / Exit |
|---|---|---|---|
| 공식 유신 CI 원본 대신 텍스트 기반 워드마크 사용 | 홈·사이드바 | 저장소에 사용 허가가 명확한 CI 원본이 없음 | 승인된 SVG/PNG를 받으면 교체 |
| PDF 보고서는 브라우저 인쇄 대화상자를 사용 | 연봉 산정 결과 | 한글 폰트를 포함한 클라이언트 PDF 생성은 번들 비용이 큼 | 전용 PDF 요구 시 서버 또는 폰트 포함 생성기로 교체 |
