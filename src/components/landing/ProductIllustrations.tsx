import { BellRing, Check, Circle, CircleCheck, Plus } from 'lucide-react'

export type Illustration = 'inbox' | 'pulse' | 'workflow' | 'reminder' | 'ownership' | 'customer' | 'invite' | 'handoff' | 'progress'

const teammateInitials = ['MC', 'JR', 'SP', 'EJ']

export function MiniAvatars() {
  return (
    <span className="avatar-stack" aria-hidden="true">
      {teammateInitials.map((initials) => <span className="mini-avatar" key={initials}>{initials}</span>)}
    </span>
  )
}

export function TrendLine() {
  const line = 'M0 63 C13 65 22 46 36 48 S54 57 66 46 S83 27 96 33 S112 55 124 43 S142 17 154 26 S171 46 185 34 S205 13 220 12'

  return (
    <svg className="trend-line" viewBox="0 0 220 70" aria-hidden="true" preserveAspectRatio="none">
      <path className="trend-area" d={`${line} V70 H0 Z`} />
      <path className="trend-secondary" d={line} transform="translate(0 13) scale(1 .85)" />
      <path className="trend-primary" d={line} />
    </svg>
  )
}

export function ProductIllustration({ type }: { type: Illustration }) {
  let content

  switch (type) {
    case 'inbox':
      content = <>
        <div className="mini-panel mini-message"><span className="mini-avatar">MC</span><span><strong>Maya Chen</strong><small>Shared an account update</small></span></div>
        <div className="mini-panel mini-message"><span className="mini-avatar">JR</span><span><strong>Jordan Reed</strong><small>Replied to a follow-up</small></span></div>
      </>
      break
    case 'pulse':
      content = <div className="mini-panel mini-metrics">
        <div><span>Response time<strong>2.4 hrs</strong></span><span>Happiness<strong>94%</strong></span></div>
        <TrendLine />
      </div>
      break
    case 'workflow':
      content = <div className="mini-panel mini-checklist">
        <span><CircleCheck size={12} /> Capture conversation</span>
        <span><Circle size={12} /> Assign an owner</span>
        <span><Circle size={12} /> Schedule a follow-up</span>
      </div>
      break
    case 'reminder':
      content = <div className="mini-panel mini-message">
        <BellRing size={15} /><span><strong>Follow up with Acme Studio</strong><small>Today at 2:30 PM</small></span>
      </div>
      break
    case 'ownership':
      content = <>
        <div className="mini-panel mini-team"><MiniAvatars /><span>Customer team</span></div>
        <div className="mini-panel mini-team mini-team--offset"><Check size={13} /><span>Owner assigned</span></div>
      </>
      break
    case 'customer':
      content = <div className="mini-panel mini-customer">
        <strong>Acme Studio</strong><small>Customer overview</small>
        <span><span className="mini-avatar">MC</span> Maya Chen · Account owner</span>
      </div>
      break
    case 'invite':
      content = <div className="mini-panel mini-customer">
        <strong>Team invitations</strong><span><MiniAvatars /><Plus size={13} /> Invite</span>
      </div>
      break
    case 'handoff':
      content = <>
        <div className="mini-panel mini-message"><span className="mini-avatar">SP</span><strong>New conversation</strong></div>
        <div className="mini-panel mini-message mini-team--offset"><Check size={13} /><strong>Next step assigned</strong></div>
      </>
      break
    case 'progress':
      content = <div className="mini-panel mini-progress">
        <span>Follow-ups complete</span><i style={{ width: '78%' }} />
        <span>Milestones reached</span><i style={{ width: '63%' }} />
      </div>
      break
  }

  return <div className="product-illustration" aria-hidden="true">{content}</div>
}
