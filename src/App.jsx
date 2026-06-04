import { useState } from "react";

/* ═══════════════════════════════════════════════════════════════
   SVG TAKTIKBOARD – HILFSKOMPONENTEN
═══════════════════════════════════════════════════════════════ */
const BW = 320, BH = 180;

const FieldDefs = ({ id }) => (
  <defs>
    <marker id={`mw${id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M0,1 L9,5 L0,9 Z" fill="rgba(255,255,255,0.85)" />
    </marker>
    <marker id={`my${id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M0,1 L9,5 L0,9 Z" fill="#fbbf24" />
    </marker>
    <marker id={`mr${id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M0,1 L9,5 L0,9 Z" fill="#f87171" />
    </marker>
  </defs>
);

const FieldBg = () => (
  <>
    {Array.from({ length: 8 }, (_, i) => (
      <rect key={i} x={i * 40} y={0} width={40} height={BH} fill={i % 2 === 0 ? "#256a18" : "#297220"} />
    ))}
    <rect x={9} y={9} width={BW - 18} height={BH - 18} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={1.5} />
  </>
);

const Dot = ({ x, y, c = "#3b82f6", t = "" }) => (
  <g>
    <circle cx={x} cy={y} r={10} fill={c} stroke="white" strokeWidth={1.5} />
    {t && <text x={x} y={y + 4} textAnchor="middle" fontSize={9} fontWeight="bold" fill="white">{t}</text>}
  </g>
);
const Bll = ({ x, y }) => (
  <g>
    <circle cx={x} cy={y} r={6} fill="white" stroke="#444" strokeWidth={1} />
    <circle cx={x - 1.5} cy={y - 1.5} r={2} fill="#d1d5db" />
  </g>
);
const Kgl = ({ x, y, c = "#f59e0b" }) => (
  <polygon points={`${x},${y - 8} ${x - 5.5},${y + 5} ${x + 5.5},${y + 5}`} fill={c} stroke="rgba(255,255,255,0.4)" strokeWidth={0.5} />
);
const GorV = ({ x, y, s = 26 }) => (
  <rect x={x - 3} y={y - s / 2} width={6} height={s} fill="rgba(255,255,255,0.12)" stroke="white" strokeWidth={2.5} rx={1.5} />
);
const GorH = ({ x, y, s = 26 }) => (
  <rect x={x - s / 2} y={y - 3} width={s} height={6} fill="rgba(255,255,255,0.12)" stroke="white" strokeWidth={2.5} rx={1.5} />
);
const PL = ({ x1, y1, x2, y2, id }) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fbbf24" strokeWidth={2} markerEnd={`url(#my${id})`} />
);
const ML = ({ x1, y1, x2, y2, id }) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.65)" strokeWidth={1.5} strokeDasharray="5,3" markerEnd={`url(#mw${id})`} />
);
const SL = ({ x1, y1, x2, y2, id }) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f87171" strokeWidth={2} markerEnd={`url(#mr${id})`} />
);
const CL = ({ d, id, col = "y" }) => (
  <path d={d} fill="none" stroke={col === "y" ? "#fbbf24" : col === "r" ? "#f87171" : "rgba(255,255,255,0.65)"} strokeWidth={2} markerEnd={`url(#m${col}${id})`} />
);
const Tx = ({ x, y, text, size = 8, col = "rgba(255,255,255,0.5)", anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fill={col}>{text}</text>
);

const TacticBrd = ({ id, label, children }) => (
  <div style={{ marginTop: "0.75rem", background: "#060e1d", borderRadius: 10, overflow: "hidden", border: "1px solid #1e3355" }}>
    {label && (
      <div style={{ fontSize: "0.66rem", color: "#475569", textAlign: "center", padding: "5px 8px 3px", textTransform: "uppercase", letterSpacing: "1px", background: "#0a1628", borderBottom: "1px solid #1e3355" }}>
        📋 {label}
      </div>
    )}
    <svg viewBox={`0 0 ${BW} ${BH}`} xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", display: "block", maxWidth: 500, margin: "0 auto" }}>
      <FieldDefs id={id} />
      <FieldBg />
      {children}
    </svg>
    <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", padding: "5px 8px", background: "#0a1628", borderTop: "1px solid #1e3355" }}>
      {[["#3b82f6", "Team Blau"], ["#ef4444", "Team Rot"], ["#22c55e", "Spieler"]].map(([c, l]) => (
        <span key={l} style={{ fontSize: "0.62rem", color: "#64748b", display: "flex", alignItems: "center", gap: 3 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: c, display: "inline-block" }} />{l}
        </span>
      ))}
      <span style={{ fontSize: "0.62rem", color: "#64748b" }}>─── Pass</span>
      <span style={{ fontSize: "0.62rem", color: "#64748b" }}>- - - Laufweg</span>
      <span style={{ fontSize: "0.62rem", color: "#f87171" }}>→ Schuss</span>
    </div>
  </div>
);

/* ═══════════════════════════════════════════════════════════════
   10 TAKTIKBOARDS
═══════════════════════════════════════════════════════════════ */

const BoardFunino = () => (
  <TacticBrd id="fn" label="FUNiño 3v3 – 4 Mini-Tore in den Ecken">
    <line x1={160} y1={9} x2={160} y2={171} stroke="rgba(255,255,255,0.3)" strokeWidth={1} strokeDasharray="5,4" />
    <GorH x={65} y={9} s={28} /><GorH x={255} y={9} s={28} />
    <GorH x={65} y={171} s={28} /><GorH x={255} y={171} s={28} />
    <Tx x={65} y={25} text="TOR Blau" /><Tx x={255} y={25} text="TOR Blau" />
    <Tx x={65} y={163} text="TOR Rot" /><Tx x={255} y={163} text="TOR Rot" />
    <Dot x={92} y={52} c="#3b82f6" t="B1" /><Dot x={92} y={128} c="#3b82f6" t="B2" /><Dot x={133} y={90} c="#3b82f6" t="B3" />
    <Dot x={228} y={52} c="#ef4444" t="R1" /><Dot x={228} y={128} c="#ef4444" t="R2" /><Dot x={187} y={90} c="#ef4444" t="R3" />
    <Bll x={160} y={90} />
    <ML x1={133} y1={90} x2={150} y2={90} id="fn" />
    <ML x1={92} y1={52} x2={73} y2={23} id="fn" />
    <ML x1={228} y1={52} x2={247} y2={23} id="fn" />
    <Tx x={160} y={105} text="Blau greift Blau-Tore an · Rot greift Rot-Tore an" size={7} />
  </TacticBrd>
);

const BoardDreieck = () => (
  <TacticBrd id="dp" label="Dreiecks-Passen – Rotation A → B → C → A">
    <polygon points="80,55 240,55 160,148" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={1} />
    <Dot x={80} y={55} c="#3b82f6" t="A" /><Dot x={240} y={55} c="#3b82f6" t="B" /><Dot x={160} y={148} c="#3b82f6" t="C" />
    <Bll x={63} y={55} />
    <CL d="M91,55 Q160,28 229,55" id="dp" />
    <CL d="M233,63 Q213,112 168,143" id="dp" />
    <CL d="M152,143 Q107,112 87,63" id="dp" />
    <Tx x={160} y={100} text="↻" size={22} col="rgba(255,255,255,0.08)" />
    <Tx x={160} y={112} text="Drehrichtung" />
    <Tx x={155} y={75} text="5m" size={7} /><Tx x={205} y={110} text="5m" size={7} /><Tx x={112} y={110} text="5m" size={7} />
  </TacticBrd>
);

const BoardKoenig = () => (
  <TacticBrd id="kk" label="König des Kreises – Wer den Kreis verlässt, verliert einen Punkt">
    <circle cx={160} cy={90} r={55} fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.5)" strokeWidth={2} strokeDasharray="6,3" />
    <Tx x={160} y={18} text="Kreis verlassen = Punkt verloren!" size={7.5} />
    <Dot x={128} y={90} c="#3b82f6" t="B1" /><Dot x={192} y={90} c="#ef4444" t="R1" />
    <Bll x={160} y={90} />
    <ML x1={138} y1={88} x2={152} y2={88} id="kk" />
    <ML x1={182} y1={92} x2={168} y2={92} id="kk" />
    <SL x1={128} y1={80} x2={108} y2={46} id="kk" />
    <SL x1={192} y1={80} x2={212} y2={46} id="kk" />
    <Tx x={104} y={39} text="→ Punkt!" /><Tx x={216} y={39} text="→ Punkt!" />
    <Tx x={128} y={148} text="Ball herausdribbeln = gewinnen!" size={7.5} />
  </TacticBrd>
);

const BoardPassblitz = () => (
  <TacticBrd id="pb" label="Passstaffel 'Blitz-Pass' – A passt zu B, B zu C, C schießt">
    <GorV x={312} y={90} s={30} />
    <Dot x={45} y={90} c="#3b82f6" t="A" /><Dot x={148} y={90} c="#3b82f6" t="B" /><Dot x={242} y={90} c="#3b82f6" t="C" />
    <Bll x={30} y={90} />
    <PL x1={56} y1={90} x2={136} y2={90} id="pb" />
    <PL x1={159} y1={90} x2={230} y2={90} id="pb" />
    <SL x1={253} y1={87} x2={305} y2={82} id="pb" />
    <ML x1={45} y1={100} x2={118} y2={116} id="pb" />
    <ML x1={148} y1={100} x2={215} y2={116} id="pb" />
    <Tx x={100} y={78} text="Pass" /><Tx x={198} y={78} text="Pass" />
    <Tx x={265} y={76} text="Schuss!" col="rgba(248,113,113,0.8)" />
    <Tx x={312} y={110} text="TOR" size={7} />
    <Tx x={80} y={130} text="– – → Nachläufer" size={7} />
  </TacticBrd>
);

const BoardSprint = () => (
  <TacticBrd id="sp" label="Sprint-Staffel – Sprinten, Hütchen umrunden, Ball zurückpassen">
    <Dot x={25} y={58} c="#3b82f6" t="A1" /><Dot x={25} y={122} c="#ef4444" t="B1" />
    <Dot x={25} y={40} c="#1d4ed8" t="A2" /><Dot x={25} y={140} c="#991b1b" t="B2" />
    <Kgl x={110} y={90} /><Kgl x={195} y={90} /><Kgl x={285} y={90} />
    <Tx x={110} y={108} text="1" /><Tx x={195} y={108} text="2" /><Tx x={285} y={108} text="3" />
    <ML x1={36} y1={55} x2={100} y2={65} id="sp" />
    <ML x1={115} y1={67} x2={185} y2={67} id="sp" />
    <ML x1={200} y1={67} x2={277} y2={67} id="sp" />
    <PL x1={278} y1={76} x2={37} y2={70} id="sp" />
    <Bll x={37} y={58} />
    <Tx x={157} y={54} text="← zurückpassen!" col="rgba(251,191,36,0.75)" />
    <Tx x={157} y={168} text="Zwei Teams treten gleichzeitig an" size={7} />
  </TacticBrd>
);

const BoardHuetchen = () => (
  <TacticBrd id="hs" label="Hütchen-Sprint-Spiel – Trainer ruft Farbe → Kind sprintet!">
    <Dot x={160} y={90} c="#22c55e" t="K" /><Bll x={147} y={90} />
    <Kgl x={78} y={42} c="#ef4444" /><Tx x={78} y={35} text="ROT" col="#f87171" />
    <Kgl x={242} y={42} c="#3b82f6" /><Tx x={242} y={35} text="BLAU" col="#93c5fd" />
    <Kgl x={63} y={148} c="#f59e0b" /><Tx x={63} y={164} text="ORANGE" col="#fde68a" />
    <Kgl x={257} y={148} c="#22c55e" /><Tx x={257} y={164} text="GRÜN" col="#86efac" />
    <Kgl x={160} y={24} c="#ec4899" /><Tx x={160} y={17} text="PINK" col="#f9a8d4" />
    <ML x1={160} y1={80} x2={82} y2={51} id="hs" />
    <ML x1={168} y1={82} x2={238} y2={51} id="hs" />
    <ML x1={152} y1={98} x2={67} y2={140} id="hs" />
    <ML x1={168} y1={98} x2={252} y2={140} id="hs" />
    <ML x1={160} y1={80} x2={160} y2={32} id="hs" />
    <rect x={268} y={79} width={34} height={22} rx={4} fill="rgba(124,58,237,0.35)" stroke="#7c3aed" strokeWidth={1} />
    <Tx x={285} y={88} text="TR" size={8} col="#c4b5fd" /><Tx x={285} y={97} text="ruft!" size={7} col="white" />
  </TacticBrd>
);

const BoardEinsEins = () => (
  <TacticBrd id="ee" label="1v1 Türme – Schmales Feld (5×10m), 2 Mini-Tore">
    <rect x={108} y={9} width={104} height={162} fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.28)" strokeWidth={1} strokeDasharray="4,3" />
    <GorH x={160} y={9} s={30} /><GorH x={160} y={171} s={30} />
    <Tx x={248} y={92} text="← 5m →" size={7.5} /><Tx x={232} y={55} text="↕10m" size={7.5} />
    <Dot x={155} y={64} c="#3b82f6" t="B" /><Dot x={165} y={122} c="#ef4444" t="R" />
    <Bll x={160} y={90} />
    <ML x1={155} y1={74} x2={155} y2={84} id="ee" />
    <ML x1={165} y1={112} x2={165} y2={98} id="ee" />
    <SL x1={156} y1={57} x2={156} y2={17} id="ee" />
    <SL x1={164} y1={129} x2={164} y2={165} id="ee" />
    <Tx x={160} y={168} text="Wer 3 Tore schießt, bleibt – Verlierer geht weiter" size={6.5} col="rgba(255,255,255,0.4)" />
  </TacticBrd>
);

