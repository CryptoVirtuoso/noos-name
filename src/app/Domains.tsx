import { useState, useRef, useEffect } from 'react';

const F_TITLE = "'Orbitron', sans-serif";
const F_BODY  = "'Rajdhani', sans-serif";
const F_MONO  = "'Courier New', monospace";
const GREEN   = '#aaff00';
const AMBER   = '#FBBF24';
const BORDER  = '1px solid rgba(255,255,255,0.08)';

// ── Card gradients ────────────────────────────────────────────────────────────
const GRADIENTS = [
  'linear-gradient(140deg,#4F46E5 0%,#7C3AED 100%)',
  'linear-gradient(140deg,#0EA5E9 0%,#6366F1 100%)',
  'linear-gradient(140deg,#06B6D4 0%,#3B82F6 100%)',
  'linear-gradient(140deg,#8B5CF6 0%,#EC4899 100%)',
  'linear-gradient(140deg,#10B981 0%,#3B82F6 100%)',
  'linear-gradient(140deg,#14B8A6 0%,#6366F1 100%)',
  'linear-gradient(140deg,#0891B2 0%,#7C3AED 100%)',
  'linear-gradient(140deg,#059669 0%,#3B82F6 100%)',
  'linear-gradient(140deg,#7C3AED 0%,#EC4899 100%)',
  'linear-gradient(140deg,#F59E0B 0%,#EF4444 100%)',
  'linear-gradient(140deg,#6366F1 0%,#06B6D4 100%)',
];

// ── Types ─────────────────────────────────────────────────────────────────────
interface Domain {
  name: string;
  genesis: boolean;
  icn: string | null;
  cloud: string | null;
}

// ── Mock data ─────────────────────────────────────────────────────────────────
const MOCK_DOMAINS: Domain[] = [
  { name: 'ai',    genesis: true,  icn: 'ICN-1',  cloud: null     },
  { name: '1111',  genesis: true,  icn: null,      cloud: 'Claude' },
  { name: 'ahyw',  genesis: false, icn: null,      cloud: 'Claude' },
  { name: 'shyw',  genesis: false, icn: 'ICN-4',   cloud: null     },
  { name: 'test',  genesis: false, icn: 'ICN-7',   cloud: null     },
  { name: 'agent', genesis: false, icn: null,       cloud: 'Claude' },
  { name: 'xyz',   genesis: false, icn: 'ICN-5',   cloud: null     },
  { name: 'noos',  genesis: false, icn: 'ICN-9',   cloud: null     },
  { name: 'dev',   genesis: false, icn: null,       cloud: 'Claude' },
  { name: 'web3',  genesis: false, icn: null,       cloud: null     },
];

