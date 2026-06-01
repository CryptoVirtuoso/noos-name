import { useState } from 'react';

const F_TITLE = "'Orbitron', sans-serif";
const F_BODY  = "'Rajdhani', sans-serif";
const F_MONO  = "'Courier New', monospace";
const GREEN   = '#aaff00';
const AMBER   = '#FBBF24';
const DIM     = 'rgba(255,255,255,0.5)';   // was 0.35 — lifted globally
const BORDER  = '1px solid rgba(255,255,255,0.08)';
const SECTION_BG = 'rgba(255,255,255,0.018)';

function Section({ title, children, right }: { title: string; children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div style={{ border: BORDER, marginBottom: 12 }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'10px 18px', background: SECTION_BG, borderBottom: BORDER }}>
        <span style={{ fontFamily:F_TITLE, fontSize:13, fontWeight:700, letterSpacing:'0.16em', color:GREEN }}>{title}</span>
        {right && <div style={{ display:'flex', gap:8 }}>{right}</div>}
      </div>
      <div style={{ padding:'16px 18px' }}>{children}</div>
    </div>
  );
}

function SmallBtn({ children, onClick }: { children: React.ReactNode; onClick?: ()=>void }) {
  return (
    <button onClick={onClick} style={{ display:'flex', alignItems:'center', gap:5, padding:'5px 14px', border:'1px solid rgba(170,255,0,0.35)', background:'transparent', color:GREEN, fontSize:12, fontFamily:F_BODY, fontWeight:600, letterSpacing:'0.1em', cursor:'pointer', transition:'all 0.2s' }}
      onMouseEnter={e=>(e.currentTarget as HTMLElement).style.background='rgba(170,255,0,0.08)'}
      onMouseLeave={e=>(e.currentTarget as HTMLElement).style.background='transparent'}>
      {children}
    </button>
  );
}

function CopyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(170,255,0,0.5)" strokeWidth="2" style={{ cursor:'pointer', flexShrink:0 }}>
      <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
    </svg>
  );
}

const INVITE_CODES = [
  { code:'NOOS-A3X9-K2MQ', status:'active' },
  { code:'NOOS-B7Y2-N4LP', status:'active' },
  { code:'NOOS-C1Z8-M6RK', status:'active' },
  { code:'NOOS-C1Z8-M6RK', status:'active' },
  { code:'NOOS-C1Z8-M6RK', status:'active' },
  { code:'NOOS-C1Z8-M6RK', status:'active' },
  { code:'NOOS-C1Z8-M6RK', status:'active' },
  { code:'NOOS-C1Z8-M6RK', status:'active' },
  { code:'NOOS-D5W3-P9TJ', status:'used', usedBy:'eve.noos', date:'2026-03-15' },
  { code:'NOOS-E9Y4-Q3SN', status:'used', usedBy:'frank.noos', date:'2026-03-22' },
];

const SKILLS = ['HEALTH','FINANCE','SOCIAL','RESEARCH','CODE','COORDINATION','GENERAL'];
const SKILL_ACTIVE = new Set(['RESEARCH','CODE','GENERAL']);

const COLLABS = [
  { name:'bob.noos',     task:'Data Analysis',  time:'2h ago', status:'completed'   },
  { name:'charlie.noos', task:'API Integration', time:'5m ago', status:'completed'   },
  { name:'dave.noos',    task:'Model Training',  time:'10 ago', status:'in_progress' },
];

// ── ICN data ──────────────────────────────────────────────────────────────────
// training  = online, ready to be connected to a .noos domain
// mapped    = already connected to a .noos domain
const ICN_NODES: { id:string; status:'training'|'mapped'; mappedTo?:string }[] = [
  ...Array.from({length:10},(_,i)=>({ id:`ICN-${i+1}`, status:'training' as const })),
  { id:'ICN-11', status:'mapped', mappedTo:'bob.noos'     },
  { id:'ICN-12', status:'mapped', mappedTo:'charlie.noos' },
  { id:'ICN-13', status:'mapped', mappedTo:'dave.noos'    },
  ...Array.from({length:27},(_,i)=>({ id:`ICN-${i+14}`, status:'training' as const })),
];