const BoardParcours = () => (
  <TacticBrd id="pc" label="Koordinations-Parcours – Leiter → Slalom → Abschluss">
    <Tx x={160} y={18} text="→ Laufrichtung" />
    {[0, 1, 2, 3, 4].map(i => (
      <rect key={i} x={16 + i * 14} y={65} width={14} height={40} fill="none" stroke="rgba(255,165,60,0.55)" strokeWidth={1.5} />
    ))}
    <Tx x={43} y={120} text="Laufleiter" col="rgba(255,165,60,0.65)" />
    <Kgl x={110} y={65} /><Kgl x={138} y={115} /><Kgl x={166} y={65} /><Kgl x={194} y={115} />
    <path d="M88,88 Q110,65 127,88 Q138,115 153,88 Q166,65 181,88 Q194,115 210,88" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth={1.5} strokeDasharray="4,2" markerEnd="url(#mwpc)" />
    <Tx x={152} y={138} text="Slalom" />
    <ML x1={215} y1={88} x2={290} y2={88} id="pc" />
    <GorV x={308} y={90} s={28} />
    <SL x1={252} y1={86} x2={302} y2={85} id="pc" />
    <Dot x={14} y={88} c="#22c55e" t="K" />
    {[[43, 155, "1", "Leiter"], [152, 155, "2", "Slalom"], [265, 155, "3", "Abschluss"]].map(([x, y, n, lbl]) => (
      <g key={n}>
        <circle cx={x} cy={y} r={8} fill="#1e3a8a" stroke="white" strokeWidth={1} />
        <text x={x} y={y + 4} textAnchor="middle" fontSize={8} fill="white" fontWeight="bold">{n}</text>
        <Tx x={x} y={y + 18} text={lbl} size={7} />
      </g>
    ))}
  </TacticBrd>
);

const BoardFuenfFuenf = () => (
  <TacticBrd id="ff" label="5v5 Probespiel – 4+1 Format (4 Feldspieler + 1 Torwart)">
    <line x1={160} y1={9} x2={160} y2={171} stroke="rgba(255,255,255,0.28)" strokeWidth={1} strokeDasharray="4,3" />
    <circle cx={160} cy={90} r={28} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth={1} strokeDasharray="4,3" />
    <GorV x={9} y={90} s={30} /><GorV x={311} y={90} s={30} />
    <Dot x={42} y={90} c="#3b82f6" t="B1" />
    <Dot x={88} y={50} c="#3b82f6" t="B2" /><Dot x={88} y={130} c="#3b82f6" t="B3" />
    <Dot x={132} y={68} c="#3b82f6" t="B4" /><Dot x={132} y={112} c="#3b82f6" t="B5" />
    <Dot x={278} y={90} c="#ef4444" t="R1" />
    <Dot x={232} y={50} c="#ef4444" t="R2" /><Dot x={232} y={130} c="#ef4444" t="R3" />
    <Dot x={188} y={68} c="#ef4444" t="R4" /><Dot x={188} y={112} c="#ef4444" t="R5" />
    <Bll x={160} y={90} />
    <Tx x={82} y={170} text="BLAU" col="rgba(100,180,255,0.55)" />
    <Tx x={238} y={170} text="ROT" col="rgba(255,130,130,0.55)" />
  </TacticBrd>
);

const BoardSchuss = () => (
  <TacticBrd id="ss" label="Schuss-Stationen – 3 Varianten · Beide Füße trainieren">
    <line x1={107} y1={14} x2={107} y2={158} stroke="rgba(255,255,255,0.13)" strokeWidth={1} strokeDasharray="3,3" />
    <line x1={213} y1={14} x2={213} y2={158} stroke="rgba(255,255,255,0.13)" strokeWidth={1} strokeDasharray="3,3" />
    <Tx x={54} y={22} text="Station 1" col="#fbbf24" /><Tx x={54} y={31} text="Schuss a. Bewegung" />
    <Tx x={160} y={22} text="Station 2" col="#fbbf24" /><Tx x={160} y={31} text="Schuss n. Dribbling" />
    <Tx x={266} y={22} text="Station 3" col="#fbbf24" /><Tx x={266} y={31} text="Schuss n. Zuspiel" />
    <Dot x={25} y={128} c="#3b82f6" t="K" />
    <ML x1={25} y1={118} x2={50} y2={78} id="ss" />
    <Bll x={53} y={74} />
    <SL x1={57} y1={69} x2={95} y2={88} id="ss" />
    <GorV x={101} y={92} s={22} />
    <Dot x={122} y={138} c="#3b82f6" t="K" />
    <Kgl x={138} y={116} /><Kgl x={152} y={95} /><Kgl x={138} y={74} />
    <path d="M124,128 Q138,112 149,94 Q138,73 150,58" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth={1.5} strokeDasharray="3,2" markerEnd="url(#mwss)" />
    <SL x1={153} y1={61} x2={197} y2={82} id="ss" />
    <GorV x={203} y={86} s={22} />
    <Dot x={225} y={132} c="#22c55e" t="P" /><Dot x={248} y={92} c="#3b82f6" t="K" />
    <PL x1={228} y1={123} x2={244} y2={101} id="ss" />
    <Bll x={247} y={104} />
    <SL x1={253} y1={88} x2={302} y2={88} id="ss" />
    <GorV x={308} y={90} s={22} />
    <Tx x={225} y={147} text="Zuspieler" col="rgba(134,239,172,0.65)" size={7} />
  </TacticBrd>
);

const BoardSlalom = () => (
  <TacticBrd id="sl" label="Slalom-Wettbewerb – Beide Füße abwechselnd · Rückwärts für Fortgeschrittene">
    <Dot x={18} y={90} c="#22c55e" t="K" />
    <Bll x={30} y={90} />
    <Kgl x={68} y={52} /><Kgl x={108} y={128} /><Kgl x={148} y={52} />
    <Kgl x={188} y={128} /><Kgl x={228} y={52} /><Kgl x={268} y={128} />
    <ML x1={28} y1={87} x2={60} y2={60} id="sl" />
    <ML x1={68} y1={60} x2={100} y2={120} id="sl" />
    <ML x1={108} y1={120} x2={140} y2={60} id="sl" />
    <ML x1={148} y1={60} x2={180} y2={120} id="sl" />
    <ML x1={188} y1={120} x2={220} y2={60} id="sl" />
    <ML x1={228} y1={60} x2={260} y2={120} id="sl" />
    <ML x1={268} y1={120} x2={306} y2={90} id="sl" />
    <Tx x={160} y={18} text="Links & rechts abwechseln!" size={7.5} />
    <Tx x={160} y={165} text="Stopp am Ende · Ball sichern · dann zurück" size={7} col="#fbbf24" />
  </TacticBrd>
);