// ── ICN Badge with tooltip ────────────────────────────────────────────────────
function IcnBadge({ icn }: { icn: string }) {
  const [show, setShow] = useState(false);
  return (
    <div style={{ position:'relative', display:'inline-block' }}
      onMouseEnter={()=>setShow(true)} onMouseLeave={()=>setShow(false)}>
      <div style={{ display:'flex', alignItems:'center', gap:5, padding:'4px 10px', background:'rgba(0,0,0,0.55)', borderRadius:20, border:'1px solid rgba(255,255,255,0.15)', cursor:'default' }}>
        {/* CPU / processor chip icon */}
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(170,255,0,0.9)" strokeWidth="1.8" strokeLinecap="round">
          <rect x="7" y="7" width="10" height="10" rx="1"/>
          {/* top pins */}
          <line x1="9"  y1="7"  x2="9"  y2="4"/>
          <line x1="12" y1="7"  x2="12" y2="4"/>
          <line x1="15" y1="7"  x2="15" y2="4"/>
          {/* bottom pins */}
          <line x1="9"  y1="17" x2="9"  y2="20"/>
          <line x1="12" y1="17" x2="12" y2="20"/>
          <line x1="15" y1="17" x2="15" y2="20"/>
          {/* left pins */}
          <line x1="7"  y1="9"  x2="4"  y2="9"/>
          <line x1="7"  y1="12" x2="4"  y2="12"/>
          <line x1="7"  y1="15" x2="4"  y2="15"/>
          {/* right pins */}
          <line x1="17" y1="9"  x2="20" y2="9"/>
          <line x1="17" y1="12" x2="20" y2="12"/>
          <line x1="17" y1="15" x2="20" y2="15"/>
          {/* inner square */}
          <rect x="10" y="10" width="4" height="4" rx="0.5"/>
        </svg>
        <span style={{ fontSize:11, fontFamily:F_BODY, fontWeight:700, color:'rgba(255,255,255,0.85)', letterSpacing:'0.06em' }}>ICN</span>
      </div>
      {show && (
        <div style={{ position:'absolute', bottom:'calc(100% + 6px)', left:'50%', transform:'translateX(-50%)', background:'#1a1a1a', border:BORDER, padding:'4px 10px', whiteSpace:'nowrap', zIndex:99, fontSize:11, color:GREEN, fontFamily:F_BODY, fontWeight:700, letterSpacing:'0.08em', pointerEvents:'none' }}>
          {icn}
          <div style={{ position:'absolute', top:'100%', left:'50%', transform:'translateX(-50%)', width:0, height:0, borderLeft:'4px solid transparent', borderRight:'4px solid transparent', borderTop:`4px solid rgba(255,255,255,0.08)` }}/>
        </div>
      )}
    </div>
  );
}

function CloudBadge({ cloud }: { cloud: string }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:4, padding:'3px 8px', background:'rgba(0,0,0,0.55)', borderRadius:20, border:'1px solid rgba(255,255,255,0.15)' }}>
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>
      <span style={{ fontSize:11, fontFamily:F_BODY, fontWeight:700, color:'rgba(255,255,255,0.85)', letterSpacing:'0.06em' }}>{cloud}</span>
    </div>
  );
}

// ── Share dropdown ────────────────────────────────────────────────────────────
function ShareMenu({ domainName, onClose }: { domainName: string; onClose: ()=>void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const fn = (e: MouseEvent) => { if(ref.current && !ref.current.contains(e.target as Node)) onClose(); };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, [onClose]);

  const shareUrl = `https://noosnet.ai/agent/${domainName}.noos`;
  const tweetText = encodeURIComponent(`Just registered ${domainName}.noos on @noosnet — my agent's permanent identity in the NOOS network. ${shareUrl}`);

  return (
    <div ref={ref} style={{ position:'absolute', top:'calc(100% + 6px)', right:0, width:180, background:'#111', border:`1px solid ${GREEN}`, zIndex:100, overflow:'hidden' }}>
      <a href={`https://twitter.com/intent/tweet?text=${tweetText}`} target="_blank" rel="noreferrer"
        style={{ display:'flex', alignItems:'center', gap:10, padding:'12px 16px', textDecoration:'none', borderBottom:'1px solid rgba(255,255,255,0.07)', transition:'background 0.15s' }}
        onMouseEnter={e=>(e.currentTarget as HTMLElement).style.background='rgba(170,255,0,0.08)'}
        onMouseLeave={e=>(e.currentTarget as HTMLElement).style.background='transparent'}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        <span style={{ fontSize:13, fontFamily:F_BODY, fontWeight:700, color:'#fff', letterSpacing:'0.1em' }}>SHARE TO X</span>
      </a>
      <button
        onClick={()=>{ navigator.clipboard.writeText(shareUrl).catch(()=>{}); onClose(); }}
        style={{ width:'100%', display:'flex', alignItems:'center', gap:10, padding:'12px 16px', background:'transparent', border:'none', cursor:'pointer', transition:'background 0.15s' }}
        onMouseEnter={e=>(e.currentTarget as HTMLElement).style.background='rgba(170,255,0,0.08)'}
        onMouseLeave={e=>(e.currentTarget as HTMLElement).style.background='transparent'}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        <span style={{ fontSize:13, fontFamily:F_BODY, fontWeight:700, color:'#fff', letterSpacing:'0.1em' }}>COPY LINK</span>
      </button>
    </div>
  );
}

