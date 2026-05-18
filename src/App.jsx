import './App.css'

const clients = [
  {
    name: 'Northstar Architecture',
    owner: 'Maya Patel',
    status: 'On track',
    progress: 82,
    due: '12 days',
    blocker: 'Director sign-off pending',
  },
  {
    name: 'Raven & Co Legal',
    owner: 'Tom Ellis',
    status: 'At risk',
    progress: 57,
    due: '6 days',
    blocker: 'MFA evidence missing',
  },
  {
    name: 'BrightGoods Retail',
    owner: 'Aisha Khan',
    status: 'Ready',
    progress: 96,
    due: '31 days',
    blocker: 'Export pack ready',
  },
]

const controls = [
  {
    title: 'Firewalls & internet gateways',
    detail: 'Confirm boundary firewall, router passwords and default settings.',
    state: 'Complete',
    evidence: 4,
  },
  {
    title: 'Secure configuration',
    detail: 'Device build standard, unsupported software, admin access checks.',
    state: 'Review',
    evidence: 7,
  },
  {
    title: 'User access control',
    detail: 'Joiner/leaver process, MFA, privileged accounts and approval trail.',
    state: 'Missing evidence',
    evidence: 3,
  },
  {
    title: 'Malware protection',
    detail: 'Endpoint protection screenshots and policy confirmation.',
    state: 'Complete',
    evidence: 5,
  },
  {
    title: 'Security update management',
    detail: 'Patch cadence, unsupported OS report, mobile update policy.',
    state: 'Review',
    evidence: 6,
  },
]

const tasks = [
  ['Upload Microsoft 365 MFA screenshot', 'Raven & Co Legal', 'Today', 'High'],
  ['Confirm unsupported Windows devices removed', 'Northstar Architecture', 'Tomorrow', 'Medium'],
  ['Approve board sign-off statement', 'Northstar Architecture', '2 days', 'Medium'],
  ['Generate assessor ZIP export', 'BrightGoods Retail', 'Ready now', 'Low'],
]

function StatusPill({ children }) {
  const label = children.toString().toLowerCase().replaceAll(' ', '-')
  return <span className={`pill pill-${label}`}>{children}</span>
}

function App() {
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand-mark">CD</div>
        <div>
          <p className="eyebrow">MSP workspace</p>
          <h1>CertDock</h1>
        </div>
        <nav>
          <a className="active" href="#overview">Overview</a>
          <a href="#clients">Clients</a>
          <a href="#evidence">Evidence</a>
          <a href="#tasks">Remediation</a>
          <a href="#exports">Exports</a>
        </nav>
        <div className="sidebar-card">
          <strong>Renewal watch</strong>
          <span>7 renewals due in the next 30 days.</span>
          <button>Review pipeline</button>
        </div>
      </aside>

      <section className="content">
        <header className="hero" id="overview">
          <div>
            <p className="eyebrow">Cyber Essentials readiness portal</p>
            <h2>Client certification, evidence and renewals in one calm dashboard.</h2>
            <p className="hero-copy">
              CertDock helps MSPs replace spreadsheet chasing with guided control checklists,
              evidence requests, remediation tasks and assessor-ready export packs.
            </p>
          </div>
          <div className="hero-actions">
            <button className="primary">Add client</button>
            <button className="secondary">Preview export</button>
          </div>
        </header>

        <section className="metric-grid" aria-label="Portfolio metrics">
          <article>
            <span>Managed clients</span>
            <strong>24</strong>
            <small>+4 this month</small>
          </article>
          <article>
            <span>Average readiness</span>
            <strong>78%</strong>
            <small>11 points above last cycle</small>
          </article>
          <article>
            <span>Evidence items</span>
            <strong>183</strong>
            <small>34 need review</small>
          </article>
          <article>
            <span>At-risk renewals</span>
            <strong>3</strong>
            <small>Due inside 14 days</small>
          </article>
        </section>

        <section className="dashboard-grid">
          <article className="panel large" id="clients">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Client portfolio</p>
                <h3>Renewal command centre</h3>
              </div>
              <button className="ghost">View all</button>
            </div>
            <div className="client-list">
              {clients.map((client) => (
                <div className="client-row" key={client.name}>
                  <div>
                    <strong>{client.name}</strong>
                    <span>Owner: {client.owner} · Due in {client.due}</span>
                  </div>
                  <div className="progress-wrap">
                    <div className="progress-track">
                      <span style={{ width: `${client.progress}%` }} />
                    </div>
                    <small>{client.progress}%</small>
                  </div>
                  <StatusPill>{client.status}</StatusPill>
                  <span className="blocker">{client.blocker}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="panel">
            <p className="eyebrow">Positioning</p>
            <h3>Built for the wedge</h3>
            <ul className="tick-list">
              <li>White-label client portal for small MSPs.</li>
              <li>Evidence-first, not endpoint-suite-first.</li>
              <li>Renewal memory: what changed since last year?</li>
              <li>Assessor pack export instead of messy folders.</li>
            </ul>
          </article>
        </section>

        <section className="dashboard-grid">
          <article className="panel" id="evidence">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Active client</p>
                <h3>Raven & Co Legal</h3>
              </div>
              <StatusPill>At risk</StatusPill>
            </div>
            <div className="readiness-ring">
              <div>57%</div>
              <span>Cyber Essentials ready</span>
            </div>
            <button className="primary full">Request missing evidence</button>
          </article>

          <article className="panel large">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Five technical controls</p>
                <h3>Evidence checklist</h3>
              </div>
              <button className="ghost">Download gap report</button>
            </div>
            <div className="control-list">
              {controls.map((control) => (
                <div className="control-row" key={control.title}>
                  <div>
                    <strong>{control.title}</strong>
                    <span>{control.detail}</span>
                  </div>
                  <small>{control.evidence} files</small>
                  <StatusPill>{control.state}</StatusPill>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="dashboard-grid">
          <article className="panel large" id="tasks">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Remediation</p>
                <h3>Tasks that unblock certification</h3>
              </div>
              <button className="ghost">Assign task</button>
            </div>
            <div className="task-table">
              {tasks.map(([task, client, due, priority]) => (
                <div className="task-row" key={task}>
                  <strong>{task}</strong>
                  <span>{client}</span>
                  <span>{due}</span>
                  <StatusPill>{priority}</StatusPill>
                </div>
              ))}
            </div>
          </article>

          <article className="panel" id="exports">
            <p className="eyebrow">Assessor handoff</p>
            <h3>Export pack</h3>
            <p>
              Package answers, evidence, policies and open exceptions into a tidy ZIP/PDF bundle
              for review or client sign-off.
            </p>
            <div className="export-card">
              <span>Raven-Co-Legal-CE-Pack.zip</span>
              <strong>72 MB</strong>
            </div>
            <button className="secondary full">Generate preview</button>
          </article>
        </section>
      </section>
    </main>
  )
}

export default App