const BoardLaufschule = () => (
  <TacticBrd id="ls" label="Laufschule mit Ball – 4 Stationen à 2 Min im Kreis">
    <line x1={160} y1={9} x2={160} y2={171} stroke="rgba(255,255,255,0.18)" strokeWidth={1} strokeDasharray="4,3" />
    <line x1={9} y1={90} x2={311} y2={90} stroke="rgba(255,255,255,0.18)" strokeWidth={1} strokeDasharray="4,3" />
    <Tx x={85} y={26} text="① Seitwärts" col="#fbbf24" size={8.5} />
    <Tx x={85} y={37} text="Ball in der Hand" />
    <Dot x={85} y={65} c="#22c55e" t="K" />
    <ML x1={75} y1={65} x2={55} y2={65} id="ls" /><ML x1={95} y1={65} x2={115} y2={65} id="ls" />
    <Tx x={235} y={26} text="② Kniehebelauf" col="#22c55e" size={8.5} />
    <Tx x={235} y={37} text="Ball dribbeln" />
    <Dot x={235} y={65} c="#22c55e" t="K" />
    <ML x1={235} y1={57} x2={235} y2={40} id="ls" />
    <Tx x={85} y={155} text="④ Anfersen" col="#ec4899" size={8.5} />
    <Tx x={85} y={166} text="Ball hochhalten" />
    <Dot x={85} y={118} c="#22c55e" t="K" />
    <ML x1={85} y1={126} x2={85} y2={144} id="ls" />
    <Tx x={235} y={155} text="③ Rückwärts" col="#3b82f6" size={8.5} />
    <Tx x={235} y={166} text="Ball in Hand" />
    <Dot x={235} y={118} c="#22c55e" t="K" />
    <ML x1={235} y1={126} x2={235} y2={144} id="ls" />
    <CL d="M108,60 Q160,36 212,60" id="ls" col="y" />
    <CL d="M244,76 Q265,90 244,104" id="ls" col="y" />
    <CL d="M212,123 Q160,146 108,123" id="ls" col="y" />
    <CL d="M76,104 Q55,90 76,76" id="ls" col="y" />
    <Tx x={160} y={86} text="↻" size={22} col="rgba(255,255,255,0.06)" />
    <Tx x={160} y={100} text="Rotation" size={7} />
  </TacticBrd>
);

const BoardPressing = () => (
  <TacticBrd id="pr" label="4v4 Pressing-Spiel – Kein Ball? Sofort pressen!">
    <GorV x={9} y={90} s={28} /><GorV x={311} y={90} s={28} />
    <line x1={160} y1={9} x2={160} y2={171} stroke="rgba(255,255,255,0.2)" strokeWidth={1} strokeDasharray="4,3" />
    <Dot x={50} y={90} c="#3b82f6" t="B1" />
    <Dot x={100} y={50} c="#3b82f6" t="B2" /><Dot x={100} y={130} c="#3b82f6" t="B3" />
    <Dot x={135} y={90} c="#3b82f6" t="B4" />
    <Bll x={118} y={90} />
    <Dot x={185} y={55} c="#ef4444" t="R1" /><Dot x={185} y={125} c="#ef4444" t="R2" />
    <Dot x={215} y={90} c="#ef4444" t="R3" /><Dot x={262} y={90} c="#ef4444" t="R4" />
    <ML x1={185} y1={65} x2={150} y2={84} id="pr" />
    <ML x1={185} y1={115} x2={150} y2={96} id="pr" />
    <ML x1={205} y1={90} x2={150} y2={90} id="pr" />
    <Tx x={246} y={75} text="PRESS!" col="#f87171" size={9} />
    <Tx x={246} y={88} text="Ohne Ball" size={7} col="rgba(255,255,255,0.45)" />
    <Tx x={246} y={100} text="= rennen!" col="#fbbf24" size={7.5} />
  </TacticBrd>
);

const BoardElfmeter = () => (
  <TacticBrd id="em" label="Elfmeter-König – 3 Schüsse · Jubeln ist Pflicht!">
    <rect x={105} y={10} width={110} height={35} fill="rgba(255,255,255,0.07)" stroke="white" strokeWidth={2.5} rx={1.5} />
    <Tx x={160} y={33} text="TOR" size={8} col="rgba(255,255,255,0.3)" />
    <Dot x={160} y={27} c="#22c55e" t="TW" />
    <rect x={88} y={10} width={144} height={65} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={1} strokeDasharray="3,3" />
    <circle cx={160} cy={85} r={4} fill="white" />
    <Tx x={190} y={89} text="Elfmeterpunkt" size={6.5} />
    <Dot x={160} y={115} c="#3b82f6" t="K" />
    <Bll x={160} y={100} />
    <SL x1={160} y1={89} x2={148} y2={47} id="em" />
    <Dot x={52} y={142} c="#1d4ed8" t="2" /><Dot x={90} y={152} c="#1d4ed8" t="3" />
    <Dot x={230} y={152} c="#1d4ed8" t="4" /><Dot x={268} y={142} c="#1d4ed8" t="5" />
    <ML x1={92} y1={142} x2={136} y2={120} id="em" />
    <Tx x={160} y={170} text="Wer trifft = Punkt · Schönster Jubel = Bonus!" size={6.5} col="#fbbf24" />
  </TacticBrd>
);

const BoardTrick = () => (
  <TacticBrd id="tr" label="Trick-Schule – Übersteiger · Körpertäuschung · Stop & Go">
    <line x1={107} y1={14} x2={107} y2={158} stroke="rgba(255,255,255,0.13)" strokeWidth={1} strokeDasharray="3,3" />
    <line x1={213} y1={14} x2={213} y2={158} stroke="rgba(255,255,255,0.13)" strokeWidth={1} strokeDasharray="3,3" />
    <Tx x={54} y={22} text="① Übersteiger" col="#fbbf24" size={8} />
    <Tx x={160} y={22} text="② Körpertäuschung" col="#22c55e" size={8} />
    <Tx x={266} y={22} text="③ Stop & Go" col="#3b82f6" size={8} />
    <Dot x={38} y={100} c="#3b82f6" t="K" /><Dot x={74} y={95} c="#ef4444" t="P" />
    <Bll x={32} y={100} />
    <CL d="M44,94 Q52,62 72,82" id="tr" col="w" />
    <ML x1={74} y1={104} x2={96} y2={97} id="tr" />
    <Tx x={54} y={148} text="außen vorbei!" size={7} />
    <Dot x={145} y={100} c="#3b82f6" t="K" /><Dot x={182} y={95} c="#ef4444" t="P" />
    <Bll x={139} y={100} />
    <ML x1={145} y1={92} x2={158} y2={72} id="tr" />
    <ML x1={158} y1={72} x2={147} y2={108} id="tr" />
    <ML x1={148} y1={107} x2={168} y2={100} id="tr" />
    <Tx x={160} y={148} text="links-rechts täuschen!" size={7} />
    <Dot x={248} y={100} c="#3b82f6" t="K" /><Dot x={284} y={95} c="#ef4444" t="P" />
    <Bll x={242} y={100} />
    <ML x1={248} y1={92} x2={264} y2={72} id="tr" />
    <ML x1={264} y1={72} x2={250} y2={70} id="tr" />
    <ML x1={250} y1={70} x2={274} y2={82} id="tr" />
    <Tx x={266} y={148} text="stopp → sprint!" size={7} />
    <Tx x={160} y={168} text="P = passiver Gegner · erst langsam · dann Tempo!" size={7} col="#fbbf24" />
  </TacticBrd>
);

const BoardOlympia = () => (
  <TacticBrd id="ol" label="5 Stationen-Olympiade – Punkte überall · jeder gewinnt irgendwo!">
    <circle cx={68} cy={48} r={24} fill="rgba(251,191,36,0.12)" stroke="#fbbf24" strokeWidth={1.5} />
    <Tx x={68} y={44} text="①" size={11} col="#fbbf24" /><Tx x={68} y={56} text="Weitschuss" size={6.5} />
    <circle cx={252} cy={48} r={24} fill="rgba(34,197,94,0.12)" stroke="#22c55e" strokeWidth={1.5} />
    <Tx x={252} y={44} text="②" size={11} col="#22c55e" /><Tx x={252} y={56} text="Slalom" size={6.5} />
    <circle cx={160} cy={90} r={24} fill="rgba(59,130,246,0.12)" stroke="#3b82f6" strokeWidth={1.5} />
    <Tx x={160} y={86} text="③" size={11} col="#3b82f6" /><Tx x={160} y={98} text="Jonglage" size={6.5} />
    <circle cx={68} cy={138} r={24} fill="rgba(236,72,153,0.12)" stroke="#ec4899" strokeWidth={1.5} />
    <Tx x={68} y={134} text="④" size={11} col="#ec4899" /><Tx x={68} y={146} text="Kopfball" size={6.5} />
    <Tx x={68} y={155} text="(Schaumball!)" size={5.5} col="#f9a8d4" />
    <circle cx={252} cy={138} r={24} fill="rgba(239,68,68,0.12)" stroke="#ef4444" strokeWidth={1.5} />
    <Tx x={252} y={134} text="⑤" size={11} col="#ef4444" /><Tx x={252} y={146} text="Elfmeter" size={6.5} />
    <CL d="M92,45 Q160,20 228,45" id="ol" col="y" />
    <CL d="M264,68 Q284,90 264,118" id="ol" col="y" />
    <CL d="M228,142 Q160,162 92,142" id="ol" col="y" />
    <CL d="M56,118 Q36,90 56,68" id="ol" col="y" />
    <Tx x={160} y={168} text="Rotation alle 5 Min" size={7} col="rgba(255,255,255,0.35)" />
  </TacticBrd>
);

