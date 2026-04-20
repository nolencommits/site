'use client'

import { useState, useEffect, useRef } from 'react'
import FloatingOrbs from '../components/FloatingOrbs'

const STEPS = [
  {
    section: 'Admin Dashboard',
    title: 'Welcome, Administrator',
    description: 'This is your command center. You have final authority over every action on this platform — no alert fires, no lockdown triggers, and no module activates without administrator approval. Everything flows through you.',
    hint: 'Explore the live overview below.',
    demo: 'dashboard',
  },
  {
    section: 'Admin Dashboard',
    title: 'Administrator Authority',
    description: 'Notice the "Admin Override" badge on your account. This means you can cancel any alert, override any staff action, and unlock any door regardless of what triggered a lockdown. Staff can request — only you can confirm.',
    hint: 'Click "Active Visitors" to continue.',
    demo: 'dashboard-click',
    requireClick: 'visitors',
  },
  {
    section: 'Emergency Protocols',
    title: 'The 5 Standard Protocols',
    description: 'Your system supports all 5 standard school safety protocols — Hold, Secure, Lockdown, Shelter, and Evacuate. Each has a distinct scope, response, and notification chain. Tap each protocol to learn what it means.',
    hint: 'Tap each protocol card to read about it.',
    demo: 'protocols',
    requireClick: 'protocols-all',
  },
  {
    section: 'Emergency Protocols',
    title: 'Initiating a Lockdown',
    description: 'Lockdown is the most severe protocol — all exterior doors lock, all movement stops, lights go dark, and a campus-wide alert fires instantly to every device. Staff, parents, and local authorities are notified in under 10 seconds.',
    hint: 'Press the Lockdown button to see the full alert sequence.',
    demo: 'lockdown-ready',
    requireClick: 'lockdown',
  },
  {
    section: 'Emergency Protocols',
    title: 'Lockdown Active',
    description: 'The alert has fired. Every staff member\'s device is buzzing right now. Parents are receiving SMS. Doors are locking. You can monitor every room\'s status in real time and communicate with staff through the secure channel.',
    hint: 'Watch the alert propagate, then press All Clear to end the drill.',
    demo: 'lockdown-active',
    requireClick: 'allclear',
  },
  {
    section: 'Emergency Protocols',
    title: 'Other Protocol Types',
    description: 'Hold keeps students in classrooms for a hallway issue. Secure locks exterior doors while school continues normally inside. Shelter means a weather or environmental threat. Evacuate clears the building entirely.',
    hint: 'Press Next to continue.',
    demo: 'other-protocols',
  },
  {
    section: 'Communication',
    title: 'Sending Alerts & Announcements',
    description: 'Beyond emergencies, the communication hub lets you broadcast to staff, parents, or both — instantly via push, SMS, and email simultaneously. Every message is logged with full delivery receipts.',
    hint: 'Select a group, write a message, and send it.',
    demo: 'comms',
    requireClick: 'send',
  },
  {
    section: 'Communication',
    title: 'Notification Audit Trail',
    description: 'Every single notification — emergency or routine — is timestamped and logged. You can see exactly who received it, who opened it, and who missed it. This protects you legally and operationally.',
    hint: 'Press Next to continue.',
    demo: 'comms-history',
  },
  {
    section: 'Settings & Modules',
    title: 'Module Control Center',
    description: 'Your platform is fully modular. Toggle individual features on or off for your school without affecting others. Each module can be enabled or disabled instantly — only administrators can change these settings.',
    hint: 'Toggle some modules on and off to see how it works.',
    demo: 'settings',
    requireClick: 'settings-toggled',
  },
  {
    section: 'Settings & Modules',
    title: 'Permission Levels',
    description: 'You control what each role can see and do. Staff can request a lockdown but cannot confirm it. Teachers can send classroom alerts but not campus-wide ones. Parents receive — they never initiate. You hold final authority on every action.',
    hint: 'Press Next to finish.',
    demo: 'permissions',
  },
  {
    section: 'Complete',
    title: "You're ready.",
    description: "You've completed the administrator walkthrough. Your school is in good hands. A Tailored Solutions team member will reach out within one business day to complete your live configuration.",
    hint: null,
    demo: 'complete',
  },
]

