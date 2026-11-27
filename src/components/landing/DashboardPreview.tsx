import { Activity, Bell, ChartNoAxesCombined, CircleCheck, LayoutDashboard, MessagesSquare, Settings, UsersRound } from 'lucide-react'
import { Brand } from '../layout/Brand'
import { TrendLine } from './ProductIllustrations'

const navigation = [
  { icon: LayoutDashboard, label: 'Overview' },
  { icon: MessagesSquare, label: 'Inbox' },
  { icon: UsersRound, label: 'Customers' },
  { icon: Activity, label: 'Workflows' },
  { icon: ChartNoAxesCombined, label: 'Reports' },
]

const activities = [
  { initials: 'MC', name: 'Maya Chen', action: 'Replied to a note from Acme Studio', time: '10:20 AM' },
  { initials: 'JR', name: 'Jordan Reed', action: 'Shared a follow-up with Forma Labs', time: '10:05 AM' },
  { initials: 'SP', name: 'Samira Patel', action: 'Closed a Fieldwork conversation', time: '9:45 AM' },
]

export function DashboardPreview() {
  return (
    <figure className="product-window" aria-label="Illustrative Northstar dashboard preview">
      <div className="product-layout">
        <aside className="product-rail" aria-hidden="true">
          <Brand variant="preview" />
          <ul>
            {navigation.map(({ icon: Icon, label }) => (
              <li key={label}><Icon size={13} /><span>{label}</span></li>
            ))}
          </ul>
          <div className="rail-bottom"><Settings size={13} /><span>Settings</span></div>
        </aside>
        <div className="product-main">
          <div className="product-heading">
            <div><h2>Dashboard</h2><p>A shared view of your customer work</p></div>
            <span className="preview-badge">Workspace overview</span>
          </div>
          <div className="preview-summary">
            <div><span>Open conversations</span><strong>128 <em>+12.8%</em></strong><TrendLine /></div>
            <div><span>Response time</span><strong>2.4 <small>hrs</small></strong><TrendLine /></div>
            <div><span>Customer happiness</span><strong>94<small>%</small></strong><TrendLine /></div>
          </div>
          <div className="preview-content">
            <div className="preview-activity">
              <h3>Recent activity</h3>
              {activities.map(({ initials, name, action, time }) => (
                <div className="preview-activity-row" key={name}>
                  <span className="mini-avatar" aria-hidden="true">{initials}</span>
                  <span><strong>{name}</strong><small>{action}</small></span>
                  <time>{time}</time>
                </div>
              ))}
            </div>
            <div className="preview-chart">
              <div><h3>Team pulse</h3><span>Last 7 days</span></div>
              <TrendLine />
              <p><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></p>
            </div>
          </div>
          <div className="preview-tasks">
            <h3>Upcoming follow-ups</h3>
            <p><CircleCheck size={13} /> Acme Studio check-in <span>Complete</span></p>
            <p><Bell size={13} /> Forma Labs renewal <span>Tomorrow</span></p>
          </div>
        </div>
      </div>
    </figure>
  )
}