const BoardTorwart = () => (
  <TacticBrd id="tw" label="TW Raumgewinnung – Torwart kommt entgegen, verkürzt den Schusswinkel">
    <rect x={9} y={68} width={8} height={44} fill="rgba(255,255,255,0.1)" stroke="white" strokeWidth={2.5} rx={1.5}/>
    <Dot x={28} y={90} c="#22c55e" t="TW"/>
    <ML x1={38} y1={90} x2={75} y2={90} id="tw"/>
    <circle cx={85} cy={90} r={10} fill="none" stroke="#22c55e" strokeWidth={1.5} strokeDasharray="3,2"/>
    <Tx x={85} y={115} text="Raumgewinnung!" size={7} col="#86efac"/>
    <Dot x={220} y={90} c="#ef4444" t="ST"/>
    <Bll x={205} y={90}/>
    <ML x1={210} y1={90} x2={100} y2={90} id="tw"/>
    <line x1={85} y1={90} x2={9} y2={68} stroke="rgba(255,255,255,0.2)" strokeWidth={1} strokeDasharray="3,3"/>
    <line x1={85} y1={90} x2={9} y2={112} stroke="rgba(255,255,255,0.2)" strokeWidth={1} strokeDasharray="3,3"/>
    <line x1={220} y1={90} x2={9} y2={68} stroke="rgba(248,113,113,0.2)" strokeWidth={1} strokeDasharray="3,3"/>
    <line x1={220} y1={90} x2={9} y2={112} stroke="rgba(248,113,113,0.2)" strokeWidth={1} strokeDasharray="3,3"/>
    <Tx x={160} y={148} text="TW kommt entgegen → Schusswinkel für Stürmer wird kleiner" size={6.5}/>
    <rect x={240} y={20} width={68} height={38} rx={4} fill="rgba(34,197,94,0.1)" stroke="#22c55e" strokeWidth={0.5}/>
    <Tx x={274} y={33} text="TW-Tipp" size={7} col="#86efac"/>
    <Tx x={274} y={44} text="Knie leicht" size={6.5}/>
    <Tx x={274} y={53} text="gebeugt!" size={6.5}/>
  </TacticBrd>
);

const BoardTWFangen = () => (
  <TacticBrd id="tf" label="TW Grundstellung & Fangen – Flach · Mittel · Hoch">
    <rect x={130} y={10} width={60} height={30} fill="rgba(255,255,255,0.07)" stroke="white" strokeWidth={2.5} rx={1.5}/>
    <Dot x={160} y={24} c="#22c55e" t="TW"/>
    <line x1={107} y1={75} x2={213} y2={75} stroke="rgba(255,255,255,0.15)" strokeWidth={1} strokeDasharray="3,3"/>
    <line x1={107} y1={125} x2={213} y2={125} stroke="rgba(255,255,255,0.15)" strokeWidth={1} strokeDasharray="3,3"/>
    <Tx x={55} y={72} text="① Flach" col="#22c55e" size={8}/>
    <Tx x={55} y={83} text="Stürzen +" size={7}/>
    <Tx x={55} y={93} text="Sichern" size={7}/>
    <Tx x={55} y={115} text="② Mittel" col="#fbbf24" size={8}/>
    <Tx x={55} y={126} text="Fangen od." size={7}/>
    <Tx x={55} y={136} text="Fausten" size={7}/>
    <Tx x={55} y={158} text="③ Hoch" col="#ef4444" size={8}/>
    <Tx x={55} y={169} text="Abfangen" size={7}/>
    <rect x={265} y={75} width={38} height={24} rx={4} fill="rgba(124,58,237,0.3)" stroke="#7c3aed" strokeWidth={1}/>
    <Tx x={284} y={85} text="TR" size={8} col="#c4b5fd"/>
    <Tx x={284} y={95} text="schießt" size={7} col="white"/>
    <SL x1={265} y1={79} x2={192} y2={48} id="tf"/>
    <SL x1={265} y1={87} x2={192} y2={24} id="tf"/>
    <SL x1={265} y1={95} x2={192} y2={15} id="tf"/>
    <Dot x={80} y={155} c="#3b82f6" t="K2"/>
    <ML x1={90} y1={148} x2={138} y2={28} id="tf"/>
    <Tx x={80} y={170} text="Rotation alle 2 Min" size={6.5} col="rgba(255,255,255,0.4)"/>
  </TacticBrd>
);

const BOARDS = {
  funino: BoardFunino, dreieck: BoardDreieck, koenig: BoardKoenig,
  passblitz: BoardPassblitz, sprint: BoardSprint, huetchen: BoardHuetchen,
  eins1: BoardEinsEins, parcours: BoardParcours, fuenf5: BoardFuenfFuenf,
  schuss: BoardSchuss, slalom: BoardSlalom, laufschule: BoardLaufschule,
  pressing: BoardPressing, elfmeter: BoardElfmeter, trick: BoardTrick,
  olympia: BoardOlympia, torwart: BoardTorwart, twfangen: BoardTWFangen,
};