const SECTIONS = ['Admin Dashboard', 'Emergency Protocols', 'Communication', 'Settings & Modules', 'Complete']

const PROTOCOLS = [
  { id: 'hold', label: 'Hold', color: 'bg-amber-100 border-amber-300 text-amber-800', dot: 'bg-amber-400', desc: 'Keep students in classrooms. No hallway movement. Used for minor internal incidents like a fight or medical emergency in the hallway.', icon: 'back_hand' },
  { id: 'secure', label: 'Secure', color: 'bg-orange-100 border-orange-300 text-orange-800', dot: 'bg-orange-400', desc: 'Lock exterior doors. Normal school operations continue inside. Used when there is a threat in the surrounding community but not inside the school.', icon: 'lock' },
  { id: 'lockdown', label: 'Lockdown', color: 'bg-red-100 border-red-300 text-red-800', dot: 'bg-red-500', desc: 'Immediate threat inside or near the building. All doors lock, lights off, everyone hides. Maximum alert sent to all staff, parents, and 911.', icon: 'crisis_alert' },
  { id: 'shelter', label: 'Shelter', color: 'bg-blue-100 border-blue-300 text-blue-800', dot: 'bg-blue-400', desc: 'Environmental or weather threat. Students and staff move to designated shelter areas — tornado, gas leak, or hazmat situation nearby.', icon: 'home_repair_service' },
  { id: 'evacuate', label: 'Evacuate', color: 'bg-purple-100 border-purple-300 text-purple-800', dot: 'bg-purple-400', desc: 'Clear the building immediately. Used for fire, bomb threat, or structural emergency. All staff report headcounts to the command post.', icon: 'directions_run' },
]

