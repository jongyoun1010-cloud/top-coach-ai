// Matchup guidance is independent from official champion metadata.
// Never label a guide statistically verified without a sourced dataset.
export const OWNED_CHAMPIONS = ["요네", "암베사", "잭스"];
export const REVIEWED_MATCHUPS = {
  "아트록스": {
    recommendedPick: "암베사", status: "검증 전 · 가이드 초안",
    evidence: { status: "expert-guide-draft", patch: null, rank: null, region: null, games: null, source: null, reviewedAt: null },
    summary: "암베사의 기동성으로 아트록스 Q의 유효 타격 구간을 피하고, 주요 스킬이 빠진 뒤 짧게 교환하는 구도가 핵심입니다.",
    phases: [
      { level: "1~2레벨", action: "아트록스 Q 사거리 안에서 무리하게 CS를 먹지 말고, Q의 끝부분과 중앙 타격을 구분해 회피합니다." },
      { level: "3레벨 이후", action: "이동기를 Q 회피에 우선 활용합니다. 아트록스 Q가 빗나가거나 E가 빠진 뒤 짧게 반격합니다." },
      { level: "6레벨 이후", action: "아트록스 궁극기 활성화 중에는 무리한 장기전을 피하고, 스킬 공백에 교전을 엽니다." }
    ],
    danger: "아트록스 Q를 연속으로 맞거나 W 사슬 범위에서 빠져나오지 못하면 교환이 급격히 불리해질 수 있습니다.",
    macro: "웨이브가 길게 형성되면 추격 위험이 커지므로, 정글 위치와 웨이브 위치를 확인한 뒤 교전합니다.",
    notes: "통계 검증 전의 전략 초안이며 특정 패치의 승률 우위를 보장하지 않습니다."
  }
};
export function getMatchupGuide(enemyName) { return REVIEWED_MATCHUPS[enemyName] || null; }
