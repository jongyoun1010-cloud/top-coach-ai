// Champion catalog for Top Coach AI.
// The champion roster is fetched from Riot Data Dragon at runtime.
import { TOP_LANE_ROSTER_SNAPSHOT } from "./topLaneRoster";

const FALLBACK_NAMES = {
  Gangplank: "갱플랭크", Malphite: "말파이트", Jax: "잭스", Irelia: "이렐리아", Olaf: "올라프",
  Fiora: "피오라", Kennen: "케넨", Renekton: "레넥톤", Warwick: "워윅", Camille: "카밀",
  Poppy: "뽀삐", Sion: "사이온", Darius: "다리우스", Gnar: "나르", Illaoi: "일라오이",
  Shen: "쉔", Pantheon: "판테온", Garen: "가렌", Singed: "신지드", Jayce: "제이스",
  Zaahen: "자헨", Mordekaiser: "모데카이저", Teemo: "티모", Akali: "아칼리",
  DrMundo: "문도 박사", Aatrox: "아트록스", Volibear: "볼리베어", Galio: "갈리오",
  Sett: "세트", Gragas: "그라가스", Kled: "클레드", Ryze: "라이즈", Gwen: "그웬",
  Urgot: "우르곳", Yone: "요네", Nasus: "나서스", Vladimir: "블라디미르", Ornn: "오른",
  Rumble: "럼블", Yorick: "요릭", KSante: "크산테", Quinn: "퀸", Anivia: "애니비아",
  Kayle: "케일", Heimerdinger: "하이머딩거", Riven: "리븐", Ambessa: "암베사", Zed: "제드",
  Chogath: "초가스", Tryndamere: "트린다미어", Vayne: "베인", Yasuo: "야스오", Zac: "자크",
  Udyr: "우디르", TahmKench: "탐 켄치", Maokai: "마오카이", MonkeyKing: "오공", Sylas: "사일러스",
  Varus: "바루스", Trundle: "트런들", MasterYi: "마스터 이", Neeko: "니코", Corki: "코르키"
};
const FALLBACK_CHAMPIONS = TOP_LANE_ROSTER_SNAPSHOT.championIds.map(id => ({
  id, name: FALLBACK_NAMES[id] || id, key: "", title: "", image: null,
  tags: [], resource: "", source: "Offline roster snapshot"
}));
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