function DashboardDemo({ onCardClick, clicked }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Lincoln High School</span>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-50 border border-sky-200">
          <span className="material-symbols-outlined text-sky-500 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
          <span className="text-xs font-black text-sky-600">Admin Override</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[
          { id: 'visitors', label: 'Active Visitors', value: '12', status: 'green', icon: 'person' },
          { id: 'alerts', label: 'Open Alerts', value: '0', status: 'green', icon: 'notifications' },
          { id: 'staff', label: 'Staff On Site', value: '68', status: 'green', icon: 'groups' },
          { id: 'doors', label: 'Door Sensors', value: '2 offline', status: 'yellow', icon: 'door_front' },
        ].map(c => (
          <button key={c.id} onClick={() => onCardClick(c.id)}
            className={`p-4 rounded-2xl border text-left transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${clicked === c.id ? 'bg-sky-50 border-sky-200' : 'bg-white/70 border-white hover:border-slate-200'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="material-symbols-outlined text-slate-400 text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>{c.icon}</span>
              <span className={`w-2 h-2 rounded-full ${c.status === 'green' ? 'bg-green-400' : 'bg-yellow-400'}`}></span>
            </div>
            <div className="text-xl font-black text-slate-800">{c.value}</div>
            <div className="text-xs text-slate-500 font-medium mt-0.5">{c.label}</div>
          </button>
        ))}
      </div>
      <div className="p-4 rounded-2xl bg-white/70 border border-white space-y-2">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Recent Activity</div>
        {[
          { time: '8:42 AM', text: 'Visitor John Smith checked in', dot: 'bg-green-400' },
          { time: '8:31 AM', text: 'Staff alert sent — all departments', dot: 'bg-sky-400' },
          { time: '8:15 AM', text: 'Door sensor B-12 went offline', dot: 'bg-yellow-400' },
        ].map((item, i) => (
          <div key={i} className="flex items-start gap-3 py-1.5 border-b border-slate-100 last:border-0">
            <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${item.dot}`}></span>
            <div>
              <div className="text-xs font-semibold text-slate-700">{item.text}</div>
              <div className="text-xs text-slate-400">{item.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProtocolsDemo({ onAction, actionState }) {
  const [viewed, setViewed] = useState(new Set())
  const [active, setActive] = useState(null)

  function tap(id) {
    setActive(id)
    const next = new Set(viewed)
    next.add(id)
    setViewed(next)
    if (next.size === PROTOCOLS.length) onAction('protocols-all')
  }

  const activeP = PROTOCOLS.find(p => p.id === active)

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Emergency Protocols</span>
        <span className="text-xs font-bold text-slate-400">{viewed.size}/5 viewed</span>
      </div>
      <div className="flex flex-col gap-2">
        {PROTOCOLS.map(p => (
          <button key={p.id} onClick={() => tap(p.id)}
            className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition-all duration-200 hover:scale-[1.01] ${active === p.id ? p.color : 'bg-white/70 border-white hover:border-slate-200'}`}>
            <span className={`material-symbols-outlined text-xl ${active === p.id ? '' : 'text-slate-400'}`} style={{ fontVariationSettings: "'FILL' 1" }}>{p.icon}</span>
            <div className="flex-1">
              <div className="text-sm font-black">{p.label}</div>
              {active === p.id && <div className="text-xs mt-0.5 leading-relaxed">{p.desc}</div>}
            </div>
            <div className={`w-2 h-2 rounded-full flex-shrink-0 ${viewed.has(p.id) ? 'bg-green-400' : 'bg-slate-200'}`}></div>
          </button>
        ))}
      </div>
      {viewed.size < 5 && (
        <p className="text-xs text-slate-400 text-center">Tap all 5 protocols to continue</p>
      )}
    </div>
  )
}

function LockdownReadyDemo({ onLockdown }) {
  return (
    <div className="space-y-3">
      <div className="p-3 rounded-2xl bg-white/70 border border-white flex items-center justify-between">
        <div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Current Protocol</div>
          <div className="text-sm font-black text-green-600 mt-0.5">Normal Operations</div>
        </div>
        <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></span>
      </div>
      <div className="p-4 rounded-2xl bg-white/70 border border-white space-y-2">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Initiate Protocol</div>
        <button onClick={onLockdown} className="w-full py-4 rounded-2xl bg-red-500 hover:bg-red-600 active:scale-[0.98] text-white font-black text-base transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-200">
          <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>crisis_alert</span>
          LOCKDOWN
        </button>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'Hold', color: 'bg-amber-50 border-amber-200 text-amber-700' },
            { label: 'Secure', color: 'bg-orange-50 border-orange-200 text-orange-700' },
            { label: 'Shelter', color: 'bg-blue-50 border-blue-200 text-blue-700' },
            { label: 'Evacuate', color: 'bg-purple-50 border-purple-200 text-purple-700' },
          ].map(b => (
            <button key={b.label} className={`py-2.5 rounded-xl border font-bold text-xs transition-all hover:scale-[1.02] ${b.color}`}>{b.label}</button>
          ))}
        </div>
      </div>
      <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-2">
        <span className="material-symbols-outlined text-slate-400 text-base" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
        <span className="text-xs text-slate-500 font-semibold">Admin confirmation required for Lockdown</span>
      </div>
    </div>
  )
}

function LockdownActiveDemo({ onAllClear }) {
  const [elapsed, setElapsed] = useState(0)
  const [phase, setPhase] = useState(0)
  const [buzz, setBuzz] = useState(true)

  useEffect(() => {
    const t = setInterval(() => setElapsed(e => e + 1), 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => setPhase(2), 2200),
      setTimeout(() => setPhase(3), 4000),
      setTimeout(() => setBuzz(false), 3000),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  const mins = String(Math.floor(elapsed / 60)).padStart(2, '0')
  const secs = String(elapsed % 60).padStart(2, '0')

  return (
    <div className="space-y-3">
      <div className={`p-4 rounded-2xl border-2 flex items-center justify-between transition-all duration-500 ${buzz ? 'bg-red-500 border-red-600 animate-pulse' : 'bg-red-50 border-red-300'}`}>
        <div className="flex items-center gap-2">
          <span className={`material-symbols-outlined text-2xl ${buzz ? 'text-white' : 'text-red-500'}`} style={{ fontVariationSettings: "'FILL' 1" }}>crisis_alert</span>
          <span className={`font-black text-lg tracking-widest ${buzz ? 'text-white' : 'text-red-600'}`}>LOCKDOWN</span>
        </div>
        <span className={`font-mono font-black text-lg ${buzz ? 'text-white' : 'text-red-500'}`}>{mins}:{secs}</span>
      </div>

      <div className="space-y-2">
        {[
          { label: 'Campus Alert Fired', done: phase >= 1, color: 'text-red-600', icon: 'notifications_active' },
          { label: '142 Staff Devices Buzzing', done: phase >= 2, color: 'text-orange-600', icon: 'phone_in_talk' },
          { label: '847 Parents Notified via SMS', done: phase >= 3, color: 'text-amber-600', icon: 'sms' },
        ].map((s, i) => (
          <div key={i} className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-500 ${s.done ? 'bg-white/80 border-white' : 'bg-white/30 border-white/40 opacity-40'}`}>
            <span className={`material-symbols-outlined text-lg ${s.done ? s.color : 'text-slate-300'}`} style={{ fontVariationSettings: "'FILL' 1" }}>{s.icon}</span>
            <span className={`text-sm font-bold ${s.done ? 'text-slate-800' : 'text-slate-400'}`}>{s.label}</span>
            {s.done && <span className="ml-auto text-green-500 material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        {[{ label: 'Doors Locked', val: '42/42', color: 'text-green-600' }, { label: 'Rooms Secured', val: '38/38', color: 'text-green-600' }, { label: 'Unaccounted', val: '0', color: 'text-green-600' }].map((s, i) => (
          <div key={i} className="p-3 rounded-xl bg-white/70 border border-white">
            <div className={`text-base font-black ${s.color}`}>{s.val}</div>
            <div className="text-xs text-slate-400">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-2">
        <span className="material-symbols-outlined text-amber-500 text-base mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
        <span className="text-xs font-bold text-amber-700">Only you can lift this lockdown. Staff and parents cannot cancel alerts.</span>
      </div>

      <button onClick={onAllClear} className="w-full py-3 rounded-2xl bg-green-500 hover:bg-green-600 text-white font-black transition-all active:scale-[0.98] flex items-center justify-center gap-2">
        <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
        All Clear — Admin Override
      </button>
    </div>
  )
}

function OtherProtocolsDemo() {
  const [active, setActive] = useState(null)
  return (
    <div className="space-y-3">
      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Protocol Comparison</div>
      {[
        { label: 'Hold', scope: 'Inside building', movement: 'Stay in rooms', doors: 'Interior locked', notify: 'Staff only', color: 'border-amber-200 bg-amber-50', text: 'text-amber-800' },
        { label: 'Secure', scope: 'External threat', movement: 'Normal inside', doors: 'Exterior locked', notify: 'Staff + admin', color: 'border-orange-200 bg-orange-50', text: 'text-orange-800' },
        { label: 'Shelter', scope: 'Environmental', movement: 'Move to shelter', doors: 'All locked', notify: 'Everyone', color: 'border-blue-200 bg-blue-50', text: 'text-blue-800' },
        { label: 'Evacuate', scope: 'Leave building', movement: 'Exit routes', doors: 'All open', notify: 'Everyone + 911', color: 'border-purple-200 bg-purple-50', text: 'text-purple-800' },
      ].map((p, i) => (
        <button key={i} onClick={() => setActive(active === p.label ? null : p.label)}
          className={`w-full p-3 rounded-2xl border text-left transition-all duration-200 ${active === p.label ? p.color : 'bg-white/70 border-white'}`}>
          <div className="flex items-center justify-between">
            <span className={`font-black text-sm ${active === p.label ? p.text : 'text-slate-700'}`}>{p.label}</span>
            <span className="material-symbols-outlined text-slate-400 text-base">{active === p.label ? 'expand_less' : 'expand_more'}</span>
          </div>
          {active === p.label && (
            <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
              {[['Scope', p.scope], ['Movement', p.movement], ['Doors', p.doors], ['Notify', p.notify]].map(([k, v]) => (
                <div key={k}>
                  <span className="text-xs text-slate-400">{k}: </span>
                  <span className={`text-xs font-bold ${p.text}`}>{v}</span>
                </div>
              ))}
            </div>
          )}
        </button>
      ))}
    </div>
  )
}

function CommsDemo({ onSend, sent }) {
  const [group, setGroup] = useState('')
  const [msg, setMsg] = useState('')
  return (
    <div className="space-y-3">
      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Broadcast Center</div>
      <select value={group} onChange={e => setGroup(e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-white/70 border border-white text-slate-700 text-sm font-medium">
        <option value="">Select recipients...</option>
        <option>All Staff (142)</option>
        <option>All Parents (847)</option>
        <option>Everyone — Staff + Parents</option>
        <option>Security Team (12)</option>
        <option>Administration (8)</option>
      </select>
      <textarea rows={3} value={msg} onChange={e => setMsg(e.target.value)} placeholder="Type your announcement..." className="w-full px-3 py-2.5 rounded-xl bg-white/70 border border-white text-slate-700 text-sm font-medium resize-none placeholder:text-slate-300" />
      <div className="flex gap-2">
        {[{ label: 'Push', sub: 'Instant' }, { label: 'SMS', sub: '~5s' }, { label: 'Email', sub: '~30s' }].map((ch, i) => (
          <div key={i} className="flex-1 p-2 rounded-xl bg-slate-50 border border-slate-100 text-center">
            <div className="text-xs font-bold text-slate-700">{ch.label}</div>
            <div className="text-xs text-slate-400">{ch.sub}</div>
          </div>
        ))}
      </div>
      {sent ? (
        <div className="p-3 rounded-xl bg-green-50 border border-green-200 flex items-center gap-2">
          <span className="material-symbols-outlined text-green-500 text-base" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          <span className="text-sm font-bold text-green-700">Sent to {group}</span>
        </div>
      ) : (
        <button onClick={() => { if (group && msg) onSend() }}
          className={`w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${group && msg ? 'bg-slate-900 text-white hover:bg-sky-500 active:scale-[0.98]' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}>
          <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>send</span>
          Send Message
        </button>
      )}
    </div>
  )
}

function CommsHistoryDemo() {
  return (
    <div className="space-y-3">
      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Notification Audit Trail</div>
      {[
        { title: 'LOCKDOWN — All Clear', time: 'Today 9:04 AM', sent: 989, delivered: 989, opened: 952, failed: 0, type: 'emergency' },
        { title: 'Staff Broadcast — All Staff', time: 'Today 8:31 AM', sent: 142, delivered: 142, opened: 138, failed: 0, type: 'staff' },
        { title: 'Parent Alert — Early Dismissal', time: 'Yesterday 3:00 PM', sent: 847, delivered: 844, opened: 701, failed: 3, type: 'parent' },
      ].map((m, i) => (
        <div key={i} className="p-4 rounded-2xl bg-white/70 border border-white space-y-2">
          <div className="flex items-center justify-between">
            <div className="text-sm font-bold text-slate-800">{m.title}</div>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${m.type === 'emergency' ? 'bg-red-50 text-red-600' : m.type === 'staff' ? 'bg-sky-50 text-sky-600' : 'bg-purple-50 text-purple-600'}`}>{m.type}</span>
          </div>
          <div className="text-xs text-slate-400">{m.time}</div>
          <div className="grid grid-cols-4 gap-1 text-center">
            {[{ label: 'Sent', val: m.sent, c: 'text-slate-700' }, { label: 'Delivered', val: m.delivered, c: 'text-sky-600' }, { label: 'Opened', val: m.opened, c: 'text-green-600' }, { label: 'Failed', val: m.failed, c: m.failed > 0 ? 'text-red-500' : 'text-slate-300' }].map((s, j) => (
              <div key={j}>
                <div className={`text-sm font-black ${s.c}`}>{s.val}</div>
                <div className="text-xs text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function SettingsDemo({ onAction, actionState }) {
  const [modules, setModules] = useState({
    emergency: true,
    lockdown: true,
    parentAlerts: true,
    staffBroadcast: true,
    announcements: true,
    visitorLog: true,
    doorSensors: false,
    drillScheduler: false,
  })
  const [toggled, setToggled] = useState(0)

  function toggle(key) {
    setModules(m => ({ ...m, [key]: !m[key] }))
    const next = toggled + 1
    setToggled(next)
    if (next >= 2) onAction('settings-toggled')
  }

  const rows = [
    { key: 'emergency', label: 'Emergency Protocols', desc: 'Hold, Secure, Lockdown, Shelter, Evacuate', critical: true },
    { key: 'lockdown', label: 'Lockdown Alerts', desc: 'Campus-wide emergency broadcast', critical: true },
    { key: 'parentAlerts', label: 'Parent Alerts', desc: 'SMS + push to parent contacts' },
    { key: 'staffBroadcast', label: 'Staff Broadcast', desc: 'Mass message to all staff' },
    { key: 'announcements', label: 'Announcements', desc: 'Routine school-wide messages' },
    { key: 'visitorLog', label: 'Visitor Log', desc: 'Campus entry tracking' },
    { key: 'doorSensors', label: 'Door Sensor Integration', desc: 'Real-time door status' },
    { key: 'drillScheduler', label: 'Drill Scheduler', desc: 'Automated drill reminders' },
  ]

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Module Control</span>
        <span className="text-xs text-slate-400">Toggle {2 - Math.min(toggled, 2)} more to continue</span>
      </div>
      <div className="space-y-2">
        {rows.map(r => (
          <div key={r.key} className="flex items-center justify-between p-3 rounded-2xl bg-white/70 border border-white">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              {r.critical && <span className="material-symbols-outlined text-red-400 text-base flex-shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>}
              <div className="min-w-0">
                <div className="text-xs font-bold text-slate-700 truncate">{r.label}</div>
                <div className="text-xs text-slate-400 truncate">{r.desc}</div>
              </div>
            </div>
            <button onClick={() => toggle(r.key)}
              className={`relative flex-shrink-0 ml-3 w-10 h-5 rounded-full transition-all duration-300 ${modules[r.key] ? 'bg-sky-500' : 'bg-slate-200'}`}>
              <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${modules[r.key] ? 'left-5' : 'left-0.5'}`}></span>
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

function PermissionsDemo() {
  return (
    <div className="space-y-3">
      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Permission Levels</div>
      {[
        { role: 'Administrator', badge: 'bg-red-50 text-red-600 border-red-200', perms: ['Initiate & cancel ALL protocols', 'Override any staff action', 'Unlock any door remotely', 'Full module control', 'View all audit logs', 'Send any notification type'] },
        { role: 'Staff / Teacher', badge: 'bg-sky-50 text-sky-600 border-sky-200', perms: ['Request lockdown (admin confirms)', 'Send classroom alerts', 'View own room status', 'Receive all emergency alerts'] },
        { role: 'Parent', badge: 'bg-purple-50 text-purple-600 border-purple-200', perms: ['Receive emergency alerts', 'Receive school announcements', 'Cannot initiate any action'] },
      ].map((r, i) => (
        <div key={i} className="p-4 rounded-2xl bg-white/70 border border-white space-y-2">
          <span className={`inline-flex text-xs font-black px-2.5 py-1 rounded-full border ${r.badge}`}>{r.role}</span>
          <div className="space-y-1">
            {r.perms.map((p, j) => (
              <div key={j} className="flex items-center gap-2">
                <span className={`material-symbols-outlined text-xs ${i === 0 ? 'text-red-400' : i === 1 ? 'text-sky-400' : 'text-slate-300'}`} style={{ fontVariationSettings: "'FILL' 1" }}>{i === 2 && j > 1 ? 'block' : 'check_circle'}</span>
                <span className="text-xs text-slate-600">{p}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function CompleteDemo() {
  return (
    <div className="flex flex-col items-center justify-center py-6 space-y-5 text-center">
      <div className="w-20 h-20 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center">
        <span className="material-symbols-outlined text-green-500 text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
      </div>
      <div>
        <div className="text-lg font-black text-slate-800 mb-1">Tutorial Complete</div>
        <div className="text-sm text-slate-500">Lincoln High School — Administrator</div>
      </div>
      <div className="w-full space-y-2">
        {['Emergency Protocols (Hold, Secure, Lockdown, Shelter, Evacuate)', 'Admin Authority & Override Controls', 'Staff & Parent Communication', 'Module Settings & Permissions'].map((s, i) => (
          <div key={i} className="flex items-center gap-2 p-3 rounded-xl bg-green-50 border border-green-100 text-left">
            <span className="material-symbols-outlined text-green-500 text-base flex-shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            <span className="text-xs font-semibold text-green-700">{s}</span>
          </div>
        ))}
      </div>
      <a href="/contact" className="w-full py-3 rounded-full bg-slate-900 text-white font-bold text-sm hover:bg-sky-500 transition-all flex items-center justify-center gap-2">
        Talk to Our Team
        <span className="material-symbols-outlined text-base">arrow_forward</span>
      </a>
    </div>
  )
}

function DemoPanel({ step, onAction, actionState }) {
  switch (step.demo) {
    case 'dashboard': return <DashboardDemo onCardClick={() => {}} clicked={null} />
    case 'dashboard-click': return <DashboardDemo onCardClick={id => { if (id === 'visitors') onAction('visitors') }} clicked={actionState} />
    case 'protocols': return <ProtocolsDemo onAction={onAction} actionState={actionState} />
    case 'lockdown-ready': return <LockdownReadyDemo onLockdown={() => onAction('lockdown')} />
    case 'lockdown-active': return <LockdownActiveDemo onAllClear={() => onAction('allclear')} />
    case 'other-protocols': return <OtherProtocolsDemo />
    case 'comms': return <CommsDemo onSend={() => onAction('send')} sent={actionState === 'send'} />
    case 'comms-history': return <CommsHistoryDemo />
    case 'settings': return <SettingsDemo onAction={onAction} actionState={actionState} />
    case 'permissions': return <PermissionsDemo />
    case 'complete': return <CompleteDemo />
    default: return null
  }
}

export default function Tutorial() {
  const [stepIdx, setStepIdx] = useState(0)
  const [actionState, setActionState] = useState(null)
  const [animating, setAnimating] = useState(false)
  const step = STEPS[stepIdx]
  const progress = (stepIdx / (STEPS.length - 1)) * 100
  const canAdvance = !step.requireClick || actionState === step.requireClick
  const sectionIdx = SECTIONS.indexOf(step.section)

  function goNext() {
    if (!canAdvance || animating) return
    setAnimating(true)
    setTimeout(() => { setStepIdx(i => i + 1); setActionState(null); setAnimating(false) }, 300)
  }

  function goPrev() {
    if (stepIdx === 0 || animating) return
    setAnimating(true)
    setTimeout(() => { setStepIdx(i => i - 1); setActionState(null); setAnimating(false) }, 300)
  }

  return (
    <>
      <FloatingOrbs />
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 grid-bg opacity-40"></div>
        <div className="absolute inset-0 mouse-glow"></div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <nav className="w-full bg-white/40 backdrop-blur-xl border-b border-white/20 px-6 py-4 flex items-center justify-between">
          <a href="/" className="text-lg font-black text-slate-900 tracking-tight">Tailored Solutions</a>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest hidden md:block">Admin Tutorial</span>
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse hidden md:block"></span>
          </div>
          <div className="text-sm font-bold text-slate-500">{stepIdx + 1} / {STEPS.length}</div>
        </nav>

        <div className="w-full h-1 bg-white/30">
          <div className="h-full bg-sky-400 transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
        </div>

        <div className="flex items-center justify-center gap-3 px-6 py-3 bg-white/20 backdrop-blur-sm border-b border-white/20 flex-wrap">
          {SECTIONS.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-black transition-all duration-300 ${i < sectionIdx ? 'bg-green-400 text-white' : i === sectionIdx ? 'bg-sky-500 text-white' : 'bg-white/60 text-slate-400'}`}>
                {i < sectionIdx ? '✓' : i + 1}
              </div>
              <span className={`text-xs font-bold hidden sm:block transition-colors duration-300 ${i === sectionIdx ? 'text-sky-600' : i < sectionIdx ? 'text-green-600' : 'text-slate-400'}`}>{s}</span>
              {i < SECTIONS.length - 1 && <div className={`w-6 h-px ml-1 hidden sm:block ${i < sectionIdx ? 'bg-green-300' : 'bg-slate-200'}`}></div>}
            </div>
          ))}
        </div>

        <div className="flex-1 flex items-start justify-center px-4 py-6">
          <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className={`transition-all duration-300 ${animating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
              <div className="p-8 rounded-3xl bg-white/60 border border-white shadow-sm backdrop-blur-md h-full flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-100">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                    <span className="text-xs font-bold text-sky-600 uppercase tracking-widest">{step.section}</span>
                  </div>
                  <h2 className="text-2xl font-black text-slate-900 leading-tight">{step.title}</h2>
                  <p className="text-slate-500 leading-relaxed">{step.description}</p>
                  {step.hint && (
                    <div className="flex items-start gap-3 p-4 rounded-2xl bg-sky-50 border border-sky-100">
                      <span className="material-symbols-outlined text-sky-400 text-lg mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>tips_and_updates</span>
                      <p className="text-sm font-semibold text-sky-700">{step.hint}</p>
                    </div>
                  )}
                  {step.requireClick && !canAdvance && (
                    <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                      <span className="material-symbols-outlined text-sm">touch_app</span>
                      Complete the action on the right to continue
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-3 pt-6">
                  {stepIdx > 0 && (
                    <button onClick={goPrev} className="px-5 py-2.5 rounded-full border border-slate-200 text-slate-500 font-bold text-sm hover:bg-slate-50 transition-all">Back</button>
                  )}
                  {stepIdx < STEPS.length - 1 && (
                    <button onClick={goNext} disabled={!canAdvance}
                      className={`flex-1 py-3 rounded-full font-black text-sm transition-all flex items-center justify-center gap-2 ${canAdvance ? 'bg-slate-900 text-white hover:bg-sky-500 active:scale-[0.98]' : 'bg-slate-100 text-slate-300 cursor-not-allowed'}`}>
                      {step.requireClick && !canAdvance ? 'Complete the action first' : 'Next'}
                      {canAdvance && <span className="material-symbols-outlined text-base">arrow_forward</span>}
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className={`transition-all duration-300 delay-75 ${animating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
              <div className="p-5 rounded-3xl bg-white/60 border border-white shadow-sm backdrop-blur-md">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-300"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-300"></div>
                    <div className="w-3 h-3 rounded-full bg-green-300"></div>
                  </div>
                  <span className="text-xs text-slate-400 font-medium ml-1">portal.tailoredsolutions.app</span>
                </div>
                <DemoPanel step={step} onAction={id => setActionState(id)} actionState={actionState} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
