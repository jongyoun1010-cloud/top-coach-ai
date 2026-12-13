// Qualitative pick recommendations for the three owned top-lane champions.
// This is a matchup-identity heuristic, NOT a win-rate or statistical tier list.
// Revisit these rules with patch-, rank-, region- and sample-size-qualified data when available.

import { OWNED_CHAMPIONS } from "./matchups";

const PICK_ORDER = {
  Gangplank: ["요네", "암베사", "잭스"],
  Malphite: ["요네", "암베사", "잭스"],
  Jax: ["암베사", "요네", "잭스"],
  Irelia: ["잭스", "암베사", "요네"],
  Olaf: ["잭스", "암베사", "요네"],
  Fiora: ["잭스", "암베사", "요네"],
  Kennen: ["요네", "암베사", "잭스"],
  Renekton: ["잭스", "암베사", "요네"],
  Warwick: ["잭스", "요네", "암베사"],
  Camille: ["잭스", "암베사", "요네"],
  Poppy: ["요네", "잭스", "암베사"],
  Sion: ["요네", "잭스", "암베사"],
  Darius: ["잭스", "요네", "암베사"],
  Gnar: ["요네", "암베사", "잭스"],
  Illaoi: ["요네", "암베사", "잭스"],
  Shen: ["요네", "잭스", "암베사"],
  Pantheon: ["잭스", "암베사", "요네"],
  Garen: ["잭스", "암베사", "요네"],
  Singed: ["요네", "암베사", "잭스"],
  Jayce: ["요네", "암베사", "잭스"],
  Zaahen: ["잭스", "암베사", "요네"],
  Mordekaiser: ["요네", "잭스", "암베사"],
  Teemo: ["요네", "암베사", "잭스"],
  Akali: ["잭스", "암베사", "요네"],
  DrMundo: ["요네", "잭스", "암베사"],
  Aatrox: ["잭스", "암베사", "요네"],
  Volibear: ["잭스", "요네", "암베사"],
  Galio: ["요네", "암베사", "잭스"],
  Sett: ["잭스", "암베사", "요네"],
  Gragas: ["요네", "암베사", "잭스"],
  Kled: ["잭스", "암베사", "요네"],
  Ryze: ["요네", "암베사", "잭스"],
  Gwen: ["잭스", "암베사", "요네"],
  Urgot: ["요네", "암베사", "잭스"],
  Yone: ["잭스", "암베사", "요네"],
  Nasus: ["요네", "잭스", "암베사"],
  Vladimir: ["요네", "암베사", "잭스"],
  Ornn: ["요네", "잭스", "암베사"],
  Rumble: ["요네", "암베사", "잭스"],
  Yorick: ["요네", "잭스", "암베사"],
  KSante: ["요네", "잭스", "암베사"],
  Quinn: ["요네", "암베사", "잭스"],
  Anivia: ["요네", "암베사", "잭스"],
  Kayle: ["요네", "잭스", "암베사"],
  Heimerdinger: ["요네", "암베사", "잭스"],
  Riven: ["잭스", "암베사", "요네"],
  Ambessa: ["잭스", "요네", "암베사"],
  Zed: ["잭스", "암베사", "요네"],
  Chogath: ["요네", "잭스", "암베사"],
  Tryndamere: ["잭스", "암베사", "요네"],
  Vayne: ["요네", "암베사", "잭스"],
  Yasuo: ["잭스", "암베사", "요네"],
  Zac: ["요네", "잭스", "암베사"],
  Udyr: ["잭스", "암베사", "요네"],
  TahmKench: ["요네", "잭스", "암베사"],
  Maokai: ["요네", "잭스", "암베사"],
  MonkeyKing: ["잭스", "암베사", "요네"],
  Sylas: ["잭스", "암베사", "요네"],
  Varus: ["요네", "암베사", "잭스"],
  Trundle: ["잭스", "요네", "암베사"],
  MasterYi: ["잭스", "암베사", "요네"],
  Neeko: ["요네", "암베사", "잭스"],
  Corki: ["요네", "암베사", "잭스"]
};

const PICK_PROFILES = {
  "요네": {
    strength: "긴 사거리 진입과 E 복귀를 활용해 원거리 견제·거리 조절형 상대에게 접근할 선택지가 있습니다.",
    caution: "진입 경로에 확정 군중 제어기가 있거나 E 복귀 지점이 읽히면 역공을 받기 쉽습니다."
  },
  "암베사": {
    strength: "스킬 사이 패시브 이동으로 거리와 교환 타이밍을 조절할 수 있어, 스킬 회피와 연속 교환이 중요한 구도에서 선택지가 있습니다.",
    caution: "에너지와 이동기를 소진하면 이탈이 어려워지고, 강한 군중 제어 연계에는 취약할 수 있습니다."
  },
  "잭스": {
    strength: "반격으로 평타 중심 교환을 제한하고, 시간이 지날수록 결투·사이드 운영 선택지를 만들 수 있습니다.",
    caution: "원거리 견제와 강한 마법 피해, 반격을 무력화하는 스킬을 가진 상대에게는 접근과 웨이브 관리가 중요합니다."
  }
};

const LABELS = ["1순위 추천", "대안 픽", "상황별 선택"];

export function getPickRecommendations(enemyName) {
  const entry = Object.entries(PICK_ORDER).find(([id]) => {
    const koNames = {
      DrMundo: "문도 박사", KSante: "크산테", Chogath: "초가스",
      MonkeyKing: "오공", MasterYi: "마스터 이"
    };
    return (koNames[id] || id) === enemyName ||
      (id === "Yone" && enemyName === "요네") ||
      (id === "Ambessa" && enemyName === "암베사");
  });

  if (!entry) return null;
  const [enemyId, order] = entry;
  const first = order[0];
  const second = order[1];
  const third = order[2];
  const confidence = ["Gangplank", "Malphite", "Darius", "Fiora", "Irelia", "Jax", "Teemo", "Quinn", "Vayne", "Tryndamere", "Yasuo", "Trundle"].includes(enemyId)
    ? "보통"
    : "낮음";

  return {
    enemyId,
    bestPick: first,
    confidence,
    reason: PICK_PROFILES[first].strength,
    caution: PICK_PROFILES[first].caution,
    ranking: [first, second, third].filter(champion => OWNED_CHAMPIONS.includes(champion)).map((champion, index) => ({
      champion,
      label: LABELS[index],
      rationale: PICK_PROFILES[champion].strength,
      caution: PICK_PROFILES[champion].caution
    })),
    disclaimer: "챔피언 특성과 일반적인 스킬 상호작용을 바탕으로 한 정성적 추천입니다. 실제 승률·최근 패치 통계로 검증된 순위가 아니며, 숙련도·룬·정글 개입·조합에 따라 결과가 달라집니다."
  };
}
