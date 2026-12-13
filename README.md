# Top Coach AI — 개인용 LoL 탑 라인 코치

현재 버전은 Electron + React 기반의 **실행 가능한 UI 프로토타입**입니다.

## 현재 구현
- OP.GG 스타일의 데스크톱 레이아웃
- 상대 챔피언 검색 및 선택
- 사용자 챔피언 선택(요네/암베사/잭스)
- 상대 탑 챔피언에 따라 보유한 3개 챔피언의 추천 우선순위와 선택 근거 표시
- 요네·암베사·잭스 각각 한국 탑 후보 63종과의 정성적 매치업 가이드(총 189개, 미러전 포함)
- 전적 분석 / 통계 화면의 초기 구조
- Riot ID, 지역, API 키 입력 UI

## 아직 연결되지 않은 기능
- Riot API 실제 호출 및 전적 분석
- 최근 2개월 마스터+ 매치업/룬/아이템 통계 공급원
- AI 분석 API
- 설정의 안전한 로컬 저장
- 자동 패치 데이터 갱신

중요: 189개 가이드는 챔피언별 스킬 상호작용을 바탕으로 작성한 정성적 운영 초안입니다. 매치업별 승률·최적 빌드·룬 통계로 검증된 자료가 아니며, 최신 2개월 마스터+ 통계나 실시간 추천으로 간주하면 안 됩니다.

## 실행 방법
1. Node.js LTS 설치
2. 이 폴더에서 터미널 실행
3. `npm install`
4. `npm run dev`

## Windows 설치 파일 만들기
Windows 환경에서:
1. `npm install`
2. `npm run dist`
3. `release` 폴더의 설치 파일 실행

## Riot API 연동 전 체크
- Riot Developer Portal에서 개발용 API 키 발급
- Riot 정책 및 제품 등록 요건 확인
- API 키를 프런트엔드 코드에 하드코딩하지 말 것
- Riot API는 개인 매치 기록을 제공하지만, 마스터+ 매치업 통계 자체를 완성된 형태로 제공하지는 않습니다. 해당 통계에는 별도의 허용된 데이터 공급원 또는 자체 집계 파이프라인이 필요합니다.


## 자동 업데이트 (Windows)

설정 및 배포 절차는 `README-AUTO-UPDATE-KO.md`를 참고하세요. 기존 v0.1.0 사용자는 자동 업데이트 기능이 포함된 v0.2.0 설치 파일을 한 번 수동 설치해야 합니다.

## Top-lane matchup database update (v0.3.0)

- Opponent search now uses a role-specific roster snapshot rather than a short manually typed list.
- The current roster snapshot is from LOL.PS: Patch 26.24, Korea, Emerald+, pick rate >=0.5%, captured 2026-12-13. It currently covers the commonly played top picks in that dataset.
- Champion names/images are loaded from Riot Data Dragon; an offline top-roster fallback is included.
- Matchup guides live independently in `src/data/matchups.js`: 3 owned champions (Yone, Ambessa, Jax) x 63 top-lane roster opponents = 189 qualitative guides, including mirror matchups.
- Each guide includes lane-phase actions, matchup-specific enemy threat/counterplay, macro notes, and an explicit statement that statistical verification is pending.
- `src/data/statistics.js` defines the required fields for future ranked-stat integration (patch, region, rank, role, queue, sample size, and retrieval time).

**Data limitation:** this is a qualitative matchup-guide layer, not a complete Master+ last-60-days statistical dataset. LOL.PS snapshot rank coverage is Emerald+. The 189 guides do not claim win-rate advantages or statistically optimal builds. Master+ matchup statistics, runes, builds, and automatic patch refresh still require a permitted stats provider and a validation pipeline.


## Matchup pick advisor update

- Added `src/data/pickRecommendations.js` with a matchup-identity heuristic for all 63 roster opponents.
- The UI now ranks Yone, Ambessa, and Jax for the selected opponent, explains the recommended pick's strengths and risks, and lets the user select a recommended champion with one click.
- Recommendations are qualitative champion-kit judgments, not win-rate predictions or patch-verified statistical rankings. The UI labels confidence conservatively and displays this limitation.
