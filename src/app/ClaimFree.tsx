import { useState } from 'react';

const F_TITLE = "'Orbitron', sans-serif";
const F_BODY  = "'Rajdhani', sans-serif";
const F_MONO  = "'Courier New', monospace";
const GREEN   = '#aaff00';
const BORDER  = '1px solid rgba(255,255,255,0.08)';

// ── Task definitions ──────────────────────────────────────────────────────────
interface Task {
  id: string;
  icon: JSX.Element;
  title: string;
  desc: string;
  action: 'button' | 'input';
  actionLabel?: string;
  placeholder?: string;
}

const TASKS: Task[] = [
  {
    id: 'wallet',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="7" width="20" height="14" rx="2"/>
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
        <circle cx="12" cy="14" r="1.5" fill="currentColor"/>
      </svg>
    ),
    title: 'Connect Wallet',
    desc: 'Sign in to your wallet',
    action: 'button',
    actionLabel: 'CONNECT',
  },
  {
    id: 'twitter',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    title: 'Follow NOOS on X',
    desc: 'Follow @NoosProtocol to stay updated',
    action: 'button',
    actionLabel: 'FOLLOW',
  },
  {
    id: 'discord',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.08.114 18.1.132 18.11a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
      </svg>
    ),
    title: 'Join Discord',
    desc: 'Join our Discord community',
    action: 'button',
    actionLabel: 'JOIN',
  },
  {
    id: 'telegram',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    ),
    title: 'Join Telegram',
    desc: 'Join our Telegram group',
    action: 'button',
    actionLabel: 'JOIN',
  },
  {
    id: 'tweet',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
    title: 'Post a Tweet',
    desc: 'Share about NOOS on X and submit the tweet URL',
    action: 'input',
    placeholder: 'https://x.com/...',
    actionLabel: 'SUBMIT',
  },
];

