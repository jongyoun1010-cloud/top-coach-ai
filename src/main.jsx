import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Search, Swords, Shield, BookOpen, TrendingUp, History, Settings,
  ChevronDown, Sparkles, ExternalLink, Target, Clock3, AlertTriangle,
  CheckCircle2, CircleDot, RefreshCw, UserRound
} from "lucide-react";
import "./style.css";

const ownedChampions = ["요네", "암베사", "잭스"];
const champions = [
  "아트록스","가렌","갱플랭크","그라가스","그웬","나르","나서스","녹턴",
  "다리우스","럼블","레넥톤","렝가","리븐","마오카이","말파이트","모데카이저",
  "문도 박사","베인","볼리베어","블라디미르","뽀삐","사이온","세트","쉔",
  "스몰더","아칼리","아트록스","오른","올라프","요릭","우디르","이렐리아",
  "일라오이","잭스","케넨","케일","퀸","크산테","티모","피오라","카밀"
];

const matchups = {
  "아트록스": {
    pick: "암베사",
    confidence: "가설 기반 추천 · 실시간 통계 연결 전",
    summary: "암베사의 기동성으로 아트록스 Q의 유효 타격 구간을 피하고, 주요 스킬이 빠진 뒤 짧게 교환하는 구도가 핵심입니다.",
    plan: [
      ["1~2레벨", "아트록스 Q 사거리 안에서 무리하게 CS를 먹지 말고, Q 끝부분과 중앙 타격을 구분해 회피합니다."],
      ["3레벨 이후", "암베사의 대시를 Q 회피에 우선 사용합니다. 아트록스 Q가 빗나가거나 E가 빠진 뒤 짧게 반격합니다."],
      ["6레벨 이후", "아트록스 궁극기 활성화 중에는 무리한 장기전을 피하고, 스킬 공백에 교전을 엽니다."]
    ],
    danger: "아트록스 Q를 연속으로 맞거나 W 사슬 범위에서 빠져나오지 못하면 교환이 급격히 불리해집니다.",
    buildNote: "룬·아이템은 패치와 표본을 확인한 뒤 확정해야 합니다. 현재 이 프로젝트에는 검증된 최근 2개월 마스터+ 빌드 데이터가 연결되어 있지 않습니다."
  }
};

function App() {
  const [enemy, setEnemy] = useState("아트록스");
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("matchup");
  const [summoner, setSummoner] = useState("");
  const [region, setRegion] = useState("KR");
  const [riotKey, setRiotKey] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const result = matchups[enemy] || {
    pick: "분석 데이터 준비 중",
    confidence: "매치업 가이드 미등록",
    summary: `${enemy} 상대 가이드는 아직 등록되지 않았습니다. 실시간 통계 및 AI 분석 연결 후 이 영역에서 추천 픽과 대응 전략을 제공합니다.`,
    plan: [
      ["데이터 확인", "최신 패치의 상위 티어 통계와 표본 수를 먼저 확인합니다."],
      ["상성 분석", "라인전 사거리, 교전 길이, 주요 스킬 쿨다운을 비교합니다."],
      ["운영 설계", "웨이브 상태와 정글 위치에 따라 교전 여부를 결정합니다."]
    ],
    danger: "검증된 매치업 데이터가 없으므로 특정 상성을 단정하지 않습니다.",
    buildNote: "검증된 룬·아이템 통계가 아직 연결되지 않았습니다."
  };
  const filtered = useMemo(() => champions.filter(c => c.includes(query.trim())), [query]);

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
        <div className="version">VERSION 0.1.0 · LOCAL PROTOTYPE</div>
      </div>
    </aside>

    <main className="main">
      <header className="topbar"><div><span className="crumb">LEAGUE OF LEGENDS</span><span className="slash">/</span><b>{tab==="matchup"?"상성 분석":tab==="history"?"전적 분석":"통계 및 빌드"}</b></div><div className="patch"><span className="green-dot"/> 데이터 연동 준비 중</div></header>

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
          <div><div className="eyebrow"><Sparkles size={14}/> AI MATCHUP ASSISTANT</div><h1>탑 라인, 더 정확하게.</h1><p>상대 챔피언을 선택하면 내 챔피언 폭에 맞춰 대응 전략을 정리합니다.</p></div>
          <div className="hero-icon"><Target size={34}/></div>
        </section>

        <section className="selector panel">
          <div className="selector-col"><label>상대 탑 챔피언</label><div className="search-wrap"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="챔피언 검색..."/><ChevronDown size={16}/></div>
            {query && <div className="suggestions">{filtered.slice(0,7).map(c=><button key={c} onClick={()=>{setEnemy(c);setQuery("");}}>{c}</button>)}</div>}
            <div className="selected-enemy"><div className="champ-portrait enemy"><span>{enemy.slice(0,1)}</span></div><div><b>{enemy}</b><small>상대 챔피언</small></div><button className="change" onClick={()=>setQuery("")}>변경</button></div>
          </div>
          <div className="selector-divider"><Swords size={19}/></div>
          <div className="selector-col"><label>내 챔피언 폭</label><div className="owned-list">{ownedChampions.map((c,i)=><div className={"owned "+(c===result.pick?"recommended":"")} key={c}><div className={"mini-portrait p"+i}>{c.slice(0,1)}</div><span>{c}</span>{c===result.pick&&<CheckCircle2 size={16}/>}</div>)}</div></div>
        </section>

        <section className="recommend panel">
          <div className="recommend-top"><div><div className="eyebrow">RECOMMENDED PICK</div><h2>{result.pick}</h2><p>{result.confidence}</p></div><div className="recommend-icon"><Swords size={27}/></div></div>
          <p className="summary">{result.summary}</p>
        </section>

        <div className="content-grid">
          <section className="panel"><div className="section-head"><div><h3><BookOpen size={18}/> 라인전 운영 가이드</h3><p>레벨 구간별 핵심 행동</p></div></div>
            <div className="timeline">{result.plan.map((item,i)=><div className="timeline-item" key={item[0]}><div className="timeline-dot">{i+1}</div><div><b>{item[0]}</b><p>{item[1]}</p></div></div>)}</div>
          </section>
          <section className="panel"><div className="section-head"><div><h3><Shield size={18}/> 핵심 주의사항</h3><p>교전에서 놓치면 안 되는 점</p></div></div><div className="warning-box"><AlertTriangle size={18}/><p>{result.danger}</p></div><div className="build-box"><b>룬 · 아이템 데이터 상태</b><p>{result.buildNote}</p></div></section>
        </div>
      </>}

      {tab==="history" && <section className="panel empty-state"><History size={38}/><h2>내 전적 분석</h2><p>Riot ID와 API 연동을 완료하면 최근 경기, 탑 라인 성적, 챔피언별 승률과 반복되는 실수를 분석할 수 있습니다.</p><button className="primary" onClick={()=>setShowSettings(true)}>계정 연동 설정</button></section>}
      {tab==="stats" && <section className="panel empty-state"><TrendingUp size={38}/><h2>통계 및 빌드</h2><p>패치, 티어, 지역, 포지션별 표본을 구분해 룬과 아이템 빌드를 표시할 예정입니다. 데이터 출처와 표본 수를 함께 공개합니다.</p><span className="status-pill">외부 통계 공급원 연결 필요</span></section>}

      <footer><span>TOP COACH AI</span><span>비공식 팬 제작 도구 · Riot Games와 제휴하지 않음</span></footer>
    </main>
  </div>;
}

createRoot(document.getElementById("root")).render(<App />);