/* ═══════════════════════════════════════════════════════════════
   TRAININGSDATEN
═══════════════════════════════════════════════════════════════ */
const weeks = [
  {
    week: 1, theme: "Ballgefühl & Koordination", focus: "Grundlagen schaffen", color: "#22c55e",
    sessions: [
      {
        day: "Montag", title: "Ballbeherrschung & Gleichgewicht", duration: "90 Min", icon: "⚽",
        phases: [
          {
            name: "🔥 Aktivierung (20 Min)", tag: "Aufwärmen", tagColor: "#f59e0b",
            exercises: [
              { name: "Dribbling-Dschungel", duration: "5 Min", desc: "Jedes Kind hat einen Ball. Freies Dribbeln im markierten Feld. Auf Signal: Stoppen, Drehen, Tempo wechseln.", tip: "🏅 Motivation: 'Wer schafft 10 Richtungswechsel in 30 Sekunden?'", athletic: true },
              { name: "Zahlen-Dribbeln", duration: "5 Min", desc: "Kinder dribbeln frei. Trainer ruft eine Zahl → Kinder bilden in dieser Größe Gruppen. Letzter zahlt Liegestütz-Pässe!", tip: "🧠 Fördert: Reaktion, Laufbereitschaft, soziales Miteinander", athletic: true },
              { name: "Slalom-Wettbewerb", duration: "5 Min", desc: "Hütchen-Slalom mit Ball. Beide Füße abwechselnd. Rückwärts-Variante für Fortgeschrittene.", tip: "⚡ Athletik: Richtungswechsel, Koordination", athletic: true, board: "slalom" },
            ],
          },
          {
            name: "🎯 Hauptteil (50 Min)", tag: "Technik & Spiel", tagColor: "#3b82f6",
            exercises: [
              { name: "Ball-Jonglage Staffel", duration: "8 Min", desc: "Station 1: Ball auf dem Fuß balancieren. Station 2: Hochhalten (Knie erlaubt!). Station 3: Ball an der Wand prellen. Rotation alle 2 Min.", tip: "💡 Beide Füße fordern – bilaterale Koordination nach UEFA-Standard", athletic: false },
              { name: "König des Kreises", duration: "12 Min", desc: "1v1 im kleinen Kreis (3m Durchmesser). Wer den Ball aus dem Kreis dribbelt oder hält den Ball länger = Sieger. Direkte Rückmeldung!", tip: "🔑 Fördert: Dribbling, Körpereinsatz, Laufbereitschaft", athletic: true, board: "koenig" },
              { name: "FUNiño 3v3", duration: "15 Min", desc: "3 gegen 3 auf 4 Mini-Tore (DFB-Empfehlung). 4 Mini-Tore, kein Torwart (FUNiño-Format). Viele Torabschlüsse, viele Erfolgserlebnisse. Wechsel alle 5 Min.", tip: "🌟 DFB-Standard: Maximale Ballkontakte pro Kind", athletic: false, board: "funino" },
              { name: "🧤 TW Grundstellung & Fangen", duration: "10 Min", desc: "Rotation: 1 Kind im Tor, Trainer schießt abwechselnd flach, mittig und hoch. Torwart übt: Knie gebeugt, Hände vor dem Körper. Nach 2 Min Wechsel – jedes Kind kommt ins Tor!", tip: "🧤 4+1 Format: Jedes Kind lernt Torwart-Grundlagen · beide Seiten gleich trainieren", athletic: false, board: "twfangen" },
            ],
          },
          {
            name: "🎮 Ausklang (20 Min)", tag: "Spielspaß", tagColor: "#ec4899",
            exercises: [
              { name: "Schwanzfangen", duration: "8 Min", desc: "Leibchen hinten am Hosenbund. Jeder schützt seinen 'Schwanz' und versucht andere zu klauen. Wer am Ende noch einen hat, gewinnt.", tip: "😄 Spaßfaktor hoch – endet immer mit Jubel!", athletic: true },
              { name: "Abschluss-Kreis", duration: "2 Min", desc: "Kurzes Feedback vom Trainer. Was hat heute gut geklappt? Was üben wir nächstes Mal?", tip: "💬 Positive Verstärkung ist entscheidend in diesem Alter", athletic: false },
            ],
          },
        ],
      },
      {
        day: "Mittwoch", title: "Athletik & Laufbereitschaft", duration: "90 Min", icon: "🏃",
        phases: [
          {
            name: "🔥 Aktivierung (20 Min)", tag: "Aufwärmen", tagColor: "#f59e0b",
            exercises: [
              { name: "Laufschule mit Ball", duration: "8 Min", desc: "4 Stationen à 2 Min: Seitwärtslaufen mit Ball, Anfersen mit Ball in der Hand, Kniehebelauf mit Ball dribbeln, Rückwärtslaufen mit Zupass.", tip: "⚡ Athletik: Lauftechnik + Ballkontakt kombiniert (US Soccer Framework)", athletic: true, board: "laufschule" },
              { name: "Verfolgungsjagd", duration: "7 Min", desc: "In Paaren: Einer dribbelt, einer jagt ohne Ball. Abstand: 2 Meter. Auf Signal tauschen. Dribbelndes Kind darf Richtung wechseln.", tip: "🏃 Laufbereitschaft spielerisch fördern", athletic: true },
            ],
          },
          {
            name: "🎯 Hauptteil (50 Min)", tag: "Athletik & Spiel", tagColor: "#3b82f6",
            exercises: [
              { name: "Koordinationsleiter + Ball", duration: "10 Min", desc: "Koordinationsleiter (oder Hütchen): Einbeiniger Sprung, Seitwärtshüpfer, Doppelschritt. Anschließend Ball-Annahme vom Trainer.", tip: "💪 Athletik: Sprungkraft, Gleichgewicht, Reaktion", athletic: true, board: "parcours" },
              { name: "Hütchen-Sprint-Spiel", duration: "10 Min", desc: "5 Hütchen in verschiedenen Farben aufgestellt. Trainer ruft Farbe → Kinder sprinten zum Hütchen, dribbeln zurück. Wer zuerst zurück ist, bekommt Punkt.", tip: "🎯 Reaktionsschnelligkeit + Laufbereitschaft + Dribbling", athletic: true, board: "huetchen" },
              { name: "4v4 Pressing-Spiel", duration: "15 Min", desc: "4 gegen 4. Mannschaft ohne Ball muss aggressiv pressen → Laufbereitschaft durch Spielform. Kleine Tore, 4+1 Format · mit Torwart.", tip: "🌟 Laufbereitschaft entsteht durch Spielfreude, nicht durch Pflicht!", athletic: true, board: "pressing" },
            ],
          },
          {
            name: "🎮 Ausklang (20 Min)", tag: "Spaß & Entspannung", tagColor: "#ec4899",
            exercises: [
              { name: "Roboter & Mensch", duration: "8 Min", desc: "Zwei Teams: Roboter (steif, geradeaus) vs. Menschen (frei). Menschen dribbeln an Robotern vorbei. Nach 2 Min tauschen.", tip: "😂 Garantiertes Lachen – Kinder spielen das immer wieder gern", athletic: false },
              { name: "Cool-Down Kreis", duration: "2 Min", desc: "Leichtes Ausschütteln. Jedes Kind sagt ein Wort, das den heutigen Tag beschreibt.", tip: "❤️ Emotionale Bindung ans Training stärken", athletic: false },
            ],
          },
        ],
      },
      {
        day: "Freitag", title: "Spielform & Matchvorbereitung", duration: "90 Min", icon: "🏆",
        phases: [
          {
            name: "🔥 Aktivierung (20 Min)", tag: "Aufwärmen", tagColor: "#f59e0b",
            exercises: [
              { name: "Freies Spiel Warmup", duration: "5 Min", desc: "Jedes Kind hat einen Ball. Freies Erkunden – kein Coaching! Kinder sollen sich selbst warm spielen. (FIFA Play-Practice-Play)", tip: "🌍 FIFA-Methodik: Spielen zuerst, dann lernen", athletic: false },
              { name: "Fangt den Trainer!", duration: "7 Min", desc: "Trainer dribbelt mit Ball, Kinder versuchen ihm den Ball wegzunehmen. Wenn er weg ist: Trainer holt sich einen zurück.", tip: "😄 Trainer als Zielperson = maximale Motivation", athletic: true },
            ],
          },
          {
            name: "🎯 Hauptteil (50 Min)", tag: "Taktik & Wettkampf", tagColor: "#3b82f6",
            exercises: [
              { name: "Passstaffel 'Blitz-Pass'", duration: "8 Min", desc: "In Dreiergruppen: A passt zu B, B zu C, C schießt aufs Tor. Dann Rotation. Beide Füße, kurze Distanz (5m).", tip: "⚡ Einfache Spielzüge für das Wochenend-Match üben", athletic: false, board: "passblitz" },
              { name: "Elfmeter-Turnier", duration: "10 Min", desc: "Jedes Kind schießt 3 Mal. Torwart aus den eigenen Reihen. Jubeln ist Pflicht! Wer trifft bekommt Extrapunkt.", tip: "💯 Abschluss-Training + Selbstvertrauen aufbauen", athletic: false },
              { name: "Großes Spiel 5v5", duration: "20 Min", desc: "So nah wie möglich am Wettbewerbsformat. Echte Positionen, echter Anstoß. Trainer gibt Tipps nur in Spielpausen.", tip: "🎮 Matchvorbereitung: DFB-Format 5v5 für U9", athletic: false },
            ],
          },
          {
            name: "🎮 Ausklang (20 Min)", tag: "Match-Prep", tagColor: "#ec4899",
            exercises: [
              { name: "Team-Ritual", duration: "5 Min", desc: "Gemeinsamer Schlachtruf erfinden. Kurze Ansprache über das Wochenend-Match. Was ist unser Ziel? → Spaß haben!", tip: "🤝 Teamgeist & Vorfreude auf das Spiel wecken", athletic: false },
              { name: "Wunsch-Übung der Kinder", duration: "5 Min", desc: "Die Kinder dürfen abstimmen: Was wollen wir am Ende noch mal machen?", tip: "❤️ Autonomie fördert intrinsische Motivation (Sportwiss. Standard)", athletic: false },
            ],
          },
        ],
      },
    ],
  },
  {
    week: 2, theme: "Passspiel & Raumnutzung", focus: "Zusammenspiel entwickeln", color: "#3b82f6",
    sessions: [
      {
        day: "Montag", title: "Innenspann-Pass & Ballkontrolle", duration: "90 Min", icon: "🎯",
        phases: [
          {
            name: "🔥 Aktivierung (20 Min)", tag: "Aufwärmen", tagColor: "#f59e0b",
            exercises: [
              { name: "Balljonglage-Challenge", duration: "8 Min", desc: "Wer schafft 5 mal Hochhalten? Dann 10? Knie & Fuß erlaubt. Eigene Rekorde schlagen. Kein Vergleich mit anderen!", tip: "🏅 Individuelle Zielsetzung → motiviert nachhaltig", athletic: false },
              { name: "Katze & Maus (mit Ball)", duration: "7 Min", desc: "In 4er-Gruppen: 3 passen sich den Ball zu, 1 versucht ihn abzufangen. Wer den Ball verliert, wird zur Maus.", tip: "🐱 Passspiel + Reaktion + viel Spaß", athletic: true },
            ],
          },
          {
            name: "🎯 Hauptteil (50 Min)", tag: "Technik & Taktik", tagColor: "#3b82f6",
            exercises: [
              { name: "Innenspann-Schule", duration: "10 Min", desc: "In Paaren, 5m Abstand. Passspiel mit Innenspann. Checkliste: Standbein neben Ball, Fuß außen aufdrehen, Kontakt Mitte des Balls. Dann auf 8m vergrößern.", tip: "💡 Beide Füße! Nach 5 Pässen Fuß wechseln (bilaterale Entwicklung)", athletic: false },
              { name: "Dreiecks-Passen", duration: "10 Min", desc: "Dreiergruppen stehen in Dreieck (5m). Ball läuft im Dreieck herum. Variation: Ballnehmer dreht sich und passt rückwärts.", tip: "⚡ Raumverständnis + erster Ballkontakt trainieren", athletic: false, board: "dreieck" },
              { name: "Passspiel-Spiel 4v4", duration: "15 Min", desc: "4 gegen 4. Vor jedem Torschuss muss mindestens 1 Pass gespielt werden. Tore nach 2 Pässen = doppelte Punkte!", tip: "🌟 Passspiel spielerisch in Wettkampfform einbauen", athletic: false },
              { name: "🧤 TW im Spielaufbau (4+1)", duration: "10 Min", desc: "5v5 im 4+1 Format. TW macht den Anstoß mit Abwurf/Einwurf. Ziel: Ball schnell zu freiem Mitspieler. Torwart-Tipp: Unterhändig für kurze Pässe, überhändig für weite Zuspiele.", tip: "🎯 TW ist der erste Spieler im Aufbau – aktiv einbinden!", athletic: false },
            ],
          },
          {
            name: "🎮 Ausklang (20 Min)", tag: "Spielspaß", tagColor: "#ec4899",
            exercises: [
              { name: "Torwand-Wettbewerb", duration: "8 Min", desc: "Kleine Torwand (oder Hütchen-Tore). Jeder hat 3 Versuche. Punktevergabe. Team-Jubel nach jedem Treffer!", tip: "😄 Abschluss mit Erfolgserlebnis = Kinder kommen gern wieder", athletic: false },
              { name: "Abschluss-Kreis", duration: "2 Min", desc: "Lob & Ausblick.", tip: "", athletic: false },
            ],
          },
        ],
      },
      {
        day: "Mittwoch", title: "Speed & Ausdauer spielerisch", duration: "90 Min", icon: "⚡",
        phases: [
          {
            name: "🔥 Aktivierung (20 Min)", tag: "Aufwärmen", tagColor: "#f59e0b",
            exercises: [
              { name: "Tierisches Aufwärmen", duration: "8 Min", desc: "Trainer ruft Tier → Kinder imitieren Bewegung: Krebs (rückwärts), Känguru (Sprünge), Gepard (Sprint), Elefant (langsam & groß). Alle mit Ball!", tip: "😂 Fantasie + Koordination + Aufwärmen = perfekter Mix", athletic: true },
              { name: "Ampel-Dribbling", duration: "7 Min", desc: "Rot = Stopp, Gelb = Zeitlupe, Grün = Sprint mit Ball. Kinder dribbeln frei durchs Feld. Trainer als 'Ampel'.", tip: "🚦 Reaktionstraining + Laufbereitschaft spielerisch", athletic: true },
            ],
          },
          {
            name: "🎯 Hauptteil (50 Min)", tag: "Ausdauer & Schnelligkeit", tagColor: "#3b82f6",
            exercises: [
              { name: "Sprint-Staffel Wettbewerb", duration: "10 Min", desc: "2 Teams. Sprint um Hütchen herum mit Ball, zurück passen zum nächsten. Siegerteam bekommt Wunsch-Spielform am Ende.", tip: "🏃 Laufbereitschaft durch Wettkampf steigern – nie durch Drill!", athletic: true, board: "sprint" },
              { name: "Yoga-Football", duration: "8 Min", desc: "Balance-Übungen: Einbeiniger Stand mit Ball auf dem Fuß, Ball hinter dem Rücken im Einbeinstand, Ballübertrag Fuß zu Fuß.", tip: "🧘 Gleichgewicht & Körperwahrnehmung (athletische Basisentwicklung)", athletic: true },
              { name: "Großes Dauerlauf-Spiel", duration: "17 Min", desc: "5v5 auf großem Feld (20x30m). Mehr Raum = mehr Laufen! Kein Torwart. Alle laufen, alle sind aktiv. 3×5 Min Blöcke.", tip: "💚 Ausdauer durch Spielfreude – nicht durch Runden drehen!", athletic: true },
            ],
          },
          {
            name: "🎮 Ausklang (20 Min)", tag: "Spaß", tagColor: "#ec4899",
            exercises: [
              { name: "Brennball mit Ball", duration: "8 Min", desc: "Klassischer Brennball, aber Werfen durch Schießen ersetzt. Ball muss ins Feld geschossen werden statt geworfen.", tip: "🔥 Kinderlieblingsspiel = hohe Laufbereitschaft ohne Merken", athletic: true },
              { name: "Cool-Down", duration: "2 Min", desc: "Ausschütteln & Lob.", tip: "", athletic: false },
            ],
          },
        ],
      },
      {
        day: "Freitag", title: "Freie Spielformen & Kreativität", duration: "90 Min", icon: "🎨",
        phases: [
          {
            name: "🔥 Aktivierung (20 Min)", tag: "Aufwärmen", tagColor: "#f59e0b",
            exercises: [
              { name: "Kinder erfinden Übung", duration: "8 Min", desc: "Jede Gruppe von 3 erfindet eine eigene Aufwärmübung und zeigt sie dem Team. Alle machen mit!", tip: "🧠 Kreativität & Eigeninitiative – höchstes Ziel in U9!", athletic: false },
              { name: "Dribbling-Tanz", duration: "7 Min", desc: "Musik an! Kinder dribbeln zu Musik. Bei Musik-Stop: Ball stoppen + einfrieren. Trainer lobt witzigste Pose.", tip: "🎵 Rhythmusgefühl + Ballkontrolle = perfekte Kombination", athletic: false },
            ],
          },
          {
            name: "🎯 Hauptteil (50 Min)", tag: "Kreativspiel", tagColor: "#3b82f6",
            exercises: [
              { name: "Straßenfußball", duration: "15 Min", desc: "Kinder spielen frei. Keine taktischen Anweisungen. Eigene Regeln erlaubt. Trainer beobachtet nur & lobt kreative Aktionen.", tip: "🌍 Straßenfußball-Methode: Beste Schule für Ballgefühl & Kreativität", athletic: false },
              { name: "Trick-Show", duration: "10 Min", desc: "Jedes Kind darf 1 Trick zeigen (egal welchen!). Team applaudiert. Trainer zeigt dann 1 neuen Trick (Übersteiger, Roulette, etc.).", tip: "⭐ Selbstvertrauen + Freude am Ball = langfristige Bindung", athletic: false },
              { name: "Abschluss-Turnier", duration: "10 Min", desc: "Kleines internes Turnier. 2 Spiele à 5 Min. Jedes Kind wird für eine Aktion extra gelobt.", tip: "🏆 Saisonabschluss-Feeling trainieren", athletic: false },
            ],
          },
          {
            name: "🎮 Ausklang (20 Min)", tag: "Teambuilding", tagColor: "#ec4899",
            exercises: [
              { name: "Woche zusammenfassen", duration: "5 Min", desc: "Was haben wir diese Woche gelernt? Kinder berichten. Kein Richtig oder Falsch.", tip: "💬 Reflexion fördert langfristiges Lernen", athletic: false },
              { name: "Wochenend-Stimmung", duration: "5 Min", desc: "Gemeinsamer Schlachtruf. Trainer: 'Unser Ziel ist, Spaß zu haben und alles zu geben!'", tip: "❤️ Match-Freude wecken, kein Erfolgsdruck!", athletic: false },
            ],
          },
        ],
      },
    ],
  },
  {
    week: 3, theme: "Torschuss & 1v1", focus: "Zweikampf und Abschluss", color: "#f59e0b",
    sessions: [
      {
        day: "Montag", title: "Schuss-Technik & Torabschluss", duration: "90 Min", icon: "🥅",
        phases: [
          {
            name: "🔥 Aktivierung (20 Min)", tag: "Aufwärmen", tagColor: "#f59e0b",
            exercises: [
              { name: "Torjäger-Warm-Up", duration: "8 Min", desc: "Jedes Kind dribbelt zum Tor, schießt, holt Ball zurück. Freie Schuss-Zone. Kein Kommentar zur Technik – erst spielen lassen.", tip: "🔫 Schuss-Freude zuerst wecken, dann verfeinern", athletic: false },
              { name: "Torwart-Challenge", duration: "7 Min", desc: "Rotation: 1 Kind im Tor, alle anderen schießen der Reihe nach. Torwart zählt seine Paraden. Dann Wechsel.", tip: "🧤 Torhüter-Grundlagen spielerisch einbauen", athletic: false },
            ],
          },
          {
            name: "🎯 Hauptteil (50 Min)", tag: "Schuss-Technik", tagColor: "#3b82f6",
            exercises: [
              { name: "Schuss-Stationen", duration: "12 Min", desc: "3 Stationen à 4 Min: (1) Schuss aus der Bewegung, (2) Schuss nach Dribbling, (3) Schuss nach Zuspiel. Beide Füße!", tip: "💡 Schuss-Technik: Innenrist für Genauigkeit, Spann für Power", athletic: false, board: "schuss" },
              { name: "Elfmeter-König", duration: "8 Min", desc: "Turnier-Format. Jeder gegen jeden. Wer trifft kommt eine Runde weiter. Letzter bekommt lustigen Titel 'Elfmeter-König'.", tip: "😄 Selbstvertrauen durch Erfolgserlebnisse", athletic: false, board: "elfmeter" },
              { name: "🧤 TW 1v1 – Raumgewinnung", duration: "10 Min", desc: "1 Stürmer startet von der Mittellinie, TW kommt entgegen. Wer gewinnt mehr Duelle? TW-Tipp: Nicht auf der Linie warten – Winkel verkürzen! Rotation alle 2 Min.", tip: "🏃 TW kommt mutig raus → kleinerer Schusswinkel für Stürmer", athletic: true, board: "torwart" },
              { name: "Tor-Spiel 3v3", duration: "15 Min", desc: "3 gegen 3. Viele Tore möglich → viele Torschüsse. Nach Tor Einwurf-Tor neu beginnen. Maximal 3 Sekunden Ball halten.", tip: "⚽ Druckschuss unter Spielbedingungen", athletic: false },
            ],
          },
          {
            name: "🎮 Ausklang (20 Min)", tag: "Spaß", tagColor: "#ec4899",
            exercises: [
              { name: "Penalty Shootout Drama", duration: "8 Min", desc: "Theatralische Elfmeter: Kinder müssen vor dem Schuss 'dramatisch' zelebrieren. Beste Performance gewinnt Extrapunkt!", tip: "😂 Pele, Ronaldo, Messi – Kinder lieben Nachahmung", athletic: false },
              { name: "Abschluss", duration: "2 Min", desc: "Lob & Ausblick.", tip: "", athletic: false },
            ],
          },
        ],
      },
      {
        day: "Mittwoch", title: "1v1 Dribbling & Zweikampf", duration: "90 Min", icon: "⚔️",
        phases: [
          {
            name: "🔥 Aktivierung (20 Min)", tag: "Aufwärmen", tagColor: "#f59e0b",
            exercises: [
              { name: "Spiegeltraining", duration: "8 Min", desc: "In Paaren gegenüber. Einer macht Bewegungen vor, anderer spiegelt (mit Ball). Wechsel nach 1 Min.", tip: "👁️ Reaktion + Koordination + Spaß = perfektes Aufwärmen", athletic: true },
              { name: "Haifisch-Spiel", duration: "7 Min", desc: "Alle Kinder mit Ball im Feld. 2 'Haie' ohne Ball. Haie versuchen Bälle aus dem Feld zu schießen. Wer Ball verliert, wird Hai.", tip: "🦈 Ballschutz + Dribbling unter Druck", athletic: true },
            ],
          },
          {
            name: "🎯 Hauptteil (50 Min)", tag: "1v1 Technik", tagColor: "#3b82f6",
            exercises: [
              { name: "Trick-Schule", duration: "10 Min", desc: "Trainer zeigt: Übersteiger, Körpertäuschung, Stop & Go. Kinder üben in Paaren gegen passiven Gegner. Kein echter Druck!", tip: "🌟 Trick-Lernen: erst langsam, dann mit Tempo", athletic: false, board: "trick" },
              { name: "1v1 Türme", duration: "10 Min", desc: "Schmales Feld (5x10m). 1 gegen 1 auf 2 Mini-Tore. Wer 3 Tore schießt, bleibt. Verlierer geht zu nächstem Gegner. Intensive Wiederholung!", tip: "💪 Zweikampfstärke + Laufbereitschaft", athletic: true, board: "eins1" },
              { name: "1v1 ins große Spiel", duration: "15 Min", desc: "4v4. Wann immer ein Spieler in 1v1-Situation kommt, zählt Tor doppelt wenn durch Dribbling erzielt!", tip: "🎮 Dribbling im Spiel belohnen = mehr Mut zu Dribblings", athletic: false },
            ],
          },
          {
            name: "🎮 Ausklang (20 Min)", tag: "Spaß", tagColor: "#ec4899",
            exercises: [
              { name: "Freestyle-Runde", duration: "8 Min", desc: "Jedes Kind zeigt den coolsten Trick den es kennt. Publikum zählt laut mit. Alle sind Gewinner!", tip: "⭐ Mut & Kreativität belohnen", athletic: false },
              { name: "Abschluss", duration: "2 Min", desc: "Lob & Ausblick.", tip: "", athletic: false },
            ],
          },
        ],
      },
      {
        day: "Freitag", title: "Matchvorbereitung & Spielfreude", duration: "90 Min", icon: "🌟",
        phases: [
          {
            name: "🔥 Aktivierung (20 Min)", tag: "Aufwärmen", tagColor: "#f59e0b",
            exercises: [
              { name: "Leibchenklauen", duration: "8 Min", desc: "Jeder hat ein Leibchen hinten eingesteckt. Alle versuchen andere Leibchen zu klauen, eigenes zu schützen. Mit Ball!", tip: "😄 Hoher Spaßfaktor + Laufbereitschaft ohne Auftrag", athletic: true },
              { name: "Koordinations-Parcours", duration: "7 Min", desc: "Mini-Parcours: Hütchen umrunden, Stange durch die Beine, Sprint, Abschluss. Beide Füße beim Abschluss!", tip: "⚡ Koordination + Abschluss kombiniert", athletic: true },
            ],
          },
          {
            name: "🎯 Hauptteil (50 Min)", tag: "Match-Simulation", tagColor: "#3b82f6",
            exercises: [
              { name: "Freier Taktik-Block", duration: "8 Min", desc: "Trainer gibt kurz (max. 3 Min!) Hinweise zum Wochenend-Format. Dann ausprobieren lassen. Kein Druck auf Ergebnisse.", tip: "💡 U9 braucht keine Taktik-Vorlesung – nur kurze, klare Bilder", athletic: false },
              { name: "Großes Probespiel (4+1)", duration: "25 Min", desc: "5v5 im 4+1 Format (4 Feldspieler + 1 Torwart). Wie am Wochenende. Echte Regeln, TW-Rotation alle 8 Min. Trainer pfeift, Kinder entscheiden.", tip: "🏆 Match-Simulation im echten 4+1 Format · TW fair rotieren", athletic: false, board: "fuenf5" },
              { name: "🧤 TW-Wechsel im laufenden Spiel", duration: "8 Min", desc: "Im 4+1 Spielformat: TW-Position wechselt alle 5 Min automatisch. Kind das raus kommt = frische Beine im Feld. Trainer beobachtet: Wer übernimmt Verantwortung?", tip: "🔄 Jedes Kind muss TW-Erfahrung machen – fair rotieren!", athletic: false },
              { name: "Freischuss-Wettbewerb", duration: "5 Min", desc: "Jedes Kind hat 2 Freischüsse von der Mittellinie. Bester Schuss des Abends gewinnt.", tip: "🎯 Spielschluss mit Erfolgserlebnis", athletic: false },
            ],
          },
          {
            name: "🎮 Ausklang (20 Min)", tag: "Match-Freude", tagColor: "#ec4899",
            exercises: [
              { name: "Team-Ritual + Schlachtruf", duration: "5 Min", desc: "Gemeinsamer Kreis. Trainer: 'Was ist unser Ziel morgen?' Kinder: 'Spaß haben!' Schlachtruf und ab!", tip: "❤️ Vorfreude ist die beste Match-Vorbereitung in U9", athletic: false },
              { name: "Abschluss", duration: "2 Min", desc: "Jedes Kind wird namentlich gelobt.", tip: "", athletic: false },
            ],
          },
        ],
      },
    ],
  },
  {
    week: 4, theme: "Ganzheitliche Wiederholung", focus: "Festigen & Spaß maximieren", color: "#ec4899",
    sessions: [
      {
        day: "Montag", title: "Ballbeherrschungs-Meisterschaft", duration: "90 Min", icon: "🎭",
        phases: [
          { name: "🔥 Aktivierung (20 Min)", tag: "Aufwärmen", tagColor: "#f59e0b", exercises: [{ name: "Lieblings-Aufwärmen abstimmen", duration: "15 Min", desc: "Kinder wählen ihr Lieblings-Aufwärmspiel der letzten Wochen. Demokratisch abgestimmt!", tip: "🗳️ Mitbestimmung = Eigenverantwortung", athletic: false }] },
          { name: "🎯 Hauptteil (50 Min)", tag: "Beste Übungen", tagColor: "#3b82f6", exercises: [{ name: "Top 3 der Wochen 1–3", duration: "35 Min", desc: "Kinder nennen Lieblings-Übungen. Top 3 werden heute gespielt. Rotation alle 10 Min.", tip: "🌟 Wiederholen festigt Lerneffekte (Sportwiss. Standard)", athletic: false }] },
          { name: "🎮 Ausklang (20 Min)", tag: "Urkunden", tagColor: "#ec4899", exercises: [{ name: "Auszeichnungs-Runde", duration: "10 Min", desc: "Jedes Kind bekommt eine Auszeichnung: Bester Dribbler, Schnellster, Lustigster Jubel, Fairplay-Award usw.", tip: "🏅 Jedes Kind verdient Anerkennung", athletic: false }] },
        ],
      },
      {
        day: "Mittwoch", title: "Athletik-Olympics", duration: "90 Min", icon: "🥇",
        phases: [
          { name: "🔥 Aktivierung (20 Min)", tag: "Aufwärmen", tagColor: "#f59e0b", exercises: [{ name: "Olympisches Feuer", duration: "15 Min", desc: "Staffel-Lauf mit Ball als olympisches Feuer. Dramatische Musik, Kommentator (Trainer in übertriebener Stimme).", tip: "🔥 Athletik durch Theatralik!", athletic: true }] },
          { name: "🎯 Hauptteil (50 Min)", tag: "Olympiade", tagColor: "#3b82f6", exercises: [{ name: "5 Stationen-Olympiade", duration: "35 Min", desc: "(1) Weitschuss, (2) Sprint-Slalom, (3) Jonglage-Rekord, (4) Hütchen-Köpfchen (Schaumball!), (5) Elfmeter. Punkte sammeln!", tip: "🏆 Alle Stärken werden belohnt – jeder gewinnt irgendwo", athletic: true, board: "olympia" }] },
          { name: "🎮 Ausklang (20 Min)", tag: "Siegerehrung", tagColor: "#ec4899", exercises: [{ name: "Olympia-Siegerehrung", duration: "10 Min", desc: "Podium aus Hütchen aufstellen. Top 3 jeder Kategorie treten auf das Podium. Hymne auf dem Handy spielen. Alle applaudieren!", tip: "😂 Bestes Training-Ende überhaupt", athletic: false }] },
        ],
      },
      {
        day: "Freitag", title: "Großes Abschluss-Turnier", duration: "90 Min", icon: "🎉",
        phases: [
          { name: "🔥 Aktivierung (20 Min)", tag: "Aufwärmen", tagColor: "#f59e0b", exercises: [{ name: "Team-Aufwärmen", duration: "15 Min", desc: "Kinder wählen Mannschaftsnamen, Farben, Jubel-Ritual. Dann freies Aufwärmen.", tip: "🤝 Teamidentität stärken", athletic: false }] },
          { name: "🎯 Hauptteil (50 Min)", tag: "Turnier", tagColor: "#3b82f6", exercises: [{ name: "4-Wochen-Abschluss-Turnier", duration: "38 Min", desc: "3 Teams à 3–4 Kinder. Rundenspiele je 8 Min. Fair Play Punkte zählen mit!", tip: "🏆 Krönung des Trainingsmonats", athletic: false }] },
          { name: "🎮 Ausklang (20 Min)", tag: "Abschluss", tagColor: "#ec4899", exercises: [{ name: "Teamfoto + Schlachtruf", duration: "5 Min", desc: "Gemeinsames Teamfoto. Jeder sagt einen Satz zum Monat. Abschluss-Schlachtruf!", tip: "📸 Erinnerungen schaffen = Bindung ans Team", athletic: false }, { name: "Verabschiedung", duration: "2 Min", desc: "Trainer verabschiedet jedes Kind einzeln mit Handschlag.", tip: "❤️ Wertschätzung ist alles!", athletic: false }] },
        ],
      },
    ],
  },
];