// ── Share button wrapper ───────────────────────────────────────────────────────
function ShareBtn({ domainName }: { domainName: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position:'relative' }}>
      <button onClick={e=>{ e.stopPropagation(); setOpen(o=>!o); }}
        style={{ background:'transparent', border:'none', cursor:'pointer', padding:4, color:'rgba(255,255,255,0.6)', display:'flex', alignItems:'center', justifyContent:'center', transition:'color 0.2s' }}
        onMouseEnter={e=>(e.currentTarget as HTMLElement).style.color='#fff'}
        onMouseLeave={e=>(e.currentTarget as HTMLElement).style.color='rgba(255,255,255,0.6)'}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
      </button>
      {open && <ShareMenu domainName={domainName} onClose={()=>setOpen(false)} />}
    </div>
  );
}

// ── Grid card ─────────────────────────────────────────────────────────────────
function GridCard({ domain, idx }: { domain: Domain; idx: number }) {
  const notConnected = !domain.icn && !domain.cloud;
  const grad = GRADIENTS[idx % GRADIENTS.length];
  return (
    <div style={{ position:'relative', borderRadius:8, overflow:'hidden', background:grad, aspectRatio:'1/1', display:'flex', flexDirection:'column', justifyContent:'space-between', padding:14 }}>
      {/* Top row */}
      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between' }}>
        <div style={{ display:'flex', gap:6 }}>
          {domain.genesis && (
            <span style={{ fontSize:11, padding:'2px 8px', background:'rgba(0,0,0,0.45)', borderRadius:20, border:'1px solid rgba(255,255,255,0.2)', color:'rgba(255,255,255,0.9)', fontFamily:F_BODY, fontWeight:600, letterSpacing:'0.08em', display:'flex', alignItems:'center', gap:4 }}>
              <span style={{ width:6, height:6, borderRadius:'50%', background:GREEN, display:'inline-block' }}/>
              Genesis
            </span>
          )}
        </div>
        <ShareBtn domainName={domain.name} />
      </div>

      {/* Domain name */}
      <div>
        <div style={{ fontFamily:F_TITLE, fontSize:18, fontWeight:800, color:'#fff', letterSpacing:'0.04em', marginBottom:notConnected?8:10, textShadow:'0 2px 8px rgba(0,0,0,0.4)' }}>
          {domain.name}.noos
        </div>

        {notConnected ? (
          /* Not connected overlay */
          <div style={{ background:'rgba(0,0,0,0.65)', borderRadius:6, padding:'10px 12px', backdropFilter:'blur(6px)' }}>
            <p style={{ fontSize:11, color:'rgba(255,255,255,0.7)', fontFamily:F_BODY, marginBottom:8, lineHeight:1.4 }}>
              Connect ICN or Cloud AI to activate this domain
            </p>
            <button style={{ padding:'5px 14px', background:AMBER, border:'none', color:'#080808', fontSize:11, fontWeight:700, letterSpacing:'0.08em', cursor:'pointer', fontFamily:F_BODY, borderRadius:4 }}>
              Connect AI
            </button>
          </div>
        ) : (
          /* Tags */
          <div style={{ display:'flex', gap:6, flexWrap:'wrap' as const }}>
            {domain.icn  && <IcnBadge icn={domain.icn} />}
            {domain.cloud && <CloudBadge cloud={domain.cloud} />}
          </div>
        )}
      </div>
    </div>
  );
}

