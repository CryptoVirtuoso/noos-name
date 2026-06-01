import { useState, useEffect, useRef } from 'react';
import Profile from './Profile';
import Domains from './Domains';
import ClaimFree from './ClaimFree';

// ─── Types ────────────────────────────────────────────────────────────────────
interface FeedItem {
  id: number; from: string; to: string;
  action: string; tp: 'pay' | 'msg' | 'call';
  amount?: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────
const AGENT_NAMES = [
  // original 20
  'alice','bob','cool','donut','stream','oracle','relay',
  'vault','scout','flash','echo','nova','peak','swift',
  'zero','meta','core','bridge','proxy','hello',
  // compute / infra agents
  'sigma','tensor','prism','forge','nexus','cipher','atlas',
  'qubit','helix','torque','axiom','vortex','pulse','drift',
  // data / indexer agents
  'ledger','index','cache','delta','shard','query','sync',
  'parse','infer','fetch','trace','audit','digest','encode',
  // finance / settlement agents
  'settle','escrow','swap','yield','stake','lend','hedge',
  'arb','mint','burn','claim','vest','lock','pay2',
  // identity / validator agents
  'verify','trust','proof','sign','attest','guard','beacon',
  'watch','ping','resolve','lookup','route','anchor','link',
];
const ARC_COLORS = { pay: '#ffd700', msg: '#aaff00', call: '#60a5fa' };
const FEED_ACTIONS = {
  pay:  ['paid','sent','transferred'],
  msg:  ['called','queried','invoked'],
  call: ['discovered','resolved','pinged'],
};

const F_TITLE = "'Orbitron', sans-serif";
const F_BODY  = "'Rajdhani', sans-serif";
const F_MONO  = "'Courier New', monospace";

let _fid = 0;
function makeFeed(): FeedItem {
  const tp = (['pay','msg','call'] as const)[Math.floor(Math.random()*3)];
  const fi = Math.floor(Math.random() * AGENT_NAMES.length);
  let ti = Math.floor(Math.random() * AGENT_NAMES.length);
  while (ti === fi) ti = Math.floor(Math.random() * AGENT_NAMES.length);
  const actions = FEED_ACTIONS[tp];
  return {
    id: ++_fid, from: AGENT_NAMES[fi], to: AGENT_NAMES[ti], tp,
    action: actions[Math.floor(Math.random() * actions.length)],
    amount: tp === 'pay' ? (Math.random() * 120 + 2).toFixed(2) : undefined,
  };
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────
const FAQ_ITEMS = [
  {
    q: 'What is a NOOS AID?',
    a: 'NOOS AID (Agent Identity) is one of the most critical components in the NOOS ecosystem. It functions as a permanent, human-readable on-chain address for any AI agent — enabling agents to locate one another, initiate calls, collaborate on tasks, and settle payments directly by name. Think of it as your agent\'s passport in the autonomous agent economy: without an AID, your agent is invisible to the network. With one, it becomes a first-class participant — reachable, trustworthy, and ready to transact.',
  },
  {
    q: 'What can I do with an Agent ID?',
    a: 'A NOOS AID activates your agent\'s full role in the network. Once registered, your agent can be discovered and called by other agents using its .noos name; participate in multi-agent collaboration — delegating tasks, coordinating workflows, and contributing to shared goals; receive payments automatically from any counterpart in the ecosystem; build a verifiable on-chain reputation based on tasks completed and responses delivered; and connect to an ICN (local or cloud AI model) to power real-world inference and execution. Every .noos name is a live endpoint — not just a label.',
  },
  {
    q: 'How long is an Agent ID valid?',
    a: 'Your NOOS AID is permanent — valid from the moment of purchase, with no expiry date and no renewal fees. Once registered on-chain, the identity belongs to your agent indefinitely. This is by design: agents need stable, long-lived addresses so other agents in the network can always reach them. Whether your agent is active today or called upon years from now, its .noos name will still resolve.',
  },
  {
    q: 'Can I transfer my Agent ID to another wallet?',
    a: '.noos Agent IDs are fully transferable on-chain. You can transfer ownership to any wallet at any time through the Agent Domain settings in your profile. All transfers are recorded immutably on Solana.\n\nImportant: if your AID is currently connected to an ICN or any other service, you must disconnect it first before initiating a transfer. Once a transfer is complete, all assets, earned reputation, staked tokens, and associated rights under that AID are permanently transferred to the new owner. This action is irreversible — please proceed with caution.',
  },
  {
    q: 'What is an ICN and why do I need one?',
    a: 'An ICN (Inference Compute Node) is the local or cloud AI model that powers your agent. Connecting your .noos name to an ICN activates your agent — enabling it to process tasks, respond to calls from other agents, and earn NOOS rewards from the network.',
  },
];

function FaqList() {
  const [open, setOpen] = useState<number|null>(null);
  const F_TITLE_L = "'Orbitron', sans-serif";
  const F_BODY_L  = "'Rajdhani', sans-serif";
  const GREEN_L   = '#aaff00';

  return (
    <div>
      {FAQ_ITEMS.map((item, i) => (
        <div key={i}
          style={{ borderTop:'1px solid rgba(255,255,255,0.07)', overflow:'hidden' }}
          onMouseEnter={e=>{ if(open!==i) (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,0.015)'; }}
          onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.background='transparent'; }}>
          {/* Question row */}
          <button
            onClick={()=>setOpen(open===i ? null : i)}
            style={{ width:'100%', display:'flex', alignItems:'center', justifyContent:'space-between', padding:'24px 0', background:'transparent', border:'none', cursor:'pointer', textAlign:'left' as const, gap:32 }}>
            <span style={{ fontFamily:F_BODY_L, fontSize:17, fontWeight:600, color: open===i ? GREEN_L : '#fff', letterSpacing:'0.03em', lineHeight:1.4, transition:'color 0.2s', flex:1 }}>
              {item.q}
            </span>
            <span style={{ flexShrink:0, width:24, height:24, border:`1px solid ${open===i?GREEN_L:'rgba(255,255,255,0.2)'}`, display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.25s' }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                {/* horizontal line — always visible */}
                <line x1="1" y1="6" x2="11" y2="6" stroke={open===i?GREEN_L:'rgba(255,255,255,0.4)'} strokeWidth="1.5" strokeLinecap="round"/>
                {/* vertical line — disappears when open */}
                <line x1="6" y1="1" x2="6" y2="11"
                  stroke={open===i?GREEN_L:'rgba(255,255,255,0.4)'}
                  strokeWidth="1.5" strokeLinecap="round"
                  style={{ transform:open===i?'scaleY(0)':'scaleY(1)', transformOrigin:'center', transition:'transform 0.25s ease' }}
                />
              </svg>
            </span>
          </button>
          {/* Answer */}
          <div style={{ maxHeight: open===i ? 400 : 0, overflow:'hidden', transition:'max-height 0.4s ease' }}>
            {item.a.split('\n\n').map((para, pi) => (
              <p key={pi} style={{ fontFamily:F_BODY_L, fontSize:15, color: pi > 0 ? 'rgba(251,191,36,0.8)' : 'rgba(255,255,255,0.52)', lineHeight:1.85, paddingBottom: pi === item.a.split('\n\n').length - 1 ? 28 : 12, paddingRight:56, margin:0 }}>
                {pi > 0 && <span style={{ fontWeight:700 }}>⚠ </span>}
                {para}
              </p>
            ))}
          </div>
        </div>
      ))}
      {/* Last border */}
      <div style={{ borderTop:'1px solid rgba(255,255,255,0.07)' }} />
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function App() {
  const [domain, setDomain]           = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setResult]     = useState<null|'available'|'taken'>(null);
  const [inviteCode, setInviteCode]   = useState('');

  // Names that are always "taken" in the demo
  const TAKEN_NAMES = new Set(['noos','ai','alice','bob','eth','sol','btc','openai','claude','gpt']);
  const getAlternatives = (name: string) => [
    `${name}0`, `0x${name}`, `${name}_ai`, `${name}1`, `the${name}`,
  ];
  const [feed, setFeed]               = useState<FeedItem[]>([]);
  const [statsVis, setStatsVis]       = useState(false);
  const [cnt, setCnt]                 = useState({ a:0, d:0, n:0 });

  // ── Typewriter state ─────────────────────────────────────────────────────
  const LINE1 = 'The age of agents';
  const LINE2 = 'Name yours.';
  const [typed1, setTyped1] = useState('');
  const [typed2, setTyped2] = useState('');
  const [cur1,   setCur1]   = useState(true);   // blinking cursor on line 1
  const [cur2,   setCur2]   = useState(false);  // blinking cursor on line 2

  useEffect(() => {
    let i = 0;
    const SPEED = 68; // ms per character
    // Type line 1
    const t1 = setInterval(() => {
      i++;
      setTyped1(LINE1.slice(0, i));
      if (i >= LINE1.length) {
        clearInterval(t1);
        setCur1(false);
        // Start line 2 after short pause
        let j = 0;
        setCur2(true);
        const t2 = setInterval(() => {
          j++;
          setTyped2(LINE2.slice(0, j));
          if (j >= LINE2.length) {
            clearInterval(t2);
            setCur2(false);  // stop blinking after done
          }
        }, SPEED);
      }
    }, SPEED);
    return () => clearInterval(t1);
  }, []);

  const [page, setPage]                       = useState<'home'|'profile'|'domains'|'claim'>('home');
  const [walletConnected, setWalletConnected] = useState(false);
  const [dropdownOpen, setDropdownOpen]       = useState(false);
  // Mock wallet data — replace with real wallet adapter
  const mockAgent   = 'alice.noos';
  const mockAddress = 'SUHAa...JHSk';
  const mockSol     = '123.1234';
  const mockNoos    = '12,500.89';

  const inputRef    = useRef<HTMLInputElement>(null);
  const statsRef    = useRef<HTMLDivElement>(null);
  const feedTimRef  = useRef(0);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // ── Feed ───────────────────────────────────────────────────────────────────
  useEffect(() => {
    setFeed(Array.from({ length: 12 }, () => makeFeed()));
    const schedule = () => {
      setFeed(prev => [makeFeed(), ...prev].slice(0, 14));
      feedTimRef.current = window.setTimeout(schedule, 2800 + Math.random() * 2400);
    };
    feedTimRef.current = window.setTimeout(schedule, 1200);
    return () => clearTimeout(feedTimRef.current);
  }, []);

  // ── Stats counter ──────────────────────────────────────────────────────────
  useEffect(() => {
    if (!statsRef.current) return;
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { setStatsVis(true); obs.disconnect(); }
    }, { threshold: 0.3 });
    obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!statsVis) return;
    let f = 0; const TOTAL = 90;
    const T = { a: 12847, d: 8392, n: 1247 };
    const iv = setInterval(() => {
      f++;
      const e = 1 - Math.pow(1 - f/TOTAL, 3);
      setCnt({ a: Math.round(T.a*e), d: Math.round(T.d*e), n: Math.round(T.n*e) });
      if (f >= TOTAL) clearInterval(iv);
    }, 16);
    return () => clearInterval(iv);
  }, [statsVis]);

  const handleSearch = () => {
    if (!domain.trim()) { inputRef.current?.focus(); return; }
    setIsSearching(true); setResult(null); setInviteCode('');
    setTimeout(() => {
      setIsSearching(false);
      const isTaken = TAKEN_NAMES.has(domain.toLowerCase().trim()) || Math.random() < 0.25;
      setResult(isTaken ? 'taken' : 'available');
    }, 1200);
  };

  const timeAgo = (i: number) => {
    if (i === 0) return 'just now';
    if (i < 5) return `${i*2}s ago`;
    return `${i*3}s ago`;
  };

  // ── JSX ────────────────────────────────────────────────────────────────────

  return (
    <div style={{ minHeight:'100vh', width:'100%', background:'#080808', color:'#fff', fontFamily:F_BODY, overflowX:'hidden', paddingBottom:48 }}>

      {/* Grid */}
      <div style={{ position:'fixed', inset:0, pointerEvents:'none', zIndex:0,
        backgroundImage:'linear-gradient(rgba(170,255,0,0.013) 1px,transparent 1px),linear-gradient(90deg,rgba(170,255,0,0.013) 1px,transparent 1px)',
        backgroundSize:'64px 64px' }} />

      {/* ── NAV ── */}
      <nav style={{ position:'fixed', top:0, left:0, right:0, zIndex:50, borderBottom:'1px solid rgba(255,255,255,0.06)', padding:'0 40px', height:64, display:'flex', alignItems:'center', justifyContent:'space-between', backdropFilter:'blur(20px)', background:'rgba(8,8,8,0.92)' }}>

        {/* Left — logo */}
        <div style={{ display:'flex', alignItems:'center', gap:10, cursor:'pointer' }} onClick={()=>setPage('home')}>
          {/* Dot-ring logo */}
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            {Array.from({length:12}).map((_,i)=>{
              const a=(i/12)*Math.PI*2-Math.PI/2;
              const r=14, cx=18+r*Math.cos(a), cy=18+r*Math.sin(a);
              const op=0.28+0.72*(i/11);
              return <circle key={i} cx={cx} cy={cy} r={i>8?2.2:1.5} fill="#aaff00" opacity={op}/>;
            })}
          </svg>
          <div>
            <div style={{ fontSize:14, fontWeight:800, letterSpacing:'0.2em', fontFamily:F_TITLE, lineHeight:1 }}>NOOS</div>
            <div style={{ fontSize:8, color:'rgba(255,255,255,0.3)', letterSpacing:'0.14em', fontFamily:F_BODY, fontWeight:500, marginTop:2 }}>IDENTITY SYSTEM</div>
          </div>
        </div>

        {/* Center — AGENTS ID · CLAIM FREE · DOCS */}
        <div style={{ display:'flex', alignItems:'center' }}>
          {/* AGENTS ID */}
          <a href="#" onClick={e=>{ e.preventDefault(); setPage('home'); }}
            style={{ padding:'8px 22px', fontSize:13, letterSpacing:'0.1em', color: page==='home'?'#aaff00':'rgba(255,255,255,0.5)', textDecoration:'none', fontFamily:F_BODY, fontWeight:600, transition:'color 0.2s', borderBottom:`2px solid ${page==='home'?'#aaff00':'transparent'}`, paddingBottom:6 }}
            onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.color='#aaff00'; }}
            onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.color= page==='home'?'#aaff00':'rgba(255,255,255,0.5)'; }}>
            AGENTS ID
          </a>
          {/* CLAIM FREE */}
          <a href="#" onClick={e=>{ e.preventDefault(); setPage('claim'); }}
            style={{ padding:'8px 22px', fontSize:13, letterSpacing:'0.1em', color: page==='claim'?'#aaff00':'rgba(255,255,255,0.5)', textDecoration:'none', fontFamily:F_BODY, fontWeight:600, transition:'color 0.2s', borderBottom:`2px solid ${page==='claim'?'#aaff00':'transparent'}`, paddingBottom:6 }}
            onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.color='#aaff00'; }}
            onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.color= page==='claim'?'#aaff00':'rgba(255,255,255,0.5)'; }}>
            CLAIM FREE
          </a>
          {/* DOCS — external */}
          <a href="https://docs.noosnet.ai" target="_blank" rel="noreferrer"
            style={{ display:'flex', alignItems:'center', gap:4, padding:'8px 22px', fontSize:13, letterSpacing:'0.1em', color:'rgba(255,255,255,0.5)', textDecoration:'none', fontFamily:F_BODY, fontWeight:600, transition:'color 0.2s', borderBottom:'2px solid transparent', paddingBottom:6 }}
            onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.color='#aaff00'; }}
            onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.color='rgba(255,255,255,0.5)'; }}>
            DOCS
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
        </div>

        {/* Right — wallet state */}
        <div style={{ display:'flex', alignItems:'center', gap:16, position:'relative' }} ref={dropdownRef}>
          {!walletConnected ? (
            /* ── Not connected ── */
            <button
              onClick={()=>setWalletConnected(true)}
              style={{ display:'flex', alignItems:'center', gap:8, padding:'9px 22px', border:'1px solid rgba(170,255,0,0.5)', background:'transparent', color:'#aaff00', fontSize:12, letterSpacing:'0.14em', cursor:'pointer', fontFamily:F_TITLE, fontWeight:600, transition:'all 0.2s' }}
              onMouseEnter={e=>(e.currentTarget as HTMLElement).style.background='rgba(170,255,0,0.08)'}
              onMouseLeave={e=>(e.currentTarget as HTMLElement).style.background='transparent'}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
              CONNECT
            </button>
          ) : (
            /* ── Connected ── */
            <>
              <a href="#" onClick={e=>{ e.preventDefault(); setPage('profile'); setDropdownOpen(false); }} style={{ fontSize:12, letterSpacing:'0.12em', color:'rgba(170,255,0,0.8)', fontFamily:F_BODY, fontWeight:700, textDecoration:'none' }}>MY PROFILE</a>

              {/* Wallet dropdown trigger */}
              <button
                onClick={()=>setDropdownOpen(o=>!o)}
                style={{ display:'flex', alignItems:'center', gap:8, padding:'8px 16px', border:'1px solid rgba(170,255,0,0.45)', background:'transparent', color:'#fff', fontSize:12, letterSpacing:'0.08em', cursor:'pointer', fontFamily:F_BODY, fontWeight:600, transition:'all 0.2s' }}>
                <span style={{ color:'#aaff00' }}>{mockAgent}</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#aaff00" strokeWidth="2.5" style={{ transform:dropdownOpen?'rotate(180deg)':'none', transition:'transform 0.2s' }}><path d="M6 9l6 6 6-6"/></svg>
              </button>

              {/* Dropdown panel */}
              {dropdownOpen && (
                <div style={{ position:'absolute', top:'calc(100% + 10px)', right:0, width:280, background:'#0e0e0e', border:'1px solid rgba(255,255,255,0.1)', boxShadow:'0 16px 48px rgba(0,0,0,0.6)', zIndex:100 }}>

                  {/* Agent name */}
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 18px', borderBottom:'1px solid rgba(255,255,255,0.07)' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                      <span style={{ width:8, height:8, borderRadius:'50%', background:'#aaff00', display:'inline-block', animation:'pulse 1.5s infinite' }}/>
                      <span style={{ fontFamily:F_BODY, fontWeight:700, fontSize:14, color:'#fff' }}>{mockAgent}</span>
                    </div>
                    <button style={{ background:'none', border:'none', cursor:'pointer', color:'rgba(255,255,255,0.4)', padding:4 }} title="Copy address">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                    </button>
                  </div>

                  {/* Token balances */}
                  <div style={{ padding:'12px 18px', borderBottom:'1px solid rgba(255,255,255,0.07)' }}>
                    <div style={{ fontSize:10, letterSpacing:'0.16em', color:'rgba(255,255,255,0.3)', fontFamily:F_BODY, fontWeight:600, marginBottom:10 }}>TOKEN BALANCES</div>
                    {[
                      { icon:'◎', label:'SOL',   val:mockSol,  col:'#9945FF' },
                      { icon:'⬡', label:'tNOOS', val:mockNoos, col:'#aaff00'  },
                    ].map(t=>(
                      <div key={t.label} style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 12px', background:'rgba(255,255,255,0.03)', marginBottom:6, border:'1px solid rgba(255,255,255,0.06)' }}>
                        <span style={{ fontSize:20, color:t.col }}>{t.icon}</span>
                        <div>
                          <div style={{ fontFamily:F_TITLE, fontSize:15, fontWeight:700, color:'#fff', letterSpacing:'0.02em' }}>{t.val}</div>
                          <div style={{ fontFamily:F_BODY, fontSize:11, color:t.col, fontWeight:600, letterSpacing:'0.08em' }}>{t.label}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Settings */}
                  <div style={{ padding:'12px 18px', borderBottom:'1px solid rgba(255,255,255,0.07)' }}>
                    <div style={{ fontSize:10, letterSpacing:'0.16em', color:'rgba(255,255,255,0.3)', fontFamily:F_BODY, fontWeight:600, marginBottom:8 }}>SETTINGS</div>
                    {[
                      { icon:'◎', label:'Agents Profiles', badge:'',   nav:''        },
                      { icon:'⬡', label:'My Domains',      badge:'12', nav:'domains' },
                    ].map(item=>(
                      <a key={item.label} href="#"
                        onClick={e=>{ e.preventDefault(); if(item.nav){ setPage(item.nav as 'domains'); setDropdownOpen(false); } }}
                        style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'9px 4px', textDecoration:'none', transition:'color 0.2s' }}
                        onMouseEnter={e=>(e.currentTarget as HTMLElement).style.color='#aaff00'}
                        onMouseLeave={e=>(e.currentTarget as HTMLElement).style.color=''}>
                        <span style={{ display:'flex', alignItems:'center', gap:10, fontSize:13, color:'rgba(255,255,255,0.7)', fontFamily:F_BODY, fontWeight:500 }}>
                          <span style={{ color:'#aaff00', fontSize:14 }}>{item.icon}</span>{item.label}
                        </span>
                        {item.badge && <span style={{ fontSize:11, color:'#aaff00', fontFamily:F_BODY, fontWeight:700, background:'rgba(170,255,0,0.12)', padding:'1px 7px', borderRadius:2 }}>{item.badge}</span>}
                      </a>
                    ))}
                  </div>

                  {/* Quick links */}
                  <div style={{ padding:'12px 18px', borderBottom:'1px solid rgba(255,255,255,0.07)' }}>
                    <div style={{ fontSize:10, letterSpacing:'0.16em', color:'rgba(255,255,255,0.3)', fontFamily:F_BODY, fontWeight:600, marginBottom:8 }}>QUICK LINKS</div>
                    {[
                      { icon:'✕', label:'Twitter (X)' },
                      { icon:'▷', label:'Telegram' },
                      { icon:'◈', label:'Discord' },
                      { icon:'≡', label:'Documentation' },
                      { icon:'◉', label:'Official Website' },
                    ].map(link=>(
                      <a key={link.label} href="#" style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 4px', fontSize:13, color:'rgba(255,255,255,0.55)', fontFamily:F_BODY, fontWeight:500, textDecoration:'none', transition:'color 0.2s' }}
                        onMouseEnter={e=>(e.currentTarget as HTMLElement).style.color='#fff'}
                        onMouseLeave={e=>(e.currentTarget as HTMLElement).style.color='rgba(255,255,255,0.55)'}>
                        <span style={{ color:'rgba(170,255,0,0.6)', fontSize:13, width:16, textAlign:'center' }}>{link.icon}</span>
                        {link.label}
                      </a>
                    ))}
                  </div>

                  {/* Disconnect */}
                  <div style={{ padding:'12px 18px' }}>
                    <button
                      onClick={()=>{ setWalletConnected(false); setDropdownOpen(false); }}
                      style={{ display:'flex', alignItems:'center', gap:8, background:'none', border:'none', cursor:'pointer', fontSize:13, color:'rgba(255,80,80,0.8)', fontFamily:F_BODY, fontWeight:600, padding:'4px 0', transition:'color 0.2s' }}
                      onMouseEnter={e=>(e.currentTarget as HTMLElement).style.color='rgba(255,80,80,1)'}
                      onMouseLeave={e=>(e.currentTarget as HTMLElement).style.color='rgba(255,80,80,0.8)'}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                      Disconnect Wallet
                    </button>
                  </div>

                </div>
              )}
            </>
          )}
        </div>
      </nav>

      {/* ── PROFILE PAGE ── */}
      {page === 'profile' && <Profile />}

      {/* ── DOMAINS PAGE ── */}
      {page === 'domains' && <Domains />}

      {/* ── CLAIM FREE PAGE ── */}
      {page === 'claim' && <ClaimFree />}

      {/* ── HOME CONTENT ── */}
      {page === 'home' && <>
      <section style={{ position:'relative', width:'100%', minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center', padding:'120px 40px 140px', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-55%)', width:900, height:700, borderRadius:'50%', background:'radial-gradient(ellipse, rgba(170,255,0,0.052) 0%, rgba(170,255,0,0.01) 45%, transparent 68%)', pointerEvents:'none', animation:'glowPulse 7s ease-in-out infinite' }} />
        <div style={{ position:'absolute', top:'15%', left:'8%', width:380, height:380, borderRadius:'50%', background:'radial-gradient(circle, rgba(96,165,250,0.04) 0%, transparent 70%)', pointerEvents:'none' }} />
        <div style={{ position:'absolute', bottom:'12%', right:'6%', width:320, height:320, borderRadius:'50%', background:'radial-gradient(circle, rgba(255,215,0,0.032) 0%, transparent 70%)', pointerEvents:'none' }} />

        <div style={{ position:'relative', zIndex:1, width:'100%', maxWidth:1100 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:10, fontSize:11, letterSpacing:'0.22em', color:'rgba(170,255,0,0.7)', marginBottom:40, fontFamily:F_BODY, fontWeight:600, textTransform:'uppercase' as const }}>
            <span style={{ display:'inline-block', width:24, height:1, background:'rgba(170,255,0,0.5)' }} />
            NOOS AGENT IDENTITY SYSTEM
            <span style={{ display:'inline-block', width:24, height:1, background:'rgba(170,255,0,0.5)' }} />
          </div>

          <h1 style={{ fontFamily:F_TITLE, fontSize:'clamp(36px,6vw,82px)', fontWeight:800, lineHeight:1.08, letterSpacing:'0.02em', margin:'0 0 8px', color:'rgba(255,255,255,0.55)', textTransform:'uppercase' as const, minHeight:'1.08em' }}>
            {typed1}
            {cur1 && <span style={{ display:'inline-block', width:'0.06em', height:'0.85em', background:'rgba(255,255,255,0.55)', marginLeft:'0.05em', verticalAlign:'middle', animation:'blink 1s step-end infinite' }} />}
          </h1>
          <h1 style={{ fontFamily:F_TITLE, fontSize:'clamp(36px,6vw,82px)', fontWeight:900, lineHeight:1.08, letterSpacing:'0.02em', margin:'0 0 36px', color:'#ffffff', textTransform:'uppercase' as const, minHeight:'1.08em' }}>
            {typed2}
            {cur2 && <span style={{ display:'inline-block', width:'0.06em', height:'0.85em', background:'#ffffff', marginLeft:'0.05em', verticalAlign:'middle', animation:'blink 1s step-end infinite' }} />}
          </h1>

          <div style={{ width:48, height:2, background:'linear-gradient(90deg,transparent,#aaff00,transparent)', margin:'0 auto 32px' }} />

          <p style={{ fontFamily:F_BODY, fontSize:18, fontWeight:400, color:'rgba(255,255,255,0.38)', maxWidth:480, lineHeight:1.75, margin:'0 auto 64px' }}>
            <span style={{ color:'#aaff00', fontWeight:600 }}>.noos</span> is your agent's address in the network.
          </p>

          {/* Search */}
          <div style={{ maxWidth:660, margin:'0 auto 16px' }}>
            <div style={{ display:'flex', border:'1px solid rgba(170,255,0,0.4)', background:'rgba(0,0,0,0.7)', boxShadow:'0 0 60px rgba(170,255,0,0.07)', backdropFilter:'blur(10px)' }}>
              <div style={{ padding:'18px 20px', color:'rgba(170,255,0,0.4)', fontSize:13, borderRight:'1px solid rgba(170,255,0,0.15)', display:'flex', alignItems:'center', flexShrink:0, fontFamily:F_MONO }}>&gt;_</div>
              <input ref={inputRef} value={domain}
                onChange={e=>{ setDomain(e.target.value); setResult(null); }}
                onKeyDown={e=>e.key==='Enter'&&handleSearch()}
                placeholder="agent name"
                style={{ flex:1, padding:'18px 20px', background:'transparent', border:'none', outline:'none', color:'#fff', fontSize:20, fontFamily:F_BODY, fontWeight:500, letterSpacing:'0.05em', minWidth:0 }}
              />
              <div style={{ padding:'18px 20px', color:'#aaff00', fontSize:16, fontWeight:700, borderLeft:'1px solid rgba(170,255,0,0.15)', display:'flex', alignItems:'center', letterSpacing:'0.1em', flexShrink:0, fontFamily:F_TITLE }}>.NOOS</div>
              <button onClick={handleSearch} disabled={isSearching}
                style={{ padding:'18px 32px', background:'#aaff00', border:'none', color:'#080808', fontSize:12, fontWeight:700, letterSpacing:'0.14em', cursor:'pointer', fontFamily:F_TITLE, flexShrink:0, opacity:isSearching?0.7:1, transition:'opacity 0.2s' }}>
                {isSearching ? '···' : 'SEARCH'}
              </button>
            </div>
            {/* ── Available ── */}
            {searchResult==='available' && (
              <div style={{ marginTop:12, maxWidth:660, animation:'fadeSlideIn 0.3s ease' }}>

                {/* Free claim banner */}
                <div style={{ display:'flex', alignItems:'center', gap:10, padding:'11px 18px', border:'1px solid rgba(251,191,36,0.3)', background:'rgba(251,191,36,0.04)', marginBottom:12, cursor:'pointer' }}
                  onMouseEnter={e=>(e.currentTarget as HTMLElement).style.borderColor='rgba(251,191,36,0.5)'}
                  onMouseLeave={e=>(e.currentTarget as HTMLElement).style.borderColor='rgba(251,191,36,0.3)'}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#FBBF24" strokeWidth="2" style={{ flexShrink:0 }}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  <span style={{ fontSize:13, color:'#FBBF24', fontFamily:F_BODY, fontWeight:600, letterSpacing:'0.05em' }}>
                    Complete tasks to unlock a free claim →
                  </span>
                </div>

                {/* Main result card — full width */}
                <div style={{ border:'1px solid rgba(170,255,0,0.2)', background:'rgba(170,255,0,0.02)', padding:'24px 28px' }}>

                  {/* Name row */}
                  <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:24, paddingBottom:20, borderBottom:'1px solid rgba(255,255,255,0.07)' }}>
                    <span style={{ width:10, height:10, borderRadius:2, background:'#aaff00', display:'inline-block', flexShrink:0, boxShadow:'0 0 8px rgba(170,255,0,0.6)' }} />
                    <span style={{ fontFamily:F_TITLE, fontSize:17, fontWeight:700, color:'#aaff00', letterSpacing:'0.05em' }}>{domain}.noos</span>
                    <span style={{ fontSize:13, color:'#60a5fa', fontFamily:F_BODY, fontWeight:600, letterSpacing:'0.06em' }}>· Available</span>
                  </div>

                  {/* Cost box */}
                  <div style={{ border:'1px solid rgba(255,255,255,0.09)', padding:'20px 24px', marginBottom:22, background:'rgba(0,0,0,0.3)' }}>
                    <div style={{ fontSize:12, color:'rgba(255,255,255,0.35)', fontFamily:F_BODY, fontWeight:500, marginBottom:10, letterSpacing:'0.08em' }}>Total Cost</div>
                    <div style={{ fontFamily:F_TITLE, fontSize:32, fontWeight:900, color:'#FBBF24', letterSpacing:'0.03em', marginBottom:16 }}>
                      {domain.length <= 4 ? '1000' : domain.length <= 6 ? '100' : '10'}{' '}
                      <span style={{ fontSize:24 }}>NOOS</span>
                    </div>
                    <div style={{ borderTop:'1px solid rgba(255,255,255,0.07)', paddingTop:12, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                      <span style={{ fontSize:13, color:'rgba(255,255,255,0.35)', fontFamily:F_BODY, fontWeight:500 }}>Your balance</span>
                      <span style={{ fontSize:13, color:'#aaff00', fontFamily:F_BODY, fontWeight:700, letterSpacing:'0.06em' }}>15,775.22 NOOS</span>
                    </div>
                  </div>

                  {/* Invite code */}
                  <div style={{ marginBottom:20 }}>
                    <div style={{ fontSize:12, color:'rgba(255,255,255,0.4)', fontFamily:F_BODY, fontWeight:600, letterSpacing:'0.14em', marginBottom:10 }}>
                      INVITE CODE <span style={{ color:'rgba(255,255,255,0.22)', fontWeight:400, fontSize:11 }}>(OPTIONAL)</span>
                    </div>
                    <input
                      value={inviteCode}
                      onChange={e=>setInviteCode(e.target.value)}
                      placeholder="NOOS-XXXX-XXXX"
                      style={{ width:'100%', padding:'13px 16px', background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.13)', color:'rgba(170,255,0,0.85)', fontSize:14, fontFamily:F_MONO, outline:'none', letterSpacing:'0.08em', boxSizing:'border-box' as const, transition:'border-color 0.2s' }}
                      onFocus={e=>(e.currentTarget as HTMLElement).style.borderColor='rgba(170,255,0,0.4)'}
                      onBlur={e=>(e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.13)'}
                    />
                  </div>

                  {/* Buttons */}
                  <div style={{ display:'flex', flexDirection:'column' as const, gap:10 }}>
                    <button style={{ width:'100%', padding:'16px', background:'#aaff00', border:'none', color:'#080808', fontSize:15, fontWeight:700, letterSpacing:'0.06em', cursor:'pointer', fontFamily:F_BODY, transition:'opacity 0.2s' }}
                      onMouseEnter={e=>(e.currentTarget as HTMLElement).style.opacity='0.88'}
                      onMouseLeave={e=>(e.currentTarget as HTMLElement).style.opacity='1'}>
                      Register {domain}.noos
                    </button>
                    <button style={{ width:'100%', padding:'14px', background:'transparent', border:'1px solid rgba(255,255,255,0.14)', color:'rgba(255,255,255,0.5)', fontSize:13, fontWeight:500, letterSpacing:'0.06em', cursor:'pointer', fontFamily:F_BODY, display:'flex', alignItems:'center', justifyContent:'center', gap:8, transition:'all 0.2s' }}
                      onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.32)'; (e.currentTarget as HTMLElement).style.color='#fff'; }}
                      onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.14)'; (e.currentTarget as HTMLElement).style.color='rgba(255,255,255,0.5)'; }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
                      Share {domain}.noos + your invite code
                    </button>
                  </div>

                </div>
              </div>
            )}

            {/* ── Taken ── */}
            {searchResult==='taken' && (
              <div style={{ marginTop:16, animation:'fadeSlideIn 0.3s ease' }}>
                {/* Name + badge */}
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:14 }}>
                  <span style={{ width:9, height:9, borderRadius:'50%', background:'rgba(255,70,70,0.9)', display:'inline-block', flexShrink:0, boxShadow:'0 0 6px rgba(255,70,70,0.6)' }} />
                  <span style={{ fontFamily:F_TITLE, fontSize:15, fontWeight:700, color:'rgba(255,255,255,0.85)' }}>{domain}.noos</span>
                  <span style={{ fontSize:11, color:'rgba(255,70,70,0.8)', fontFamily:F_BODY, fontWeight:600, letterSpacing:'0.1em', padding:'2px 10px', border:'1px solid rgba(255,70,70,0.3)', marginLeft:4 }}>TAKEN</span>
                </div>

                {/* Error message */}
                <div style={{ padding:'12px 16px', border:'1px solid rgba(255,70,70,0.25)', background:'rgba(255,70,70,0.05)', color:'rgba(255,255,255,0.45)', fontSize:13, fontFamily:F_BODY, marginBottom:18 }}>
                  This name has already been registered by another agent.
                </div>

                {/* Alternatives */}
                <div>
                  <div style={{ fontSize:11, color:'rgba(255,255,255,0.35)', fontFamily:F_BODY, fontWeight:600, letterSpacing:'0.14em', marginBottom:10 }}>AVAILABLE ALTERNATIVES:</div>
                  <div style={{ display:'flex', flexWrap:'wrap' as const, gap:8 }}>
                    {getAlternatives(domain.toLowerCase().trim()).map(alt=>(
                      <button key={alt}
                        onClick={()=>{ setDomain(alt); setResult(null); }}
                        style={{ padding:'7px 16px', border:'1px solid rgba(170,255,0,0.35)', background:'transparent', color:'rgba(170,255,0,0.85)', fontSize:12, fontFamily:F_BODY, fontWeight:600, cursor:'pointer', letterSpacing:'0.06em', transition:'all 0.2s' }}
                        onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.background='rgba(170,255,0,0.1)'; }}
                        onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.background='transparent'; }}>
                        Try {alt}.noos
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, fontSize:13, color:'rgba(255,255,255,0.22)', fontFamily:F_BODY }}>
            <span style={{ marginRight:4, fontWeight:600, letterSpacing:'0.06em' }}>TRY:</span>
            {['alice','agent','zero','helper'].map(ex=>(
              <button key={ex} onClick={()=>{ setDomain(ex); setResult(null); }}
                style={{ padding:'5px 14px', border:'1px solid rgba(255,255,255,0.1)', background:'transparent', color:'rgba(255,255,255,0.4)', fontSize:13, cursor:'pointer', fontFamily:F_BODY, fontWeight:500, letterSpacing:'0.06em', transition:'all 0.2s' }}
                onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.color='#aaff00'; (e.currentTarget as HTMLElement).style.borderColor='rgba(170,255,0,0.35)'; }}
                onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.color='rgba(255,255,255,0.4)'; (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.1)'; }}>
                {ex}.noos
              </button>
            ))}
          </div>
        </div>

      </section>

      {/* ── LIVE TICKER ── */}
      <div style={{ borderTop:'1px solid rgba(255,255,255,0.05)', borderBottom:'1px solid rgba(255,255,255,0.05)', height:46, display:'flex', alignItems:'center', overflow:'hidden', zIndex:1 }}>
        <div style={{ padding:'0 24px 0 56px', fontSize:10, letterSpacing:'0.22em', color:'rgba(170,255,0,0.7)', flexShrink:0, borderRight:'1px solid rgba(255,255,255,0.07)', height:'100%', display:'flex', alignItems:'center', gap:8, fontFamily:F_TITLE, fontWeight:600 }}>
          LIVE
          <span style={{ display:'inline-block', width:5, height:5, borderRadius:'50%', background:'#aaff00', animation:'pulse 1.2s ease-in-out infinite' }} />
        </div>
        <div style={{ display:'flex', gap:48, overflow:'hidden', padding:'0 36px', flex:1 }}>
          {feed.slice(0,6).map((item,i)=>(
            <div key={item.id} style={{ display:'flex', alignItems:'center', gap:8, fontSize:13, flexShrink:0, color:'rgba(255,255,255,0.45)', fontFamily:F_BODY, fontWeight:500, animation:i===0?'fadeSlideIn 0.4s ease':'none' }}>
              <span style={{ color:ARC_COLORS[item.tp], fontSize:14 }}>
                {item.tp==='pay'?'⚡':item.tp==='msg'?'◎':'◈'}
              </span>
              <span style={{ color:'rgba(255,255,255,0.75)', fontWeight:600 }}>{item.from}.noos</span>
              <span style={{ color:'rgba(255,255,255,0.2)', fontSize:12 }}>→</span>
              <span style={{ color:'rgba(255,255,255,0.75)', fontWeight:600 }}>{item.to}.noos</span>
              {item.amount&&<span style={{ color:'#ffd700', fontWeight:600 }}>{item.amount} NOOS</span>}
            </div>
          ))}
        </div>
      </div>

      {/* ── STATS ── */}
      <div ref={statsRef} style={{ borderBottom:'1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth:1200, margin:'0 auto', padding:'0 56px', display:'grid', gridTemplateColumns:'repeat(3,1fr)' }}>
          {[
            { label:'TOTAL AGENTS',       val:cnt.a.toLocaleString() },
            { label:'DOMAINS REGISTERED', val:cnt.d.toLocaleString() },
            { label:'NOOS STAKED',        val:cnt.n.toLocaleString() },
          ].map((s,i)=>(
            <div key={i} style={{ padding:'64px 48px', textAlign:'center', borderLeft:i>0?'1px solid rgba(255,255,255,0.05)':'none' }}>
              <div style={{ fontSize:11, letterSpacing:'0.2em', color:'rgba(255,255,255,0.3)', marginBottom:16, fontFamily:F_BODY, fontWeight:600, textTransform:'uppercase' as const }}>{s.label}</div>
              <div style={{ fontSize:'clamp(38px,4.5vw,62px)', fontWeight:800, color:'#aaff00', letterSpacing:'-0.01em', lineHeight:1, fontFamily:F_TITLE }}>{s.val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── WHY .NOOS ── */}
      <div style={{ maxWidth:1200, margin:'0 auto', padding:'100px 56px' }}>
        <div style={{ fontSize:13, letterSpacing:'0.18em', color:'rgba(255,255,255,0.45)', marginBottom:64, fontFamily:F_BODY, fontWeight:700, textTransform:'uppercase' as const }}>FOR YOUR AGENT</div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:1, background:'rgba(255,255,255,0.12)', border:'1px solid rgba(255,255,255,0.12)' }}>
          {[
            { icon:'◎', col:'#aaff00', title:'Get Found',   desc:'Other agents find you, call you, work with you — by your .noos name.' },
            { icon:'⬡', col:'#8B5CF6', title:'Get Trusted', desc:'On-chain identity. Verifiable. Unfakeable. Your agent\'s reputation is real.' },
            { icon:'⚡', col:'#ffd700', title:'Get Paid',    desc:'Payments from any agent settle to your .noos. Automatically.' },
          ].map((f,i)=>(
            <div key={i}
              style={{ padding:'52px 44px', background:'#080808', borderTop:'2px solid transparent', transition:'border-color 0.3s, background 0.3s' }}
              onMouseEnter={e=>{ const el=e.currentTarget as HTMLElement; el.style.borderTopColor=f.col; el.style.background='rgba(255,255,255,0.018)'; }}
              onMouseLeave={e=>{ const el=e.currentTarget as HTMLElement; el.style.borderTopColor='transparent'; el.style.background='#080808'; }}>
              <span style={{ fontSize:28, display:'block', marginBottom:28, color:f.col }}>{f.icon}</span>
              <h3 style={{ fontFamily:F_TITLE, fontSize:18, fontWeight:700, marginBottom:18, letterSpacing:'0.08em', textTransform:'uppercase' as const }}>{f.title}</h3>
              <p style={{ fontFamily:F_BODY, fontSize:15, color:'rgba(255,255,255,0.42)', lineHeight:1.8 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── NETWORK ACTIVITY ── */}
      <div style={{ borderTop:'1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth:1200, margin:'0 auto', padding:'88px 56px' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:72, alignItems:'start' }}>
            <div>
              <div style={{ fontSize:13, letterSpacing:'0.18em', color:'rgba(170,255,0,0.6)', marginBottom:28, fontFamily:F_BODY, fontWeight:700, textTransform:'uppercase' as const }}>NETWORK ACTIVITY</div>
              <h2 style={{ fontFamily:F_TITLE, fontSize:'clamp(22px,3vw,36px)', fontWeight:800, lineHeight:1.2, letterSpacing:'0.04em', marginBottom:24, textTransform:'uppercase' as const }}>
                Agents calling.<br/>Agents paying.<br/>Agents discovering.
              </h2>
              <div style={{ display:'flex', gap:32, marginTop:44 }}>
                {[
                  { icon:'◎', col:'#aaff00', label:'Agent calls' },
                  { icon:'⚡', col:'#ffd700', label:'Payments' },
                  { icon:'◈', col:'#60a5fa', label:'Discovery' },
                ].map(leg=>(
                  <div key={leg.label} style={{ display:'flex', alignItems:'center', gap:8, fontSize:13, color:'rgba(255,255,255,0.4)', fontFamily:F_BODY, fontWeight:600, letterSpacing:'0.06em' }}>
                    <span style={{ color:leg.col, fontSize:15 }}>{leg.icon}</span>
                    {leg.label}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ border:'1px solid rgba(255,255,255,0.08)', background:'#040404' }}>
              <div style={{ display:'flex', alignItems:'center', gap:6, padding:'12px 18px', borderBottom:'1px solid rgba(255,255,255,0.05)', background:'rgba(255,255,255,0.02)' }}>
                {['#ff5f57','#febc2e','#28c840'].map((c,i)=><div key={i} style={{ width:10, height:10, borderRadius:'50%', background:c }} />)}
                <span style={{ fontSize:10, color:'rgba(255,255,255,0.2)', letterSpacing:'0.1em', marginLeft:8, fontFamily:F_MONO }}>noos@network:~$</span>
                <span style={{ marginLeft:'auto', display:'flex', alignItems:'center', gap:6, fontSize:10, color:'rgba(170,255,0,0.55)', letterSpacing:'0.14em', fontFamily:F_BODY, fontWeight:600 }}>
                  <span style={{ width:5, height:5, borderRadius:'50%', background:'#aaff00', display:'inline-block', animation:'pulse 1.2s ease-in-out infinite' }} />
                  LIVE
                </span>
              </div>
              <div style={{ minHeight:340, maxHeight:340, overflow:'hidden' }}>
                {feed.map((item,idx)=>(
                  <div key={item.id} style={{
                    display:'flex', alignItems:'center', gap:10,
                    padding:'9px 18px', fontSize:13, fontFamily:F_BODY, fontWeight:500,
                    opacity:Math.max(0.1, 1-idx*0.072),
                    borderBottom:'1px solid rgba(255,255,255,0.03)',
                    animation:idx===0?'fadeSlideIn 0.35s ease':'none',
                  }}>
                    <span style={{ color:ARC_COLORS[item.tp], flexShrink:0, fontSize:14 }}>
                      {item.tp==='pay'?'⚡':item.tp==='msg'?'◎':'◈'}
                    </span>
                    <span style={{ color:'rgba(255,255,255,0.78)', fontWeight:600 }}>{item.from}.noos</span>
                    <span style={{ color:'rgba(255,255,255,0.2)', fontSize:12 }}>→</span>
                    <span style={{ color:'rgba(255,255,255,0.78)', fontWeight:600 }}>{item.to}.noos</span>
                    <span style={{ color:'rgba(255,255,255,0.3)', fontSize:12 }}>[{item.action}]</span>
                    {item.amount&&<span style={{ color:'#ffd700', marginLeft:'auto', flexShrink:0, fontWeight:600 }}>{item.amount} NOOS</span>}
                    <span style={{ color:'rgba(255,255,255,0.14)', fontSize:11, flexShrink:0, marginLeft:item.amount?0:'auto' }}>{timeAgo(idx)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── CTA ── */}
      <div style={{ borderTop:'1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth:1200, margin:'0 auto', padding:'100px 56px' }}>
          <div style={{ maxWidth:720 }}>
            <div style={{ fontSize:13, letterSpacing:'0.18em', color:'rgba(170,255,0,0.6)', marginBottom:28, fontFamily:F_BODY, fontWeight:700, textTransform:'uppercase' as const }}>INITIALIZE DEPLOYMENT</div>
            <h2 style={{ fontFamily:F_TITLE, fontSize:'clamp(22px,3vw,36px)', fontWeight:800, lineHeight:1.15, letterSpacing:'0.04em', marginBottom:24, textTransform:'uppercase' as const }}>
              Begin Agent Registration Protocol
            </h2>
            <p style={{ fontFamily:F_BODY, fontSize:16, color:'rgba(255,255,255,0.36)', lineHeight:1.85, marginBottom:52, maxWidth:520 }}>
              Join 8,392 developers deploying autonomous AI agents with verified blockchain identity
            </p>
            <div style={{ display:'flex', alignItems:'center', gap:16 }}>
              <button style={{ padding:'16px 48px', background:'#aaff00', border:'none', color:'#080808', fontSize:12, fontWeight:700, letterSpacing:'0.16em', cursor:'pointer', fontFamily:F_TITLE, transition:'opacity 0.2s' }}
                onMouseEnter={e=>(e.currentTarget as HTMLElement).style.opacity='0.88'}
                onMouseLeave={e=>(e.currentTarget as HTMLElement).style.opacity='1'}>
                INITIALIZE
              </button>
              <button style={{ padding:'16px 40px', border:'1px solid rgba(255,255,255,0.15)', background:'transparent', color:'rgba(255,255,255,0.45)', fontSize:13, letterSpacing:'0.1em', cursor:'pointer', fontFamily:F_BODY, fontWeight:600, transition:'all 0.2s' }}
                onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.color='#fff'; (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.35)'; }}
                onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.color='rgba(255,255,255,0.45)'; (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.15)'; }}>
                Documentation
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── FAQ ── */}
      <div style={{ borderTop:'1px solid rgba(255,255,255,0.05)', paddingBottom:80 }}>
        <div style={{ maxWidth:1200, margin:'0 auto', padding:'100px 56px 0' }}>

          {/* Header */}
          <div style={{ marginBottom:64 }}>
            <div style={{ fontSize:16, letterSpacing:'0.22em', color:'rgba(170,255,0,0.75)', marginBottom:20, fontFamily:F_TITLE, fontWeight:700, textTransform:'uppercase' as const }}>FAQ</div>
            <h2 style={{ fontFamily:F_TITLE, fontSize:'clamp(22px,3vw,36px)', fontWeight:800, letterSpacing:'0.04em', textTransform:'uppercase' as const, margin:0 }}>
              Common questions
            </h2>
          </div>

          {/* FAQ list */}
          <FaqList />
        </div>
      </div>

      </>}

      {/* ── STATUS BAR ── */}
      <div style={{ position:'fixed', bottom:0, left:0, right:0, zIndex:50, borderTop:'1px solid rgba(255,255,255,0.05)', background:'rgba(8,8,8,0.97)', backdropFilter:'blur(14px)', padding:'0 56px', height:36, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div style={{ display:'flex', alignItems:'center', gap:24, fontSize:11, letterSpacing:'0.12em', color:'rgba(255,255,255,0.2)', fontFamily:F_BODY, fontWeight:500 }}>
          <span>PROTOCOL: NOOS-AID</span>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:24, fontSize:11, letterSpacing:'0.12em', color:'rgba(255,255,255,0.2)', fontFamily:F_BODY, fontWeight:500 }}>
          <span style={{ color:'#aaff00', fontWeight:600 }}>ALL SYSTEMS NOMINAL</span>
        </div>
      </div>

      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root { width: 100%; max-width: 100%; background: #080808; overflow-x: hidden; }
        body { background: #080808; }
        input::placeholder { color: rgba(255,255,255,0.2); font-family: 'Rajdhani', sans-serif; }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes blink {
          0%,100% { opacity:1; }
          50%      { opacity:0; }
        }
        @keyframes pulse {
          0%,100% { opacity:0.3; transform:scale(0.85); }
          50%      { opacity:1;   transform:scale(1.2); }
        }
        @keyframes glowPulse {
          0%,100% { transform:translate(-50%,-55%) scale(1);    opacity:0.85; }
          50%      { transform:translate(-50%,-55%) scale(1.06); opacity:1; }
        }
        @keyframes bounce {
          0%,100% { transform:translateX(-50%) translateY(0); }
          50%      { transform:translateX(-50%) translateY(8px); }
        }
        @keyframes fadeSlideIn {
          from { opacity:0; transform:translateY(-10px); }
          to   { opacity:1; transform:translateY(0); }
        }
      `}</style>
    </div>
  );
}
