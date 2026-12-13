// Champion catalog for Top Coach AI.
// The champion roster is fetched from Riot Data Dragon at runtime.
const FALLBACK_CHAMPIONS = [
  { id: "Aatrox", name: "아트록스", key: "266" },
  { id: "Ambessa", name: "암베사", key: "799" },
  { id: "Jax", name: "잭스", key: "24" },
  { id: "Yone", name: "요네", key: "777" }
];
const KO_NAME_OVERRIDES = {
  DrMundo: "문도 박사", Chogath: "초가스", KogMaw: "코그모", KSante: "크산테",
  JarvanIV: "자르반 4세", LeeSin: "리 신", MasterYi: "마스터 이", MissFortune: "미스 포츈",
  Nunu: "누누와 윌럼프", TahmKench: "탐 켄치", TwistedFate: "트위스티드 페이트",
  XinZhao: "신 짜오", Belveth: "벨베스", Velkoz: "벨코즈", Kaisa: "카이사",
  Khazix: "카직스", Leblanc: "르블랑", AurelionSol: "아우렐리온 솔",
  Wukong: "오공", RenataGlasc: "레나타 글라스크"
};
function normalizeChampion(champion, version) {
  return {
    id: champion.id, key: champion.key,
    name: KO_NAME_OVERRIDES[champion.id] || champion.name,
    title: champion.title,
    image: champion.image?.full ? `https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${champion.image.full}` : null,
    tags: champion.tags || [], resource: champion.partype || "", source: "Riot Data Dragon"
  };
}
export async function fetchChampionCatalog() {
  try {
    const versionsResponse = await fetch("https://ddragon.leagueoflegends.com/api/versions.json");
    if (!versionsResponse.ok) throw new Error("Could not load Data Dragon versions");
    const versions = await versionsResponse.json();
    const version = versions[0];
    const response = await fetch(`https://ddragon.leagueoflegends.com/cdn/${version}/data/ko_KR/champion.json`);
    if (!response.ok) throw new Error("Could not load champion catalog");
    const payload = await response.json();
    return { version, champions: Object.values(payload.data).map(c => normalizeChampion(c, version)).sort((a,b) => a.name.localeCompare(b.name, "ko")), live: true };
  } catch (error) {
    return { version: null, champions: FALLBACK_CHAMPIONS, live: false, error: error.message };
  }
}
