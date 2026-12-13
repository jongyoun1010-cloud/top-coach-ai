import React, { useEffect, useMemo, useState } from "react";
import { fetchChampionCatalog } from "./data/champions";
import { OWNED_CHAMPIONS, MATCHUP_GUIDE_COUNT, getMatchupGuide } from "./data/matchups";
import { getPickRecommendations } from "./data/pickRecommendations";
import { TOP_LANE_ROSTER_SNAPSHOT } from "./data/topLaneRoster";
import { createRoot } from "react-dom/client";
import {
  Search, Swords, Shield, BookOpen, TrendingUp, History, Settings,
  ChevronDown, Sparkles, ExternalLink, Target, Clock3, AlertTriangle,
  CheckCircle2, CircleDot, RefreshCw, UserRound
} from "lucide-react";
import "./style.css";

function App() {
  const [enemy, setEnemy] = useState("갱플랭크");
  const [myChampion, setMyChampion] = useState("요네");
  const [catalog, setCatalog] = useState([]);
  const [catalogVersion, setCatalogVersion] = useState(null);
  const [catalogLive, setCatalogLive] = useState(false);
  useEffect(() => {
    let active = true;
    fetchChampionCatalog().then(data => {
      if (!active) return;
      setCatalog(data.champions || []);
      setCatalogVersion(data.version);
      setCatalogLive(Boolean(data.live));
    });
    return () => { active = false; };
  }, []);
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("matchup");
  const [summoner, setSummoner] = useState("");
  const [region, setRegion] = useState("KR");
  const [riotKey, setRiotKey] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const result = getMatchupGuide(myChampion, enemy);
  const phases = result?.phases || [
    { level: "초반", action: "검증된 이 챔피언 상성 가이드는 아직 없습니다. 우선 상대의 핵심 스킬 사거리와 재사용 대기시간을 확인하세요." },
    { level: "중반", action: "웨이브 상태와 정글 위치를 확인하고, 상대의 핵심 스킬이 빠진 뒤 교전을 판단하세요." },
    { level: "후반", action: "사이드 운영과 한타 진입 역할을 조합에 맞춰 결정하세요." }
  ];
  const topLaneChampions = useMemo(
    () => catalog.filter(champion => TOP_LANE_ROSTER_SNAPSHOT.championIds.includes(champion.id)),
    [catalog]
  );
  const filtered = useMemo(
    () => topLaneChampions.filter(champion => champion.name.includes(query.trim()) || champion.id.toLowerCase().includes(query.trim().toLowerCase())),
    [topLaneChampions, query]
  );
  const selectedEnemyId = topLaneChampions.find(champion => champion.name === enemy)?.id;
  const pickRecommendations = getPickRecommendations(selectedEnemyId);

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">TC</div><div><b>TOP COACH</b><small>PERSONAL LEAGUE TOOL</small></div></div>
      <div className="profile-card"><div className="avatar"><UserRound size={20}/></div><div><b>개인 분석 공간</b><small>KR · TOP LANE</small></div><span className="online-dot"/></div>
      <div className="nav-label">ANALYSIS</div>
      <button className={tab==="matchup"?"nav active":"nav"} onClick={()=>setTab("matchup")}><Swords size={17}/> 챔피언 상성 분석</button>
      <button className={tab==="history"?"nav active":"nav"} onClick={()=>setTab("history")}><History size={17}/> 내 전적 분석</button>
      <button className={tab==="stats"?"nav active":"nav"} onClick={()=>setTab("stats")}><TrendingUp size={17}/> 통계 및 빌드</button>
      <div className="sidebar-bottom">
        <button className="nav" onClick={()=>setShowSettings(!showSettings)}><Settings size={17}/> 설정</button>
        <div className="version">VERSION 0.3.0 · MATCHUP DATA LAYER</div>
      </div>
    </aside>

    <main className="main">
      <header className="topbar"><div><span className="crumb">LEAGUE OF LEGENDS</span><span className="slash">/</span><b>{tab==="matchup"?"상성 분석":tab==="history"?"전적 분석":"통계 및 빌드"}</b></div><div className="patch"><span className="green-dot"/> {catalogLive ? `챔피언 목록 ${catalogVersion} · ${TOP_LANE_ROSTER_SNAPSHOT.patch} 탑 메타` : "오프라인 챔피언 목록"}</div></header>

      {showSettings && <section className="settings panel">
        <div className="section-head"><div><h3>연동 설정</h3><p>개인 전적 조회를 위한 Riot 계정 설정</p></div><button className="icon-btn" onClick={()=>setShowSettings(false)}>닫기</button></div>
        <div className="form-grid">
          <label>소환사명 + 태그<input value={summoner} onChange={e=>setSummoner(e.target.value)} placeholder="예: 소환사명#KR1"/></label>
          <label>지역<select value={region} onChange={e=>setRegion(e.target.value)}><option>KR</option><option>NA1</option><option>EUW1</option><option>JP1</option></select></label>
          <label className="wide">Riot API Key<input type="password" value={riotKey} onChange={e=>setRiotKey(e.target.value)} placeholder="개발자 포털에서 발급받은 키"/></label>
        </div>
        <p className="muted"><AlertTriangle size={14}/> 현재 입력값은 아직 저장되거나 API 요청에 사용되지 않습니다. 정식 연동 단계에서 안전한 로컬 저장 방식을 구현해야 합니다.</p>
      </section>}

      {tab==="matchup" && <>
        <section className="hero">
          <div><div className="eyebrow"><Sparkles size={14}/> AI MATCHUP ASSISTANT</div><h1>탑 라인, 더 정확하게.</h1><p>요네·암베사·잭스 기준으로 한국 탑 메타 63종과의 매치업 운영을 확인하세요.</p></div>
          <div className="hero-icon"><Target size={34}/></div>
        </section>

        <section className="selector panel">
          <div className="selector-col"><label>상대 탑 챔피언</label><div className="search-wrap"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="탑 챔피언 검색..."/><ChevronDown size={16}/></div>
            {query && <div className="suggestions">{filtered.slice(0,10).map(c=><button key={c.id} onClick={()=>{setEnemy(c.name);setQuery("");}}>{c.name}</button>)}</div>}
            <div className="selected-enemy"><div className="champ-portrait enemy"><span>{enemy.slice(0,1)}</span></div><div><b>{enemy}</b><small>탑 메타 후보 · {TOP_LANE_ROSTER_SNAPSHOT.rankBand}</small></div><button className="change" onClick={()=>setQuery("")}>변경</button></div>
          </div>
          <div className="selector-divider"><Swords size={19}/></div>
          <div className="selector-col"><label>내 챔피언 선택</label><div className="owned-list">{OWNED_CHAMPIONS.map((c,i)=><button type="button" className={"owned "+(c===myChampion?"recommended":"")} key={c} onClick={()=>setMyChampion(c)}><div className={"mini-portrait p"+i}>{c.slice(0,1)}</div><span>{c}</span>{c===myChampion&&<CheckCircle2 size={16}/>}</button>)}</div></div>
        </section>
        {pickRecommendations && <section className="pick-advisor panel">
          <div className="section-head">
            <div><div className="eyebrow"><Sparkles size={13}/> PICK ADVISOR</div><h3>상대에 맞는 추천 픽</h3><p>{enemy} 상대 · 보유 챔피언 3종 중 추천</p></div>
            <span className="confidence-pill">추천 신뢰도: {pickRecommendations.confidence}</span>
          </div>
          <div className="pick-advisor-feature">
            <div><span className="pick-first-label">가장 먼저 고려할 픽</span><h2>{pickRecommendations.bestPick}</h2><p>{pickRecommendations.reason}</p></div>
            <button className="primary" onClick={() => setMyChampion(pickRecommendations.bestPick)}>{myChampion === pickRecommendations.bestPick ? "선택 중" : "이 챔피언 선택"}</button>
          </div>
          <div className="pick-ranking">{pickRecommendations.ranking.map((item, index) => <button key={item.champion} className={"pick-ranking-item "+(myChampion === item.champion ? "active" : "")} onClick={() => setMyChampion(item.champion)}>
            <span className="pick-rank-number">{index + 1}</span><span className="pick-rank-copy"><b>{item.champion}</b><small>{item.label} · {item.rationale}</small></span>{myChampion === item.champion && <CheckCircle2 size={17}/>}
          </button>)}</div>
          <p className="pick-caution"><AlertTriangle size={14}/> {pickRecommendations.caution}</p>
          <p className="pick-disclaimer">{pickRecommendations.disclaimer}</p>
        </section>}
        <p className="muted">매치업 가이드 {MATCHUP_GUIDE_COUNT}개 · 탑 검색 후보 {topLaneChampions.length}종 · {TOP_LANE_ROSTER_SNAPSHOT.source} · {TOP_LANE_ROSTER_SNAPSHOT.patch} · {TOP_LANE_ROSTER_SNAPSHOT.region} {TOP_LANE_ROSTER_SNAPSHOT.rankBand} · {TOP_LANE_ROSTER_SNAPSHOT.asOf} 기준 · 픽률 {TOP_LANE_ROSTER_SNAPSHOT.minimumPickRate}% 이상</p>

        <section className="recommend panel">
          <div className="recommend-top"><div><div className="eyebrow">SELECTED MATCHUP</div><h2>{myChampion} vs {enemy}</h2><p>{result ? result.status : "가이드 미등록"}</p></div><div className="recommend-icon"><Swords size={27}/></div></div>
          <p className="summary">{result?.summary || `${myChampion} 대 ${enemy} 가이드를 찾을 수 없습니다. 데이터가 없는 상성을 임의로 유리·불리 판정하지 않습니다.`}</p>
        </section>

        <div className="content-grid">
          <section className="panel"><div className="section-head"><div><h3><BookOpen size={18}/> 라인전 운영 가이드</h3><p>{myChampion} 기준 레벨 구간별 핵심 행동</p></div></div>
            <div className="timeline">{phases.map((item,i)=><div className="timeline-item" key={item.level}><div className="timeline-dot">{i+1}</div><div><b>{item.level}</b><p>{item.action}</p></div></div>)}</div>
          </section>
          <section className="panel"><div className="section-head"><div><h3><Shield size={18}/> 핵심 주의사항</h3><p>교전에서 놓치면 안 되는 점</p></div></div><div className="warning-box"><AlertTriangle size={18}/><p>{result?.danger || "검증된 대응 가이드가 없습니다. 상대의 주요 스킬과 소환사 주문을 먼저 확인하세요."}</p></div><div className="build-box"><b>라인 운영 · 통계 데이터 상태</b><p>{result?.macro || "현재 매치업 가이드 미등록 상태입니다."} {result?.notes || ""}</p></div></section>
        </div>
      </>}

      {tab==="history" && <section className="panel empty-state"><History size={38}/><h2>내 전적 분석</h2><p>Riot ID와 API 연동을 완료하면 최근 경기, 탑 라인 성적, 챔피언별 승률과 반복되는 실수를 분석할 수 있습니다.</p><button className="primary" onClick={()=>setShowSettings(true)}>계정 연동 설정</button></section>}
      {tab==="stats" && <section className="panel empty-state"><TrendingUp size={38}/><h2>통계 및 빌드</h2><p>챔피언 목록은 Data Dragon에서 불러오며, 탑 픽 분류는 LOL.PS의 한국 Emerald+ 26.24 스냅샷(2026-12-13, 픽률 0.5% 이상)을 사용합니다. 이는 Master+ 최근 2개월 통계가 아닙니다. 요네·암베사·잭스 3종과 탑 후보 63종의 정성적 운영 가이드 189개를 제공합니다. 승률·룬·아이템 통계는 별도 데이터 연동 전까지 표시하지 않습니다.</p><span className="status-pill">외부 통계 공급원 연결 필요</span></section>}

      <footer><span>TOP COACH AI</span><span>비공식 팬 제작 도구 · Riot Games와 제휴하지 않음</span></footer>
    </main>
  </div>;
}

createRoot(document.getElementById("root")).render(<App />);