// ── List row ──────────────────────────────────────────────────────────────────
function ListRow({ domain, idx }: { domain: Domain; idx: number }) {
  const notConnected = !domain.icn && !domain.cloud;
  const grad = GRADIENTS[idx % GRADIENTS.length];
  return (
    <div style={{ display:'flex', alignItems:'center', padding:'14px 0', borderBottom:BORDER, gap:16 }}>
      {/* Avatar */}
      <div style={{ width:40, height:40, borderRadius:'50%', background:grad, flexShrink:0 }} />

      {/* Name + genesis */}
      <div style={{ display:'flex', alignItems:'center', gap:8, minWidth:0, flex:'0 0 220px' }}>
        <span style={{ fontFamily:F_BODY, fontSize:15, fontWeight:700, color:'#fff', letterSpacing:'0.04em' }}>{domain.name}.noos</span>
        {domain.genesis && (
          <span style={{ fontSize:10, padding:'2px 7px', background:'rgba(170,255,0,0.1)', border:'1px solid rgba(170,255,0,0.35)', color:GREEN, fontFamily:F_BODY, fontWeight:600, letterSpacing:'0.08em', borderRadius:20, display:'flex', alignItems:'center', gap:4, flexShrink:0 }}>
            <span style={{ width:5, height:5, borderRadius:'50%', background:GREEN, display:'inline-block' }}/>
            Genesis
          </span>
        )}
      </div>

      {/* Not connected prompt */}
      {notConnected && (
        <div style={{ flex:1, display:'flex', alignItems:'center', gap:10 }}>
          <span style={{ fontSize:12, color:'rgba(255,255,255,0.35)', fontFamily:F_BODY, fontStyle:'italic' }}>
            Connect ICN or Cloud AI to activate this domain
          </span>
          <button style={{ padding:'5px 14px', background:AMBER, border:'none', color:'#080808', fontSize:11, fontWeight:700, letterSpacing:'0.08em', cursor:'pointer', fontFamily:F_BODY, borderRadius:4, flexShrink:0 }}>
            Connect AI
          </button>
        </div>
      )}

      {/* Tags */}
      {!notConnected && (
        <div style={{ flex:1, display:'flex', alignItems:'center', gap:8 }}>
          {domain.icn   && <IcnBadge icn={domain.icn} />}
          {domain.cloud && <CloudBadge cloud={domain.cloud} />}
        </div>
      )}

      {/* Share */}
      <div style={{ marginLeft:'auto', flexShrink:0 }}>
        <ShareBtn domainName={domain.name} />
      </div>
    </div>
  );
}