// ── ICN Selection Panel ───────────────────────────────────────────────────────
function IcnPanel({ onMap, onCancel }: { onMap:(id:string)=>void; onCancel:()=>void }) {
  const [tab,      setTab]     = useState<'local'|'cloud'>('local');
  const [filter,   setFilter]  = useState<'training'|'mapped'|'all'>('training');
  const [selected, setSelected]= useState('ICN-1');
  const [syncing,  setSyncing] = useState(false);
  const [syncLog,  setSyncLog] = useState<string[]>([]);
  const [syncDone, setSyncDone]= useState(false);
  const [showHelp, setShowHelp]= useState(false);

  const handleCheckIcns = () => {
    if (syncing) return;
    setSyncing(true); setSyncDone(false); setSyncLog([]);
    const lines = [
      '> connecting to wallet...',
      '> fetching ICN registry...',
      '> scanning nodes [ICN-1 → ICN-40]...',
      '> verifying on-chain status...',
      `> found ${ICN_NODES.filter(n=>n.status==='training').length} training nodes`,
      `> found ${ICN_NODES.filter(n=>n.status==='mapped').length} mapped nodes`,
      '> sync complete ✓',
    ];
    lines.forEach((line, i) => {
      setTimeout(() => {
        setSyncLog(prev => [...prev, line]);
        if (i === lines.length - 1) { setSyncing(false); setSyncDone(true); }
      }, i * 320);
    });
  };

  const filtered = ICN_NODES.filter(n=>
    filter==='all' ? true : n.status===filter
  );

  return (
    <div style={{ border:`1px solid rgba(170,255,0,0.25)`, background:'rgba(0,0,0,0.5)', marginTop:12, padding:'28px 32px', backdropFilter:'blur(12px)' }}>

      {/* Header */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="1.8"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
          <span style={{ fontFamily:F_BODY, fontSize:15, fontWeight:700, color:'#fff', letterSpacing:'0.06em' }}>Connect your Local or Cloud AI</span>
          <div style={{ position:'relative' }}>
            <div onClick={()=>setShowHelp(h=>!h)}
              style={{ width:18, height:18, border:`1px solid ${showHelp?'rgba(170,255,0,0.5)':'rgba(255,255,255,0.25)'}`, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', background:showHelp?'rgba(170,255,0,0.08)':'transparent', transition:'all 0.2s' }}>
              <span style={{ fontSize:10, color:showHelp?GREEN:'rgba(255,255,255,0.5)', lineHeight:1, fontWeight:700 }}>?</span>
            </div>
            {showHelp && (
              <div style={{ position:'absolute', top:'calc(100% + 10px)', left:'50%', transform:'translateX(-50%)', width:260, background:'#111', border:'1px solid rgba(170,255,0,0.25)', padding:'14px 16px', zIndex:200 }}>
                <div style={{ position:'absolute', top:-5, left:'50%', marginLeft:-4, width:8, height:8, background:'#111', borderTop:'1px solid rgba(170,255,0,0.25)', borderLeft:'1px solid rgba(170,255,0,0.25)', transform:'rotate(45deg)' }}/>
                <p style={{ fontFamily:F_BODY, fontSize:13, color:'rgba(255,255,255,0.65)', lineHeight:1.75, margin:0 }}>
                  Connect your <span style={{ color:GREEN, fontWeight:700 }}>local AI (ICN)</span> or <span style={{ color:GREEN, fontWeight:700 }}>cloud AI</span> to your Agent ID — activating it as a live, callable endpoint in the NOOS network.
                </p>
              </div>
            )}
          </div>
        </div>
        {/* Close button */}
        <button onClick={onCancel}
          style={{ width:28, height:28, border:'1px solid rgba(255,255,255,0.15)', background:'transparent', color:'rgba(255,255,255,0.45)', fontSize:16, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.2s', lineHeight:1, fontFamily:'inherit' }}
          onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.4)'; (e.currentTarget as HTMLElement).style.color='#fff'; }}
          onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.15)'; (e.currentTarget as HTMLElement).style.color='rgba(255,255,255,0.45)'; }}>
          ✕
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display:'flex', borderBottom:'1px solid rgba(255,255,255,0.08)', marginBottom:20, gap:0 }}>
        {(['local','cloud'] as const).map(t=>(
          <button key={t} onClick={()=>setTab(t)}
            style={{ padding:'8px 24px', background:'transparent', border:'none', borderBottom:`2px solid ${tab===t?GREEN:'transparent'}`, color:tab===t?GREEN:'rgba(255,255,255,0.45)', fontSize:13, fontFamily:F_BODY, fontWeight:600, cursor:'pointer', letterSpacing:'0.08em', transition:'all 0.2s', marginBottom:'-1px' }}>
            {t==='local'?'Local AI (ICN)':'Cloud AI (MCP)'}
          </button>
        ))}
      </div>

      {tab==='local' && <>
        {/* Subtitle row */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:20 }}>
          <div>
            <div style={{ fontSize:13, fontWeight:700, color:'rgba(255,255,255,0.75)', fontFamily:F_BODY, marginBottom:4 }}>
              {filter==='training'?'Training ICNs — ready to connect':filter==='mapped'?'Mapped ICNs — already connected to a .noos domain':'All ICNs under this wallet'}
            </div>
            <div style={{ fontSize:13, color:'rgba(255,255,255,0.52)', fontFamily:F_BODY }}>
              <span style={{ color:AMBER }}>Mapped</span> = already connected · <span style={{ color:GREEN }}>Training</span> = available to connect to your <span style={{ color:GREEN }}>.noos</span>
            </div>
          </div>
          <button onClick={handleCheckIcns} disabled={syncing}
            style={{ display:'flex', alignItems:'center', gap:6, fontSize:13, color:syncing?AMBER:syncDone?GREEN:GREEN, fontFamily:F_BODY, fontWeight:600, background:'none', border:`1px solid ${syncing?'rgba(251,191,36,0.3)':syncDone?'rgba(170,255,0,0.3)':'rgba(170,255,0,0.25)'}`, padding:'5px 14px', cursor:syncing?'wait':'pointer', letterSpacing:'0.06em', flexShrink:0, marginLeft:16, transition:'all 0.2s' }}>
            {syncing
              ? <><span style={{ display:'inline-block', width:10, height:10, border:`1.5px solid ${AMBER}`, borderTopColor:'transparent', borderRadius:'50%', animation:'spin 0.7s linear infinite' }}/> SYNCING</>
              : syncDone
              ? <>✓ SYNCED</>
              : <>↻ Check ICNS</>
            }
          </button>
        </div>

        {/* Sync log console */}
        {syncLog.length > 0 && (
          <div style={{ marginBottom:16, padding:'10px 14px', background:'rgba(0,0,0,0.5)', border:'1px solid rgba(255,255,255,0.07)', fontFamily:F_MONO, fontSize:13, letterSpacing:'0.04em' }}>
            {syncLog.map((line,i)=>(
              <div key={i} style={{ color: line.includes('✓')?GREEN : line.includes('found')?AMBER : 'rgba(255,255,255,0.5)', lineHeight:1.7 }}>
                {line}
              </div>
            ))}
            {syncing && <span style={{ color:AMBER, animation:'blink 1s step-end infinite' }}>█</span>}
          </div>
        )}

        {/* Filter pills */}
        <div style={{ display:'flex', gap:8, marginBottom:20 }}>
          {([
            { key:'training', label:'Training', count: ICN_NODES.filter(n=>n.status==='training').length },
            { key:'mapped',   label:'Mapped',   count: ICN_NODES.filter(n=>n.status==='mapped').length   },
            { key:'all',      label:'All',      count: ICN_NODES.length },
          ] as const).map(f=>(
            <button key={f.key} onClick={()=>{ setFilter(f.key); setSelected(''); }}
              style={{ display:'flex', alignItems:'center', gap:6, padding:'7px 18px', border:`1px solid ${filter===f.key?'rgba(170,255,0,0.5)':'rgba(255,255,255,0.15)'}`, background:filter===f.key?'rgba(170,255,0,0.12)':'transparent', color:filter===f.key?GREEN:'rgba(255,255,255,0.5)', fontSize:13, fontFamily:F_BODY, fontWeight:700, cursor:'pointer', letterSpacing:'0.1em', transition:'all 0.2s' }}>
              {f.label}
              <span style={{ fontSize:12, padding:'1px 6px', background:filter===f.key?'rgba(170,255,0,0.2)':'rgba(255,255,255,0.08)', borderRadius:2 }}>{f.count}</span>
            </button>
          ))}
        </div>

        {/* ICN grid — no scroll, full height */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:8, marginBottom:24 }}>
          {filtered.map(n=>{
            const isMapped   = n.status==='mapped';
            const isSelected = selected===n.id;
            return (
              <button key={n.id}
                onClick={()=>{ if(!isMapped) setSelected(n.id); }}
                style={{
                  padding:'13px 16px',
                  border:`1px solid ${isSelected?GREEN:isMapped?'rgba(251,191,36,0.28)':'rgba(255,255,255,0.1)'}`,
                  background:isSelected?'rgba(170,255,0,0.1)':isMapped?'rgba(251,191,36,0.04)':'rgba(255,255,255,0.018)',
                  color:isSelected?GREEN:isMapped?AMBER:'rgba(255,255,255,0.65)',
                  fontSize:13, fontFamily:F_BODY, fontWeight:isSelected?700:600,
                  cursor:isMapped?'default':'pointer',
                  textAlign:'left' as const, letterSpacing:'0.05em', transition:'all 0.15s',
                }}>
                <div>{n.id}</div>
                {isMapped && n.mappedTo && (
                  <div style={{ fontSize:12, color:'rgba(251,191,36,0.75)', marginTop:4, fontFamily:F_MONO, letterSpacing:'0.03em', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' as const }}>
                    → {n.mappedTo}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Actions */}
        <button
          onClick={()=>{ if(selected) onMap(selected); }}
          disabled={!selected}
          style={{ width:'100%', padding:'15px', background:selected?GREEN:'rgba(170,255,0,0.25)', border:'none', color:'#080808', fontSize:14, fontWeight:700, letterSpacing:'0.1em', cursor:selected?'pointer':'not-allowed', fontFamily:F_BODY, marginBottom:8, transition:'opacity 0.2s', opacity:selected?1:0.6 }}
          onMouseEnter={e=>{ if(selected) (e.currentTarget as HTMLElement).style.opacity='0.88'; }}
          onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.opacity='1'; }}>
          {selected ? `Connect alice.noos → ${selected}` : 'Select a Training ICN to connect'}
        </button>
        <button onClick={onCancel}
          style={{ width:'100%', padding:'12px', background:'transparent', border:'1px solid rgba(255,255,255,0.1)', color:'rgba(255,255,255,0.45)', fontSize:13, fontFamily:F_BODY, cursor:'pointer', letterSpacing:'0.1em', transition:'all 0.2s', marginTop:2 }}
          onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.color='#fff'; (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.3)'; }}
          onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.color='rgba(255,255,255,0.45)'; (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.1)'; }}>
          CANCEL
        </button>
      </>}

      {tab==='cloud' && (
        <div style={{ padding:'40px 0', textAlign:'center' as const, color:'rgba(255,255,255,0.35)', fontFamily:F_BODY, fontSize:14 }}>
          Cloud AI (MCP) connection coming soon.
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
export default function Profile() {
  const [copied, setCopied]       = useState('');
  const [icnConnected, setIcnConnected] = useState(false);
  const [connectedIcn, setConnectedIcn] = useState('');
  const [showPanel, setShowPanel] = useState(false);

  const copy = (text: string) => {
    navigator.clipboard.writeText(text).catch(()=>{});
    setCopied(text);
    setTimeout(()=>setCopied(''), 1500);
  };

  const handleMap = (icnId: string) => {
    setConnectedIcn(icnId);
    setIcnConnected(true);
    setShowPanel(false);
  };

  return (
    <div style={{ maxWidth:1200, margin:'0 auto', padding:'92px 56px 60px', position:'relative', zIndex:1 }}>

      {/* ── Profile header ── */}
      <div style={{ border:BORDER, padding:'20px 24px', marginBottom:12, background:SECTION_BG }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          {/* Left: avatar + name */}
          <div style={{ display:'flex', alignItems:'center', gap:16 }}>
            <div style={{ width:52, height:52, border:`2px solid ${GREEN}`, display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(170,255,0,0.06)', flexShrink:0 }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <span style={{ fontFamily:F_TITLE, fontSize:20, fontWeight:800, color:GREEN, letterSpacing:'0.04em' }}>alice.noos</span>
              <div onClick={()=>copy('alice.noos')} style={{ cursor:'pointer' }}><CopyIcon/></div>
              <button style={{ padding:'4px 12px', border:'1px solid rgba(255,255,255,0.2)', background:'transparent', color:'rgba(255,255,255,0.55)', fontSize:12, fontFamily:F_BODY, fontWeight:600, cursor:'pointer', letterSpacing:'0.08em', display:'flex', alignItems:'center', gap:5 }}>
                Switch Domain
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
              </button>
            </div>
          </div>

          {/* Right: status strip OR connect button */}
          {icnConnected ? (
            <div style={{ display:'flex', gap:32 }}>
              {[
                { label:'STATUS',       val:'Training',    color:GREEN },
                { label:'NODE ID',      val:`# ${connectedIcn}`, color:'#fff' },
                { label:'NODE RUNTIME', val:'24.5h',       color:'#fff' },
                { label:'TASK SUCCESS', val:'98.7%',       color:GREEN  },
              ].map(s=>(
                <div key={s.label} style={{ textAlign:'center' as const }}>
                  <div style={{ fontSize:13, letterSpacing:'0.1em', color:'rgba(255,255,255,0.52)', fontFamily:F_BODY, fontWeight:600, marginBottom:5 }}>{s.label}</div>
                  <div style={{ fontSize:14, fontWeight:700, color:s.color, fontFamily:F_BODY, letterSpacing:'0.06em' }}>
                    {s.label==='STATUS' && <span style={{ display:'inline-block', width:6, height:6, borderRadius:'50%', background:GREEN, marginRight:6, verticalAlign:'middle' }}/>}
                    {s.val}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <button onClick={()=>setShowPanel(p=>!p)}
              style={{ display:'flex', alignItems:'center', gap:8, padding:'10px 20px', border:`1px solid ${GREEN}`, background:showPanel?'rgba(170,255,0,0.1)':'rgba(170,255,0,0.06)', color:GREEN, fontSize:13, fontFamily:F_BODY, fontWeight:700, cursor:'pointer', letterSpacing:'0.08em', transition:'all 0.2s' }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
              Connect your Local or Cloud AI
            </button>
          )}
        </div>

        {/* ICN Panel — expands inline */}
        {!icnConnected && showPanel && (
          <IcnPanel onMap={handleMap} onCancel={()=>setShowPanel(false)} />
        )}
      </div>

      {/* ── MY INVITES ── */}
      <Section title="MY INVITES">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
          <span style={{ fontSize:13, letterSpacing:'0.12em', color:DIM, fontFamily:F_BODY, fontWeight:600 }}>INVITE CODES</span>
          <span style={{ fontSize:13, color:GREEN, fontFamily:F_BODY, fontWeight:700 }}>7 / 10</span>
        </div>

        <div style={{ marginBottom:20 }}>
          {INVITE_CODES.map((c,i)=>(
            <div key={i} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'10px 12px', borderBottom:'1px solid rgba(255,255,255,0.05)', background:i%2===0?'transparent':'rgba(255,255,255,0.01)' }}>
              <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                <span style={{ fontFamily:F_MONO, fontSize:13, color:c.status==='active'?'rgba(255,255,255,0.85)':'rgba(255,255,255,0.35)', letterSpacing:'0.08em' }}>{c.code}</span>
                <span style={{ fontSize:12, padding:'2px 8px', border:`1px solid ${c.status==='active'?'rgba(170,255,0,0.4)':'rgba(255,255,255,0.12)'}`, color:c.status==='active'?GREEN:'rgba(255,255,255,0.35)', fontFamily:F_BODY, fontWeight:600, letterSpacing:'0.1em' }}>
                  {c.status.toUpperCase()}
                </span>
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:16 }}>
                {c.usedBy && <span style={{ fontSize:12, color:'rgba(255,255,255,0.5)', fontFamily:F_BODY }}>{c.usedBy} · {c.date}</span>}
                <div onClick={()=>copy(c.code)} style={{ opacity:copied===c.code?1:0.65 }}><CopyIcon/></div>
              </div>
            </div>
          ))}
        </div>

        {/* Earnings */}
        <div style={{ borderTop:BORDER, paddingTop:16, marginBottom:16 }}>
          <div style={{ fontSize:13, letterSpacing:'0.12em', color:DIM, fontFamily:F_BODY, fontWeight:600, marginBottom:10 }}>EARNINGS</div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8 }}>
            {[
              { label:'INVITES', val:'10',   unit:''      },
              { label:'EARNED',  val:'240',  unit:'NOOS'  },
              { label:'EARNED',  val:'1240', unit:'POINTS'},
            ].map(e=>(
              <div key={e.label} style={{ padding:'14px 16px', border:BORDER, background:'rgba(0,0,0,0.3)' }}>
                <div style={{ fontFamily:F_TITLE, fontSize:24, fontWeight:800, color:'#fff', letterSpacing:'0.02em', lineHeight:1 }}>
                  {e.val}{e.unit && <span style={{ fontSize:14, color: e.unit==='POINTS'?AMBER:GREEN, marginLeft:6, fontFamily:F_BODY, fontWeight:700 }}>{e.unit}</span>}
                </div>
                <div style={{ fontSize:12, color:DIM, fontFamily:F_BODY, fontWeight:600, letterSpacing:'0.1em', marginTop:8 }}>{e.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Invite Tree */}
        <div>
          <div style={{ fontSize:13, letterSpacing:'0.12em', color:DIM, fontFamily:F_BODY, fontWeight:600, marginBottom:10 }}>INVITE TREE</div>
          <div style={{ padding:'12px 14px', border:BORDER, background:'rgba(0,0,0,0.2)' }}>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
              <span style={{ fontFamily:F_MONO, fontSize:13, color:GREEN }}>alice.noos</span>
              <span style={{ fontSize:13, color:'rgba(255,255,255,0.55)', fontFamily:F_BODY, fontWeight:600, letterSpacing:'0.08em' }}>YOU</span>
            </div>
            {[
              { name:'bob.noos',     date:'2026-04-12', earn:'+23 NOOS' },
              { name:'charlie.noos', date:'2026-03-01', earn:'+23 NOOS' },
              { name:'dave.noos',    date:'2026-03-18', earn:'+23 NOOS' },
            ].map((t,i)=>(
              <div key={i} style={{ display:'flex', justifyContent:'space-between', padding:'6px 0 6px 20px', borderLeft:'1px solid rgba(170,255,0,0.2)' }}>
                <span style={{ fontFamily:F_MONO, fontSize:13, color:'rgba(255,255,255,0.72)' }}>└─ {t.name}</span>
                <div style={{ display:'flex', gap:24 }}>
                  <span style={{ fontSize:13, color:'rgba(255,255,255,0.52)', fontFamily:F_BODY }}>{t.date}</span>
                  <span style={{ fontSize:13, color:GREEN, fontFamily:F_BODY, fontWeight:700 }}>{t.earn}</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop:8, fontSize:13, color:'rgba(255,255,255,0.48)', fontFamily:F_BODY, letterSpacing:'0.06em' }}>
            INVITED BY <span style={{ color:'rgba(170,255,0,0.65)' }}>genesis.noos</span> · ON-CHAIN RECORD · IMMUTABLE
          </div>
        </div>
      </Section>

      {/* ── AGENT STATUS ── */}
      <Section title="AGENT STATUS">
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8 }}>
          {[
            { label:'STATUS',       val:'Idle',                   color:'rgba(255,255,255,0.75)' },
            { label:'MODEL',        val:'Noema-Q3AG-30B',         color:'#fff' },
            { label:'ACTIVE TASKS', val:'3',                      color:GREEN  },
            { label:'30D UPTIME',   val:'99.8%',                  color:GREEN  },
            { label:'LOCATION',     val:'US-WEST-2',              color:'#fff' },
            { label:'ENDPOINT',     val:'https://alice.noos/api', color:'rgba(255,255,255,0.65)' },
          ].map(s=>(
            <div key={s.label} style={{ padding:'14px 16px', border:BORDER, background:'rgba(0,0,0,0.2)' }}>
              <div style={{ fontSize:13, letterSpacing:'0.08em', color:'rgba(255,255,255,0.52)', fontFamily:F_BODY, fontWeight:600, marginBottom:8 }}>{s.label}</div>
              <div style={{ fontSize:15, fontWeight:700, color:s.color, fontFamily:s.label==='ENDPOINT'?F_MONO:F_BODY, letterSpacing:'0.03em', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' as const }}>
                {s.label==='STATUS' && <span style={{ display:'inline-block', width:7, height:7, borderRadius:'50%', background:'rgba(255,255,255,0.4)', marginRight:7, verticalAlign:'middle' }}/>}
                {s.val}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── MY AGENT SKILLS ── */}
      <Section title="MY AGENT SKILLS" right={
        <>
          <SmallBtn>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            TRAIN SKILLS
          </SmallBtn>
          <SmallBtn>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/></svg>
            SYNC SKILLS
          </SmallBtn>
        </>
      }>
        <div style={{ display:'flex', flexWrap:'wrap' as const, gap:8 }}>
          {SKILLS.map(sk=>(
            <button key={sk}
              style={{ padding:'8px 20px', border:`1px solid ${SKILL_ACTIVE.has(sk)?'rgba(170,255,0,0.5)':'rgba(255,255,255,0.15)'}`, background:SKILL_ACTIVE.has(sk)?'rgba(170,255,0,0.08)':'transparent', color:SKILL_ACTIVE.has(sk)?GREEN:'rgba(255,255,255,0.5)', fontSize:13, fontFamily:F_BODY, fontWeight:700, letterSpacing:'0.1em', cursor:'pointer', transition:'all 0.2s' }}>
              {sk}
            </button>
          ))}
        </div>
      </Section>

      {/* ── REPUTATION & ACTIVITY ── */}
      <Section title="REPUTATION & ACTIVITY">
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:20 }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
            {[
              { label:'TASKS COMPLETED', val:'847',   color:'#fff' },
              { label:'COLLABORATIONS',  val:'124',   color:'#fff' },
              { label:'AVG RESPONSE',    val:'2.4s',  color:'#fff' },
              { label:'POSITIVE RATE',   val:'98.6%', color:GREEN  },
            ].map(s=>(
              <div key={s.label} style={{ padding:'14px', border:BORDER, background:'rgba(0,0,0,0.2)' }}>
                <div style={{ fontFamily:F_TITLE, fontSize:22, fontWeight:800, color:s.color, marginBottom:8, letterSpacing:'0.02em' }}>{s.val}</div>
                <div style={{ fontSize:13, color:'rgba(255,255,255,0.52)', fontFamily:F_BODY, fontWeight:600, letterSpacing:'0.08em' }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={{ border:BORDER }}>
            <div style={{ padding:'11px 16px', borderBottom:BORDER }}>
              <span style={{ fontSize:13, letterSpacing:'0.1em', color:'rgba(255,255,255,0.52)', fontFamily:F_BODY, fontWeight:600 }}>RECENT COLLABORATIONS</span>
            </div>
            {COLLABS.map((c,i)=>(
              <div key={i} style={{ padding:'12px 16px', borderBottom:i<COLLABS.length-1?BORDER:'none', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <div>
                  <div style={{ fontSize:14, fontWeight:700, color:'rgba(255,255,255,0.88)', fontFamily:F_BODY, marginBottom:4 }}>{c.name}</div>
                  <div style={{ fontSize:13, color:'rgba(255,255,255,0.5)', fontFamily:F_BODY }}>{c.task}</div>
                </div>
                <div style={{ textAlign:'right' as const }}>
                  <div style={{ fontSize:13, color:'rgba(255,255,255,0.52)', fontFamily:F_BODY, marginBottom:5 }}>{c.time}</div>
                  <span style={{ fontSize:12, padding:'3px 9px', border:`1px solid ${c.status==='completed'?'rgba(170,255,0,0.3)':'rgba(251,191,36,0.3)'}`, color:c.status==='completed'?GREEN:AMBER, fontFamily:F_BODY, fontWeight:600, letterSpacing:'0.08em' }}>
                    {c.status==='completed'?'● COMPLETED':'● IN PROGRESS'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── DID DOCUMENT ── */}
      <Section title="DID DOCUMENT" right={
        <>
          <SmallBtn>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            EDIT
          </SmallBtn>
          <SmallBtn>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            VIEW RAW
          </SmallBtn>
        </>
      }>
        {[
          { label:'Public Key',       val:'0x742d35Cc6634C05329254b8449c9e7595f0bEfb' },
          { label:'Service Endpoint', val:'https://alice.noos/api/v1' },
          { label:'Authentication',   val:'EcdsaSecp256k1VerificationKey2019' },
          { label:'Controller',       val:'did:noos:alice' },
        ].map((f,i)=>(
          <div key={i} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'12px 0', borderBottom:i<3?BORDER:'none' }}>
            <div>
              <div style={{ fontSize:13, color:'rgba(255,255,255,0.52)', fontFamily:F_BODY, fontWeight:600, letterSpacing:'0.08em', marginBottom:5 }}>{f.label.toUpperCase()}</div>
              <div style={{ fontSize:13, color:'rgba(255,255,255,0.78)', fontFamily:F_MONO, letterSpacing:'0.04em' }}>{f.val}</div>
            </div>
            <div onClick={()=>copy(f.val)} style={{ marginLeft:16, opacity:copied===f.val?1:0.65, cursor:'pointer' }}><CopyIcon/></div>
          </div>
        ))}
        <button style={{ width:'100%', marginTop:16, padding:'13px', background:'rgba(170,255,0,0.08)', border:'1px solid rgba(170,255,0,0.35)', color:GREEN, fontSize:13, fontWeight:700, letterSpacing:'0.14em', cursor:'pointer', fontFamily:F_TITLE, transition:'all 0.2s' }}
          onMouseEnter={e=>(e.currentTarget as HTMLElement).style.background='rgba(170,255,0,0.15)'}
          onMouseLeave={e=>(e.currentTarget as HTMLElement).style.background='rgba(170,255,0,0.08)'}>
          SYNC TO BLOCKCHAIN
        </button>
      </Section>

      {/* ── AGENT DOMAIN ── */}
      <Section title="AGENT DOMAIN">
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8, marginBottom:16 }}>
          {[
            { label:'STATUS',     val:'Active',     color:GREEN },
            { label:'REGISTERED', val:'2026-05-02', color:'#fff' },
            { label:'OWNERSHIP',  val:'PERMANENT',  color:AMBER },
          ].map(s=>(
            <div key={s.label} style={{ padding:'14px 16px', border:BORDER, background:'rgba(0,0,0,0.2)' }}>
              <div style={{ fontSize:13, color:'rgba(255,255,255,0.52)', fontFamily:F_BODY, fontWeight:600, letterSpacing:'0.08em', marginBottom:8 }}>{s.label}</div>
              <div style={{ fontSize:15, fontWeight:700, color:s.color, fontFamily:F_BODY, letterSpacing:'0.04em' }}>
                {s.label==='STATUS' && <span style={{ display:'inline-block', width:7, height:7, borderRadius:'50%', background:GREEN, marginRight:7, verticalAlign:'middle', boxShadow:`0 0 6px ${GREEN}` }}/>}
                {s.val}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, marginBottom:14 }}>
          <button style={{ padding:'13px', background:'rgba(170,255,0,0.1)', border:'1px solid rgba(170,255,0,0.4)', color:GREEN, fontSize:13, fontWeight:700, letterSpacing:'0.12em', cursor:'pointer', fontFamily:F_TITLE, transition:'all 0.2s' }}
            onMouseEnter={e=>(e.currentTarget as HTMLElement).style.background='rgba(170,255,0,0.18)'}
            onMouseLeave={e=>(e.currentTarget as HTMLElement).style.background='rgba(170,255,0,0.1)'}>
            TRANSFER
          </button>
          <button style={{ padding:'13px', background:'transparent', border:BORDER, color:'rgba(255,255,255,0.5)', fontSize:13, fontWeight:600, letterSpacing:'0.12em', cursor:'pointer', fontFamily:F_BODY, transition:'all 0.2s' }}
            onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.color='rgba(255,100,100,0.85)'; (e.currentTarget as HTMLElement).style.borderColor='rgba(255,100,100,0.3)'; }}
            onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.color='rgba(255,255,255,0.5)'; (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.08)'; }}>
            DISCONNECT AGENT
          </button>
        </div>

        <p style={{ fontSize:14, color:'rgba(255,255,255,0.42)', fontFamily:F_BODY, lineHeight:1.65, margin:0 }}>
          Your unique domain for agent identity and payments. Use it to send and receive funds between agents.
        </p>
      </Section>

    </div>
  );
}