const principles = [
  { icon: "⚽", title: "Ball-zentriert", desc: "Jede Aktivierung mit Ball (DFB 2024)" },
  { icon: "🎮", title: "Play-Practice-Play", desc: "FIFA-Methodik: Spielen → Üben → Spielen" },
  { icon: "😄", title: "Spielspaß zuerst", desc: "Freude ist Motor nachhaltiger Entwicklung" },
  { icon: "⚡", title: "Laufbereitschaft", desc: "Durch Spielformen, nie durch Strafläufe!" },
  { icon: "🤝", title: "Kleine Gruppen", desc: "3v3–5v5 für maximale Ballaktionen (FUNiño)" },
  { icon: "🌟", title: "Beide Füße", desc: "Bilaterale Entwicklung nach UEFA-Standard" },
];

/* ═══════════════════════════════════════════════════════════════
   HAUPTKOMPONENTE
═══════════════════════════════════════════════════════════════ */
export default function TrainingsplanU9() {
  const [activeWeek, setActiveWeek] = useState(0);
  const [activeSession, setActiveSession] = useState(0);
  const [expandedPhase, setExpandedPhase] = useState(null);
  const [openBoards, setOpenBoards] = useState(new Set());

  const toggleBoard = (key) => setOpenBoards(prev => {
    const next = new Set(prev);
    next.has(key) ? next.delete(key) : next.add(key);
    return next;
  });

  const week = weeks[activeWeek];
  const session = week.sessions[activeSession];

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#0f172a", minHeight: "100vh", color: "#f1f5f9" }}>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg,#1e3a5f 0%,#0f172a 100%)", padding: "1.5rem 1rem", borderBottom: "3px solid #22c55e" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ fontSize: "2.2rem" }}>⚽</span>
          <div>
            <h1 style={{ margin: 0, fontSize: "1.6rem", fontWeight: 800, color: "#fff" }}>U9 Trainingsplan</h1>
            <p style={{ margin: 0, color: "#22c55e", fontWeight: 600, fontSize: "0.85rem" }}>4 Wochen · 3× Training/Woche · DFB + UEFA + FIFA Standards 2024/25 · inkl. Taktikboards</p>
          </div>
        </div>
      </div>

      {/* Principles */}
      <div style={{ background: "#1e293b", padding: "1rem", borderBottom: "1px solid #334155" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <p style={{ margin: "0 0 0.6rem", color: "#94a3b8", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "1px" }}>Leitprinzipien</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: "0.5rem" }}>
            {principles.map((p, i) => (
              <div key={i} style={{ background: "#0f172a", borderRadius: 8, padding: "0.55rem", border: "1px solid #334155" }}>
                <div style={{ fontSize: "1.1rem", marginBottom: "0.15rem" }}>{p.icon}</div>
                <div style={{ fontWeight: 700, fontSize: "0.78rem", color: "#f1f5f9" }}>{p.title}</div>
                <div style={{ fontSize: "0.68rem", color: "#64748b", marginTop: "0.1rem" }}>{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "1rem 0.8rem 0" }}>

        {/* Week tabs */}
        <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "0.8rem" }}>
          {weeks.map((w, i) => (
            <button key={i} onClick={() => { setActiveWeek(i); setActiveSession(0); setExpandedPhase(null); setOpenBoards(new Set()); }}
              style={{ padding: "0.4rem 0.85rem", borderRadius: 20, border: `2px solid ${activeWeek === i ? w.color : "#334155"}`, background: activeWeek === i ? w.color + "22" : "transparent", color: activeWeek === i ? w.color : "#64748b", fontWeight: 700, fontSize: "0.8rem", cursor: "pointer" }}>
              W{w.week}: {w.theme}
            </button>
          ))}
        </div>

        {/* Week header */}
        <div style={{ background: "#1e293b", borderRadius: 10, padding: "0.9rem 1rem", marginBottom: "0.8rem", borderLeft: `4px solid ${week.color}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
            <div>
              <h2 style={{ margin: 0, fontSize: "1.1rem", color: "#fff" }}>Woche {week.week}: {week.theme}</h2>
              <p style={{ margin: 0, color: "#94a3b8", fontSize: "0.82rem" }}>Schwerpunkt: {week.focus}</p>
            </div>
            <div style={{ display: "flex", gap: "0.35rem" }}>
              {week.sessions.map((s, i) => (
                <button key={i} onClick={() => { setActiveSession(i); setExpandedPhase(null); setOpenBoards(new Set()); }}
                  style={{ padding: "0.35rem 0.7rem", borderRadius: 7, border: `2px solid ${activeSession === i ? week.color : "#334155"}`, background: activeSession === i ? week.color + "22" : "#0f172a", color: activeSession === i ? week.color : "#64748b", fontWeight: 700, fontSize: "0.78rem", cursor: "pointer" }}>
                  {s.icon} {s.day}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Session */}
        <div style={{ background: "#1e293b", borderRadius: 12, overflow: "hidden", marginBottom: "1.2rem", border: "1px solid #334155" }}>
          <div style={{ background: `linear-gradient(90deg,${week.color}22,transparent)`, padding: "0.9rem 1rem", borderBottom: "1px solid #334155", display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ fontSize: "1.6rem" }}>{session.icon}</span>
            <div>
              <h3 style={{ margin: 0, fontSize: "1rem", color: "#fff" }}>{session.day}: {session.title}</h3>
              <span style={{ fontSize: "0.78rem", color: week.color, fontWeight: 600 }}>⏱ {session.duration}</span>
            </div>
          </div>

          {session.phases.map((phase, pi) => (
            <div key={pi} style={{ borderBottom: pi < session.phases.length - 1 ? "1px solid #334155" : "none" }}>
              <button onClick={() => setExpandedPhase(expandedPhase === pi ? null : pi)}
                style={{ width: "100%", textAlign: "left", padding: "0.85rem 1rem", background: expandedPhase === pi ? "#0f172a" : "transparent", border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#f1f5f9" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
                  <span style={{ fontSize: "0.95rem", fontWeight: 700 }}>{phase.name}</span>
                  <span style={{ padding: "0.15rem 0.55rem", borderRadius: 20, fontSize: "0.68rem", fontWeight: 700, background: phase.tagColor + "22", color: phase.tagColor, border: `1px solid ${phase.tagColor}44` }}>{phase.tag}</span>
                </div>
                <span style={{ color: "#64748b" }}>{expandedPhase === pi ? "▲" : "▼"}</span>
              </button>

              {expandedPhase === pi && (
                <div style={{ padding: "0 1rem 0.9rem" }}>
                  {phase.exercises.map((ex, ei) => {
                    const boardKey = `${activeWeek}-${activeSession}-${pi}-${ei}`;
                    const BoardComp = ex.board ? BOARDS[ex.board] : null;
                    return (
                      <div key={ei} style={{ background: "#0f172a", borderRadius: 8, padding: "0.85rem", marginBottom: "0.5rem", border: "1px solid #1e293b", borderLeft: ex.athletic ? "3px solid #f59e0b" : "3px solid #3b82f6" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.35rem" }}>
                          <span style={{ fontWeight: 700, color: "#fff", fontSize: "0.92rem" }}>{ex.name}</span>
                          <div style={{ display: "flex", gap: "0.35rem", alignItems: "center", flexShrink: 0, marginLeft: "0.5rem" }}>
                            {ex.athletic && <span style={{ padding: "0.12rem 0.45rem", borderRadius: 20, fontSize: "0.62rem", fontWeight: 700, background: "#f59e0b22", color: "#f59e0b", border: "1px solid #f59e0b44" }}>⚡ Athletik</span>}
                            {ex.board && <span style={{ padding: "0.12rem 0.45rem", borderRadius: 20, fontSize: "0.62rem", fontWeight: 700, background: "#22c55e22", color: "#22c55e", border: "1px solid #22c55e44" }}>📋 Board</span>}
                            <span style={{ color: "#64748b", fontSize: "0.78rem", fontWeight: 600 }}>⏱ {ex.duration}</span>
                          </div>
                        </div>
                        <p style={{ margin: "0 0 0.35rem", color: "#cbd5e1", fontSize: "0.83rem", lineHeight: 1.5 }}>{ex.desc}</p>
                        {ex.tip && <p style={{ margin: "0 0 0.4rem", color: "#94a3b8", fontSize: "0.75rem", fontStyle: "italic", background: "#1e293b", borderRadius: 4, padding: "0.28rem 0.5rem" }}>{ex.tip}</p>}
                        {BoardComp && (
                          <button onClick={() => toggleBoard(boardKey)}
                            style={{ marginTop: "0.3rem", padding: "0.3rem 0.75rem", borderRadius: 6, border: "1px solid #22c55e55", background: openBoards.has(boardKey) ? "#22c55e22" : "transparent", color: "#22c55e", fontSize: "0.75rem", fontWeight: 700, cursor: "pointer", width: "100%", textAlign: "left" }}>
                            {openBoards.has(boardKey) ? "📋 Taktikboard schließen ▲" : "📋 Taktikboard anzeigen ▼"}
                          </button>
                        )}
                        {BoardComp && openBoards.has(boardKey) && <BoardComp />}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "1.2rem", padding: "0.75rem", background: "#1e293b", borderRadius: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <div style={{ width: 12, height: 12, borderRadius: 2, background: "#f59e0b" }} />
            <span style={{ color: "#94a3b8", fontSize: "0.78rem" }}>⚡ Athletik/Laufbereitschaft</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <div style={{ width: 12, height: 12, borderRadius: 2, background: "#3b82f6" }} />
            <span style={{ color: "#94a3b8", fontSize: "0.78rem" }}>Technik/Spielform</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <div style={{ width: 12, height: 12, borderRadius: 2, background: "#22c55e" }} />
            <span style={{ color: "#94a3b8", fontSize: "0.78rem" }}>📋 Taktikboard verfügbar</span>
          </div>
          <span style={{ color: "#64748b", fontSize: "0.78rem" }}>→ Phasen antippen zum Aufklappen</span>
        </div>

        {/* Weekend advice */}
        <div style={{ background: "#1e293b", borderRadius: 12, padding: "1rem", marginBottom: "1.8rem", border: "1px solid #22c55e44" }}>
          <h3 style={{ margin: "0 0 0.75rem", color: "#22c55e", fontSize: "0.95rem" }}>🏆 Wochenende: Match-Tag</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: "0.7rem" }}>
            {[
              { icon: "🗣️", title: "Pre-Game", desc: "Kurze Ansprache (max. 3 Min). Schlachtruf. Spaß betonen!" },
              { icon: "⚽", title: "Während Match", desc: "Positive Zurufe. Fehler = Lernchance. Nie schimpfen!" },
              { icon: "🤝", title: "Post-Game", desc: "Jedes Kind einzeln loben. Ergebnis ist NICHT das Wichtigste." },
            ].map((item, i) => (
              <div key={i} style={{ background: "#0f172a", borderRadius: 8, padding: "0.75rem" }}>
                <div style={{ fontSize: "1.3rem", marginBottom: "0.25rem" }}>{item.icon}</div>
                <div style={{ fontWeight: 700, color: "#fff", fontSize: "0.85rem", marginBottom: "0.15rem" }}>{item.title}</div>
                <div style={{ color: "#94a3b8", fontSize: "0.78rem" }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Sources */}
        <div style={{ borderTop: "1px solid #334155", paddingTop: "0.8rem", paddingBottom: "1.8rem" }}>
          <p style={{ color: "#475569", fontSize: "0.72rem", margin: 0 }}>
            📚 Quellen: DFB Trainingsphilosophie Deutschland 2024 · FIFA Play-Practice-Play Methodik · UEFA Grassroots Standards · U.S. Soccer Player Development Framework (U9-U10) · FA Grassroots Guidelines 2024/25
          </p>
        </div>
      </div>
    </div>
  );
}