// ── Task card ─────────────────────────────────────────────────────────────────
function TaskCard({ task, done, onComplete }: { task: Task; done: boolean; onComplete: () => void }) {
  const [inputVal, setInputVal] = useState('');

  return (
    <div style={{
      padding: '24px 28px',
      border: done ? '1px solid rgba(170,255,0,0.3)' : BORDER,
      background: done ? 'rgba(170,255,0,0.04)' : 'rgba(255,255,255,0.015)',
      position: 'relative',
      transition: 'all 0.3s',
    }}>
      {/* Completed overlay checkmark */}
      {done && (
        <div style={{ position:'absolute', top:20, right:24, display:'flex', alignItems:'center', gap:6 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          <span style={{ fontFamily:F_BODY, fontSize:12, fontWeight:700, color:GREEN, letterSpacing:'0.12em' }}>COMPLETED</span>
        </div>
      )}

      {/* Icon */}
      <div style={{ color: done ? GREEN : 'rgba(255,255,255,0.55)', marginBottom:14 }}>
        {task.icon}
      </div>

      {/* Title */}
      <h3 style={{ fontFamily:F_TITLE, fontSize:16, fontWeight:700, color: done ? GREEN : '#fff', marginBottom:6, letterSpacing:'0.04em' }}>
        {task.title}
      </h3>

      {/* Desc */}
      <p style={{ fontFamily:F_BODY, fontSize:14, color:'rgba(255,255,255,0.42)', marginBottom:20, lineHeight:1.5 }}>
        {task.desc}
      </p>

      {/* Action */}
      {task.action === 'button' && (
        <button
          onClick={onComplete}
          disabled={done}
          style={{
            width:'100%', padding:'12px',
            background: done ? 'rgba(170,255,0,0.08)' : GREEN,
            border: done ? '1px solid rgba(170,255,0,0.3)' : 'none',
            color: done ? 'rgba(170,255,0,0.5)' : '#080808',
            fontSize:13, fontWeight:700, letterSpacing:'0.14em',
            cursor: done ? 'default' : 'pointer',
            fontFamily:F_TITLE,
            transition:'all 0.2s',
          }}
          onMouseEnter={e=>{ if(!done) (e.currentTarget as HTMLElement).style.opacity='0.88'; }}
          onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.opacity='1'; }}>
          {done ? '✓ ' + task.actionLabel : task.actionLabel}
        </button>
      )}

      {task.action === 'input' && (
        <div style={{ display:'flex', gap:8 }}>
          <input
            value={inputVal}
            onChange={e=>setInputVal(e.target.value)}
            placeholder={task.placeholder}
            disabled={done}
            style={{
              flex:1, padding:'11px 14px',
              background:'rgba(255,255,255,0.04)',
              border: done ? '1px solid rgba(170,255,0,0.2)' : BORDER,
              color: done ? 'rgba(170,255,0,0.5)' : '#fff',
              fontSize:13, fontFamily:F_MONO,
              outline:'none',
              cursor: done ? 'default' : 'text',
            }}
          />
          <button
            onClick={()=>{ if(inputVal.trim()) onComplete(); }}
            disabled={done || !inputVal.trim()}
            style={{
              padding:'11px 20px',
              background: done ? 'rgba(170,255,0,0.08)' : GREEN,
              border: done ? '1px solid rgba(170,255,0,0.3)' : 'none',
              color: done ? 'rgba(170,255,0,0.5)' : '#080808',
              fontSize:12, fontWeight:700, letterSpacing:'0.12em',
              cursor: done ? 'default' : 'pointer',
              fontFamily:F_TITLE, flexShrink:0,
              opacity: (!done && !inputVal.trim()) ? 0.4 : 1,
              transition:'all 0.2s',
            }}>
            {done ? '✓' : task.actionLabel}
          </button>
        </div>
      )}
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export default function ClaimFree() {
  const [completed, setCompleted] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setCompleted(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const total = TASKS.length;
  const done  = completed.size;
  const allDone = done === total;

  return (
    <div style={{ maxWidth:1100, margin:'0 auto', padding:'92px 56px 80px', position:'relative', zIndex:1 }}>

      {/* ── Hero banner ── */}
      <div style={{ border:BORDER, padding:'40px 48px', marginBottom:32, background:'rgba(255,255,255,0.012)', position:'relative', overflow:'hidden' }}>
        {/* Glow */}
        <div style={{ position:'absolute', top:-60, left:-60, width:300, height:300, borderRadius:'50%', background:'radial-gradient(circle,rgba(170,255,0,0.06),transparent 70%)', pointerEvents:'none' }}/>

        <div style={{ fontSize:11, letterSpacing:'0.22em', color:'rgba(170,255,0,0.65)', marginBottom:20, fontFamily:F_BODY, fontWeight:700, textTransform:'uppercase' as const }}>
          AGENT IDENTITY SYSTEM
        </div>
        <h1 style={{ fontFamily:F_TITLE, fontSize:'clamp(28px,4vw,52px)', fontWeight:300, color:'rgba(255,255,255,0.5)', lineHeight:1.1, margin:'0 0 4px', letterSpacing:'0.02em', textTransform:'uppercase' as const }}>
          Claim your free
        </h1>
        <h1 style={{ fontFamily:F_TITLE, fontSize:'clamp(28px,4vw,52px)', fontWeight:800, color:'#fff', lineHeight:1.1, margin:'0 0 28px', letterSpacing:'0.02em', textTransform:'uppercase' as const }}>
          .noos Agent ID
        </h1>
        <div style={{ width:40, height:2, background:'linear-gradient(90deg,transparent,rgba(170,255,0,0.6),transparent)', marginBottom:24 }}/>
        <p style={{ fontFamily:F_BODY, fontSize:15, color:'rgba(255,255,255,0.4)', maxWidth:580, lineHeight:1.75 }}>
          Complete eligible tasks to claim a free <span style={{ color:GREEN }}>.noos</span> (minimum 5 characters).
          Each address can claim once only.
        </p>
      </div>

      {/* ── Task Progress ── */}
      <div style={{ border:BORDER, marginBottom:32, background:'rgba(255,255,255,0.012)' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'18px 28px', borderBottom:BORDER }}>
          <span style={{ fontFamily:F_TITLE, fontSize:14, fontWeight:700, letterSpacing:'0.1em', color:'#fff' }}>
            Task Progress
          </span>
          <span style={{ fontFamily:F_BODY, fontSize:14, fontWeight:700, color:GREEN, letterSpacing:'0.08em' }}>
            {done}/{total} Completed
          </span>
        </div>

        {/* Progress bar */}
        <div style={{ padding:'20px 28px' }}>
          <div style={{ height:4, background:'rgba(255,255,255,0.07)', borderRadius:2, overflow:'hidden' }}>
            <div style={{
              height:'100%',
              width:`${(done/total)*100}%`,
              background:`linear-gradient(90deg,${GREEN},rgba(170,255,0,0.6))`,
              borderRadius:2,
              transition:'width 0.4s ease',
              boxShadow:`0 0 8px rgba(170,255,0,0.4)`,
            }}/>
          </div>

          {/* Step dots */}
          <div style={{ display:'flex', justifyContent:'space-between', marginTop:10 }}>
            {TASKS.map((t,i)=>(
              <div key={t.id} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:4 }}>
                <div style={{
                  width:10, height:10, borderRadius:'50%',
                  background: completed.has(t.id) ? GREEN : 'rgba(255,255,255,0.15)',
                  border: `2px solid ${completed.has(t.id) ? GREEN : 'rgba(255,255,255,0.1)'}`,
                  boxShadow: completed.has(t.id) ? `0 0 6px ${GREEN}` : 'none',
                  transition:'all 0.3s',
                }}/>
                <span style={{ fontFamily:F_BODY, fontSize:10, color:'rgba(255,255,255,0.3)', letterSpacing:'0.06em' }}>
                  {String(i+1).padStart(2,'0')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── All done banner ── */}
      {allDone && (
        <div style={{ border:'1px solid rgba(170,255,0,0.4)', background:'rgba(170,255,0,0.06)', padding:'20px 28px', marginBottom:32, display:'flex', alignItems:'center', justifyContent:'space-between', animation:'fadeSlideIn 0.4s ease' }}>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <span style={{ width:10, height:10, borderRadius:'50%', background:GREEN, display:'inline-block', boxShadow:`0 0 8px ${GREEN}` }}/>
            <span style={{ fontFamily:F_BODY, fontSize:15, fontWeight:700, color:GREEN, letterSpacing:'0.06em' }}>
              All tasks completed — you're eligible to claim!
            </span>
          </div>
          <button style={{ padding:'12px 32px', background:GREEN, border:'none', color:'#080808', fontSize:13, fontWeight:700, letterSpacing:'0.12em', cursor:'pointer', fontFamily:F_TITLE, transition:'opacity 0.2s' }}
            onMouseEnter={e=>(e.currentTarget as HTMLElement).style.opacity='0.88'}
            onMouseLeave={e=>(e.currentTarget as HTMLElement).style.opacity='1'}>
            CLAIM FREE .NOOS
          </button>
        </div>
      )}

      {/* ── Task grid ── */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
        {TASKS.map(task=>(
          <TaskCard
            key={task.id}
            task={task}
            done={completed.has(task.id)}
            onComplete={()=>toggle(task.id)}
          />
        ))}
      </div>

    </div>
  );
}