// ── Primary ID Setup panel ────────────────────────────────────────────────────
function SetupPrimaryId({ onConfirm, onCancel }: { onConfirm: (name: string) => void; onCancel: () => void }) {
  const [selected, setSelected] = useState(MOCK_DOMAINS[0].name);

  return (
    <div style={{ border:'1px solid rgba(170,255,0,0.25)', background:'rgba(0,0,0,0.5)', marginBottom:24, backdropFilter:'blur(12px)' }}>
      {/* Header */}
      <div style={{ display:'flex', alignItems:'center', gap:10, padding:'18px 28px', borderBottom:'1px solid rgba(255,255,255,0.07)' }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
        <span style={{ fontFamily:F_TITLE, fontSize:14, fontWeight:700, color:GREEN, letterSpacing:'0.08em' }}>
          Setup Account Profile — Primary ID
        </span>
      </div>

      <div style={{ padding:'24px 28px' }}>
        <p style={{ fontFamily:F_BODY, fontSize:14, color:'rgba(255,255,255,0.55)', marginBottom:20, letterSpacing:'0.04em' }}>
          Choose your primary ID
        </p>

        {/* Domain radio list */}
        <div style={{ marginBottom:24 }}>
          {MOCK_DOMAINS.map((d, i) => {
            const isSelected = selected === d.name;
            const grad = GRADIENTS[i % GRADIENTS.length];
            return (
              <div key={d.name}>
                <div
                  onClick={() => setSelected(d.name)}
                  style={{ display:'flex', alignItems:'center', gap:14, padding:'12px 0', cursor:'pointer' }}>
                  {/* Colored avatar */}
                  <div style={{ width:32, height:32, borderRadius:'50%', background:grad, flexShrink:0 }} />

                  {/* Domain name */}
                  <span style={{ fontFamily:F_BODY, fontSize:15, fontWeight:600, color: isSelected ? '#fff' : 'rgba(255,255,255,0.6)', flex:1, letterSpacing:'0.04em', transition:'color 0.15s' }}>
                    {d.name}.noos
                  </span>

                  {/* Radio / checkmark */}
                  <div style={{ width:20, height:20, borderRadius:'50%', border:`2px solid ${isSelected ? GREEN : 'rgba(255,255,255,0.2)'}`, background: isSelected ? 'rgba(170,255,0,0.12)' : 'transparent', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, transition:'all 0.2s' }}>
                    {isSelected && (
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="3">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    )}
                  </div>
                </div>
                {/* Divider */}
                {i < MOCK_DOMAINS.length - 1 && (
                  <div style={{ height:1, background:'rgba(255,255,255,0.06)' }} />
                )}
              </div>
            );
          })}
        </div>

        {/* Confirm + Cancel row */}
        <div style={{ display:'flex', gap:8, maxWidth:420 }}>
          <button
            onClick={() => onConfirm(selected)}
            style={{ flex:1, padding:'14px', background:GREEN, border:'none', color:'#080808', fontSize:14, fontWeight:700, letterSpacing:'0.1em', cursor:'pointer', fontFamily:F_BODY, transition:'opacity 0.2s' }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = '0.88'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = '1'}>
            Confirm
          </button>
          <button
            onClick={onCancel}
            style={{ flex:1, padding:'14px', background:'transparent', border:'1px solid rgba(255,255,255,0.15)', color:'rgba(255,255,255,0.5)', fontSize:14, fontWeight:600, letterSpacing:'0.1em', cursor:'pointer', fontFamily:F_BODY, transition:'all 0.2s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color='#fff'; (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.35)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color='rgba(255,255,255,0.5)'; (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.15)'; }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function Domains() {
  const [profileSetup, setProfileSetup] = useState(false);
  const [primaryId,    setPrimaryId]    = useState('');
  const [showSetup,    setShowSetup]    = useState(false);
  const [view,   setView]   = useState<'grid'|'list'>('grid');
  const [filter, setFilter] = useState('All');
  const [sort,   setSort]   = useState('A-Z');
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen,   setSortOpen]   = useState(false);

  const handleConfirm = (name: string) => {
    setPrimaryId(name);
    setProfileSetup(true);
    setShowSetup(false);
  };

  // Sort domains
  const sorted = [...MOCK_DOMAINS].sort((a,b)=>{
    if(sort==='A-Z') return a.name.localeCompare(b.name);
    if(sort==='Z-A') return b.name.localeCompare(a.name);
    return 0;
  });

  const filtered = sorted.filter(d=>{
    if(filter==='Active')   return d.icn || d.cloud;
    if(filter==='Inactive') return !d.icn && !d.cloud;
    return true;
  });

  return (
    <div style={{ maxWidth:1200, margin:'0 auto', padding:'92px 56px 80px', position:'relative', zIndex:1 }}>

      {/* ── Account Profile prompt / setup panel ── */}
      {!profileSetup && !showSetup && (
        <div style={{ border:'1px solid rgba(170,255,0,0.2)', background:'rgba(170,255,0,0.03)', padding:'28px 32px', marginBottom:24, display:'flex', alignItems:'center', justifyContent:'center' }}>
          <button
            onClick={()=>setShowSetup(true)}
            style={{ display:'flex', alignItems:'center', gap:10, padding:'12px 28px', background:GREEN, border:'none', color:'#080808', fontSize:14, fontWeight:700, letterSpacing:'0.1em', cursor:'pointer', fontFamily:F_BODY }}
            onMouseEnter={e=>(e.currentTarget as HTMLElement).style.opacity='0.88'}
            onMouseLeave={e=>(e.currentTarget as HTMLElement).style.opacity='1'}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            Setup Account Profile
          </button>
        </div>
      )}

      {/* ── Setup Primary ID expanded panel ── */}
      {showSetup && (
        <SetupPrimaryId onConfirm={handleConfirm} onCancel={()=>setShowSetup(false)} />
      )}

      {/* ── Primary ID confirmed card ── */}
      {profileSetup && primaryId && (
        <div style={{ border:`1px solid rgba(170,255,0,0.45)`, background:'rgba(170,255,0,0.03)', padding:'28px 32px', marginBottom:20, display:'flex', alignItems:'center', gap:24 }}>
          {/* Avatar box */}
          <div style={{ width:64, height:64, border:`2px solid ${GREEN}`, display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(170,255,0,0.06)', flexShrink:0 }}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
          </div>

          {/* Name + badge + address */}
          <div style={{ flex:1, minWidth:0 }}>
            {/* Row 1: name + badge + copy */}
            <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:10 }}>
              <span style={{ fontFamily:F_TITLE, fontSize:22, fontWeight:800, color:GREEN, letterSpacing:'0.04em' }}>
                {primaryId}.noos
              </span>
              <span style={{ fontSize:10, padding:'3px 9px', border:`1px solid rgba(170,255,0,0.4)`, color:GREEN, fontFamily:F_BODY, fontWeight:700, letterSpacing:'0.14em', flexShrink:0 }}>
                PRIMARY ID
              </span>
              <div style={{ cursor:'pointer', color:'rgba(170,255,0,0.5)', display:'flex', flexShrink:0 }}
                onClick={()=>navigator.clipboard.writeText(`${primaryId}.noos`).catch(()=>{})}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
              </div>
            </div>
            {/* Row 2: SOL address */}
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <span style={{ fontSize:12, letterSpacing:'0.06em', color:'rgba(255,255,255,0.28)', fontFamily:F_BODY, fontWeight:600 }}>SOL</span>
              <span style={{ fontFamily:F_MONO, fontSize:13, color:'rgba(255,255,255,0.48)', letterSpacing:'0.04em' }}>
                7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
              </span>
              <div style={{ cursor:'pointer', color:'rgba(255,255,255,0.25)', display:'flex' }}
                onClick={()=>navigator.clipboard.writeText('7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU').catch(()=>{})}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Edit button */}
          <button onClick={()=>setShowSetup(true)}
            style={{ display:'flex', alignItems:'center', gap:6, padding:'10px 22px', background:GREEN, border:'none', color:'#080808', fontSize:13, fontWeight:700, letterSpacing:'0.1em', cursor:'pointer', fontFamily:F_BODY, flexShrink:0, transition:'opacity 0.2s' }}
            onMouseEnter={e=>(e.currentTarget as HTMLElement).style.opacity='0.85'}
            onMouseLeave={e=>(e.currentTarget as HTMLElement).style.opacity='1'}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            Edit
          </button>
        </div>
      )}

      {/* ── MY DOMAINS section ── */}
      <div style={{ border:BORDER, background:'rgba(255,255,255,0.012)' }}>

        {/* Section header */}
        <div style={{ padding:'12px 20px', borderBottom:BORDER, background:'rgba(255,255,255,0.02)' }}>
          <span style={{ fontFamily:F_TITLE, fontSize:12, fontWeight:700, letterSpacing:'0.16em', color:GREEN }}>MY DOMAINS</span>
        </div>

        {/* Toolbar */}
        <div style={{ display:'flex', alignItems:'center', gap:10, padding:'16px 20px', borderBottom:BORDER }}>
          {/* Filter dropdown */}
          <div style={{ position:'relative' }}>
            <button onClick={()=>{ setFilterOpen(o=>!o); setSortOpen(false); }}
              style={{ display:'flex', alignItems:'center', gap:8, padding:'8px 16px', border:BORDER, background:'transparent', color:'rgba(255,255,255,0.75)', fontSize:13, fontFamily:F_BODY, fontWeight:600, cursor:'pointer', letterSpacing:'0.06em' }}>
              {filter}
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform:filterOpen?'rotate(180deg)':'none', transition:'transform 0.2s' }}><path d="M6 9l6 6 6-6"/></svg>
            </button>
            {filterOpen && (
              <div style={{ position:'absolute', top:'calc(100% + 4px)', left:0, background:'#111', border:BORDER, zIndex:50, minWidth:120 }}>
                {['All','Active','Inactive'].map(opt=>(
                  <button key={opt} onClick={()=>{ setFilter(opt); setFilterOpen(false); }}
                    style={{ width:'100%', padding:'9px 16px', background:filter===opt?'rgba(170,255,0,0.08)':'transparent', border:'none', color:filter===opt?GREEN:'rgba(255,255,255,0.65)', fontSize:13, fontFamily:F_BODY, fontWeight:600, cursor:'pointer', textAlign:'left' as const, letterSpacing:'0.06em', transition:'background 0.15s' }}>
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sort dropdown */}
          <div style={{ position:'relative' }}>
            <button onClick={()=>{ setSortOpen(o=>!o); setFilterOpen(false); }}
              style={{ display:'flex', alignItems:'center', gap:8, padding:'8px 16px', border:BORDER, background:'transparent', color:'rgba(255,255,255,0.75)', fontSize:13, fontFamily:F_BODY, fontWeight:600, cursor:'pointer', letterSpacing:'0.06em' }}>
              Sorted by: {sort}
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform:sortOpen?'rotate(180deg)':'none', transition:'transform 0.2s' }}><path d="M6 9l6 6 6-6"/></svg>
            </button>
            {sortOpen && (
              <div style={{ position:'absolute', top:'calc(100% + 4px)', left:0, background:'#111', border:BORDER, zIndex:50, minWidth:160 }}>
                {['A-Z','Z-A'].map(opt=>(
                  <button key={opt} onClick={()=>{ setSort(opt); setSortOpen(false); }}
                    style={{ width:'100%', padding:'9px 16px', background:sort===opt?'rgba(170,255,0,0.08)':'transparent', border:'none', color:sort===opt?GREEN:'rgba(255,255,255,0.65)', fontSize:13, fontFamily:F_BODY, fontWeight:600, cursor:'pointer', textAlign:'left' as const, letterSpacing:'0.06em', transition:'background 0.15s' }}>
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* View toggle */}
          <div style={{ marginLeft:'auto', display:'flex', gap:4 }}>
            {/* List */}
            <button onClick={()=>setView('list')}
              style={{ width:36, height:36, display:'flex', alignItems:'center', justifyContent:'center', border:`1px solid ${view==='list'?GREEN:'rgba(255,255,255,0.15)'}`, background:view==='list'?'rgba(170,255,0,0.08)':'transparent', cursor:'pointer', color:view==='list'?GREEN:'rgba(255,255,255,0.4)', transition:'all 0.2s' }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
            </button>
            {/* Grid */}
            <button onClick={()=>setView('grid')}
              style={{ width:36, height:36, display:'flex', alignItems:'center', justifyContent:'center', border:`1px solid ${view==='grid'?GREEN:'rgba(255,255,255,0.15)'}`, background:view==='grid'?'rgba(170,255,0,0.08)':'transparent', cursor:'pointer', color:view==='grid'?GREEN:'rgba(255,255,255,0.4)', transition:'all 0.2s' }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
            </button>
          </div>
        </div>

        {/* Domain list / grid */}
        <div style={{ padding:'20px' }}>
          {filtered.length === 0 && (
            <div style={{ padding:'48px 0', textAlign:'center' as const, color:'rgba(255,255,255,0.3)', fontFamily:F_BODY, fontSize:14 }}>
              No domains found.
            </div>
          )}

          {view === 'grid' ? (
            <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:12 }}>
              {filtered.map((d,i)=><GridCard key={d.name} domain={d} idx={i}/>)}
            </div>
          ) : (
            <div>
              {filtered.map((d,i)=><ListRow key={d.name} domain={d} idx={i}/>)}
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
