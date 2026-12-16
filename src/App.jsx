
import { useState } from 'react'
import RiskHotspotMap from './RiskHotspotMap'
import {
  ShieldCheck, LayoutDashboard, Camera, Footprints,
  AlertTriangle, FileText, MapPin, BarChart3,
  Settings, Bell, Search, Menu, Car, Activity,
  Clock, Eye, X, Video, Wifi, CircleDot, Users,
  TrendingUp, ShieldAlert, ClipboardCheck, Filter,
  CheckCircle2, Image, Calendar
} from 'lucide-react'

const menuItems = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Live Monitoring', icon: Camera },
  { name: 'Pedestrian Analysis', icon: Footprints },
  { name: 'Parking Violations', icon: AlertTriangle },
  { name: 'Evidence Management', icon: FileText },
  { name: 'Risk Hotspot Map', icon: MapPin },
  { name: 'Reports & Analytics', icon: BarChart3 },
  { name: 'Settings', icon: Settings },
]

const cameras = [
  { id: 'CAM-01', name: 'Main Road', location: 'North Entrance', status: 'Connected' },
  { id: 'CAM-02', name: 'Footpath View', location: 'East Side', status: 'Connected' },
  { id: 'CAM-03', name: 'Parking Area', location: 'South Entrance', status: 'Connected' },
  { id: 'CAM-04', name: 'Crossing Zone', location: 'West Side', status: 'Demo' },
]

const initialViolations = [
  { id: 'SP-001', vehicle: 'Two Wheeler', tracking: 'TRK-1042', zone: 'East Footpath', camera: 'CAM-02', duration: '08 min', status: 'Pending Review' },
  { id: 'SP-002', vehicle: 'Car', tracking: 'TRK-1085', zone: 'Main Road Footpath', camera: 'CAM-01', duration: '12 min', status: 'Pending Review' },
  { id: 'SP-003', vehicle: 'Two Wheeler', tracking: 'TRK-1091', zone: 'Restricted Parking Zone', camera: 'CAM-03', duration: '05 min', status: 'Under Review' },
  { id: 'SP-004', vehicle: 'Car', tracking: 'TRK-1102', zone: 'Crossing Area', camera: 'CAM-04', duration: '03 min', status: 'Pending Review' },
]

const initialEvidence = [
  { id: 'EV-001', violation: 'SP-001', vehicle: 'Two Wheeler', tracking: 'TRK-1042', camera: 'CAM-02', zone: 'East Footpath', date: '17 Dec 2026', time: '09:15 AM', type: 'Image Snapshot', status: 'Pending Review' },
  { id: 'EV-002', violation: 'SP-002', vehicle: 'Car', tracking: 'TRK-1085', camera: 'CAM-01', zone: 'Main Road Footpath', date: '17 Dec 2026', time: '09:22 AM', type: 'Video Clip', status: 'Pending Review' },
  { id: 'EV-003', violation: 'SP-003', vehicle: 'Two Wheeler', tracking: 'TRK-1091', camera: 'CAM-03', zone: 'Restricted Parking Zone', date: '17 Dec 2026', time: '09:30 AM', type: 'Image Snapshot', status: 'Under Review' },
  { id: 'EV-004', violation: 'SP-004', vehicle: 'Car', tracking: 'TRK-1102', camera: 'CAM-04', zone: 'Crossing Area', date: '17 Dec 2026', time: '09:45 AM', type: 'Video Clip', status: 'Verified' },
]

const initialZones = [
  { name: 'East Footpath', type: 'Footpath', enabled: true },
  { name: 'Main Road Footpath', type: 'Footpath', enabled: true },
  { name: 'Restricted Parking Zone', type: 'Restricted', enabled: true },
  { name: 'Crossing Area', type: 'Crossing', enabled: true },
]

function StatCard({ title, value, detail, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
      <div className="flex justify-between items-center">
        <p className="text-sm text-slate-400">{title}</p>
        <Icon size={20} className="text-cyan-400" />
      </div>
      <h3 className="text-3xl font-bold mt-5">{value}</h3>
      <p className="text-xs text-slate-500 mt-2">{detail}</p>
    </div>
  )
}

function StatusBadge({ status }) {
  const styles = {
    'Pending Review': 'bg-amber-400/10 text-amber-300',
    'Under Review': 'bg-cyan-400/10 text-cyan-300',
    'Verified': 'bg-green-400/10 text-green-300',
  }

  return (
    <span className={`rounded-full px-2.5 py-1 text-xs ${styles[status] || styles['Pending Review']}`}>
      {status}
    </span>
  )
}

function SectionTitle({ eyebrow, title, description, demo = true }) {
  return (
    <section>
      <p className="text-cyan-400 text-xs font-semibold tracking-widest">{eyebrow}</p>
      <h2 className="text-2xl font-bold mt-2">{title}</h2>
      <p className="text-sm text-slate-400 mt-2">{description}</p>
      {demo && (
        <span className="inline-flex mt-4 items-center gap-2 rounded-lg border border-amber-400/20 bg-amber-400/5 px-3 py-2 text-xs text-amber-300">
          <CircleDot size={14} /> DEMO DATA – AI NOT CONNECTED
        </span>
      )}
    </section>
  )
}

function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedCamera, setSelectedCamera] = useState('All Cameras')
  const [violations, setViolations] = useState(initialViolations)
  const [violationFilter, setViolationFilter] = useState('All')
  const [evidence, setEvidence] = useState(initialEvidence)
  const [evidenceFilter, setEvidenceFilter] = useState('All')
  const [evidenceSearch, setEvidenceSearch] = useState('')
  const [selectedEvidence, setSelectedEvidence] = useState(null)

  // Settings states
  const [cameraSettings, setCameraSettings] = useState(cameras)
  const [zoneSettings, setZoneSettings] = useState(initialZones)
  const [detectionSettings, setDetectionSettings] = useState({
    vehicleDetection: true,
    pedestrianDetection: true,
    footpathMonitoring: true,
    restrictedZoneAlerts: true,
  })
  const [settingsSaved, setSettingsSaved] = useState(false)

  const selectedItem = menuItems.find(item => item.name === activePage)
  const ActiveIcon = selectedItem?.icon || LayoutDashboard

  function handleNavigation(page) {
    setActivePage(page)
    setMobileMenuOpen(false)
    setSelectedEvidence(null)
  }

  function updateViolation(id) {
    setViolations(current => current.map(item =>
      item.id === id ? { ...item, status: 'Under Review' } : item
    ))
  }

  function updateEvidence(id, newStatus) {
    setEvidence(current => current.map(item =>
      item.id === id ? { ...item, status: newStatus } : item
    ))
  }

  // OVERVIEW
  function renderOverview() {
    const stats = [
      { title: 'Cameras Connected', value: '04', detail: 'Configured camera views', icon: Camera },
      { title: 'Vehicles Detected', value: '128', detail: 'Demo detection count', icon: Car },
      { title: 'Potential Violations', value: '12', detail: 'Awaiting verification', icon: AlertTriangle },
      { title: 'Pedestrian Risk Zones', value: '03', detail: 'Configured monitoring zones', icon: Footprints },
    ]

    return (
      <>
        <section className="mb-7">
          <p className="text-cyan-400 text-sm font-medium">MONITORING CENTER</p>
          <h2 className="text-2xl md:text-3xl font-bold mt-2">Welcome to SafePath AI</h2>
          <p className="text-slate-400 text-sm mt-2">
            Intelligent roadside parking and pedestrian safety monitoring.
          </p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map(stat => <StatCard key={stat.title} {...stat} />)}
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-5 mt-7">
          <div className="xl:col-span-2 rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
            <h3 className="font-semibold">Live Camera Monitoring</h3>
            <p className="text-xs text-slate-500 mt-1">Camera preview placeholders</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
              {cameras.slice(0, 2).map(camera => (
                <div key={camera.id} className="h-48 rounded-xl border border-slate-700 bg-[#080f1d] flex flex-col items-center justify-center">
                  <Camera size={34} className="text-slate-600" />
                  <p className="text-sm text-slate-400 mt-3">{camera.name} - {camera.id}</p>
                  <span className="text-xs text-amber-400 mt-2">Demo Preview</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-4">CCTV connection will be added during backend integration.</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
            <h3 className="font-semibold">Recent Alerts</h3>
            <div className="space-y-5 mt-6">
              {['Footpath obstruction detected', 'Vehicle in restricted zone', 'Pedestrian path partially blocked'].map((alert, i) => (
                <div key={alert} className="flex gap-3">
                  <AlertTriangle className="text-amber-400 shrink-0" size={19} />
                  <div>
                    <p className="text-sm">{alert}</p>
                    <p className="text-xs text-slate-500 mt-1">Sample event {i + 1}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </>
    )
  }

  // LIVE MONITORING
  function renderLiveMonitoring() {
    const filtered = selectedCamera === 'All Cameras'
      ? cameras
      : cameras.filter(camera => camera.id === selectedCamera)

    return (
      <div className="space-y-6">
        <SectionTitle
          eyebrow="CAMERA CONTROL CENTER"
          title="Live Monitoring"
          description="Monitor configured camera views and roadside activity."
        />

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard title="Total Cameras" value="04" detail="Configured views" icon={Camera} />
          <StatCard title="Connected Views" value="03" detail="Demo status only" icon={Wifi} />
          <StatCard title="Camera Events" value="12" detail="Sample event count" icon={Activity} />
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="font-semibold">Camera Feeds</h3>
              <p className="text-xs text-slate-500 mt-1">Select a camera to view its preview panel.</p>
            </div>
            <select value={selectedCamera} onChange={e => setSelectedCamera(e.target.value)}
              className="rounded-lg border border-slate-700 bg-[#080f1d] px-3 py-2 text-sm text-white">
              <option>All Cameras</option>
              {cameras.map(camera => <option key={camera.id} value={camera.id}>{camera.id} - {camera.name}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
            {filtered.map(camera => (
              <div key={camera.id} className="overflow-hidden rounded-xl border border-slate-700 bg-[#080f1d]">
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
                  <div>
                    <p className="text-sm font-semibold">{camera.name}</p>
                    <p className="text-xs text-slate-500 mt-1">{camera.id} · {camera.location}</p>
                  </div>
                  <span className="text-xs text-green-400">{camera.status}</span>
                </div>
                <div className="flex h-52 flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-[#101b2d]">
                  <Video size={38} className="text-slate-600" />
                  <p className="mt-3 text-sm text-slate-400">Camera Preview</p>
                  <p className="mt-1 text-xs text-amber-400">Waiting for camera stream</p>
                </div>
                <p className="px-4 py-3 text-xs text-slate-500">Stream: Not connected</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
          <h3 className="font-semibold">AI Integration Status</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 text-sm">
            {['YOLO vehicle detection', 'ByteTrack vehicle tracking', 'OpenCV video processing', 'FastAPI communication'].map(item => (
              <div key={item} className="flex justify-between gap-3">
                <span className="text-slate-400">{item}</span>
                <span className="text-amber-400">Not connected</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    )
  }

  // PEDESTRIAN ANALYSIS
  function renderPedestrianAnalysis() {
    const zones = [
      { name: 'Main Road Footpath', camera: 'CAM-01', obstruction: '35%', level: 'Moderate', width: '35%' },
      { name: 'East Side Footpath', camera: 'CAM-02', obstruction: '68%', level: 'High', width: '68%' },
      { name: 'West Crossing Area', camera: 'CAM-04', obstruction: '15%', level: 'Low', width: '15%' },
    ]

    return (
      <div className="space-y-6">
        <SectionTitle
          eyebrow="PEDESTRIAN SAFETY INTELLIGENCE"
          title="Pedestrian Analysis"
          description="Monitor footpath accessibility and identify potential pedestrian obstructions."
        />

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard title="Monitored Zones" value="03" detail="Configured footpath zones" icon={MapPin} />
          <StatCard title="Pedestrian Count" value="246" detail="Illustrative sample count" icon={Users} />
          <StatCard title="Obstruction Alerts" value="08" detail="Sample observations" icon={ShieldAlert} />
          <StatCard title="Average Obstruction" value="39%" detail="Illustrative zone average" icon={TrendingUp} />
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          <div className="xl:col-span-2 rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
            <h3 className="font-semibold">Footpath Zone Analysis</h3>
            <p className="text-xs text-slate-500 mt-1">Illustrative obstruction levels by zone</p>
            <div className="space-y-6 mt-7">
              {zones.map(zone => (
                <div key={zone.name}>
                  <div className="flex justify-between gap-2 mb-2">
                    <div>
                      <p className="text-sm font-medium">{zone.name}</p>
                      <p className="text-xs text-slate-500 mt-1">{zone.camera}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">{zone.obstruction}</p>
                      <p className={`text-xs mt-1 ${zone.level === 'High' ? 'text-red-400' : zone.level === 'Moderate' ? 'text-amber-400' : 'text-green-400'}`}>{zone.level} risk</p>
                    </div>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div className={`h-full rounded-full ${zone.level === 'High' ? 'bg-red-400' : zone.level === 'Moderate' ? 'bg-amber-400' : 'bg-green-400'}`} style={{ width: zone.width }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-6">Values are sample UI data, not real camera measurements.</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
            <h3 className="font-semibold">Safety Indicators</h3>
            <div className="space-y-5 mt-6">
              <div className="flex gap-3"><Footprints className="text-cyan-400" size={20} /><div><p className="text-sm">Footpath availability</p><p className="text-xs text-slate-500 mt-1">Estimate usable walking space.</p></div></div>
              <div className="flex gap-3"><Car className="text-amber-400" size={20} /><div><p className="text-sm">Vehicle obstruction</p><p className="text-xs text-slate-500 mt-1">Identify vehicles overlapping configured zones.</p></div></div>
              <div className="flex gap-3"><Users className="text-green-400" size={20} /><div><p className="text-sm">Pedestrian movement</p><p className="text-xs text-slate-500 mt-1">Observe pedestrian movement in monitored areas.</p></div></div>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
          <h3 className="font-semibold">Pedestrian Safety Observations</h3>
          <div className="overflow-x-auto mt-5">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-slate-500 border-b border-slate-800">
                <tr><th className="py-3 pr-4">Zone</th><th className="py-3 pr-4">Observation</th><th className="py-3 pr-4">Camera</th><th className="py-3">Status</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                <tr><td className="py-4 pr-4">East Footpath</td><td className="py-4 pr-4 text-slate-400">Possible obstruction</td><td className="py-4 pr-4">CAM-02</td><td className="py-4 text-red-400">Review needed</td></tr>
                <tr><td className="py-4 pr-4">Main Road</td><td className="py-4 pr-4 text-slate-400">Partial obstruction</td><td className="py-4 pr-4">CAM-01</td><td className="py-4 text-amber-400">Under review</td></tr>
                <tr><td className="py-4 pr-4">West Crossing</td><td className="py-4 pr-4 text-slate-400">No major obstruction</td><td className="py-4 pr-4">CAM-04</td><td className="py-4 text-green-400">Sample clear</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    )
  }

  // PARKING VIOLATIONS
  function renderParkingViolations() {
    const pending = violations.filter(item => item.status === 'Pending Review').length
    const reviewing = violations.filter(item => item.status === 'Under Review').length
    const filtered = violationFilter === 'All'
      ? violations
      : violations.filter(item => item.status === violationFilter)

    return (
      <div className="space-y-6">
        <SectionTitle
          eyebrow="PARKING COMPLIANCE CENTER"
          title="Parking Violations"
          description="Review potential vehicle obstructions inside configured restricted zones."
        />

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard title="Total Records" value={String(violations.length).padStart(2, '0')} detail="Sample records" icon={FileText} />
          <StatCard title="Pending Review" value={String(pending).padStart(2, '0')} detail="Awaiting human review" icon={Clock} />
          <StatCard title="Under Review" value={String(reviewing).padStart(2, '0')} detail="Review in progress" icon={Eye} />
          <StatCard title="Vehicle Categories" value="02" detail="Cars and two-wheelers" icon={Car} />
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="font-semibold">Potential Violation Records</h3>
              <p className="text-xs text-slate-500 mt-1">Review each observation before any official action.</p>
            </div>
            <div className="flex items-center gap-2">
              <Filter size={17} className="text-slate-400" />
              <select value={violationFilter} onChange={e => setViolationFilter(e.target.value)}
                className="rounded-lg border border-slate-700 bg-[#080f1d] px-3 py-2 text-sm text-white">
                <option value="All">All Records</option>
                <option value="Pending Review">Pending Review</option>
                <option value="Under Review">Under Review</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto mt-5">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="border-b border-slate-800 text-xs text-slate-500">
                <tr>
                  <th className="py-3 pr-4">Record ID</th><th className="py-3 pr-4">Vehicle</th>
                  <th className="py-3 pr-4">Tracking ID</th><th className="py-3 pr-4">Restricted Zone</th>
                  <th className="py-3 pr-4">Duration</th><th className="py-3 pr-4">Status</th><th className="py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filtered.map(item => (
                  <tr key={item.id}>
                    <td className="py-4 pr-4 font-medium">{item.id}</td>
                    <td className="py-4 pr-4 text-slate-300">{item.vehicle}</td>
                    <td className="py-4 pr-4 text-slate-400">{item.tracking}</td>
                    <td className="py-4 pr-4 text-slate-300">{item.zone}</td>
                    <td className="py-4 pr-4 text-slate-400">{item.duration}</td>
                    <td className="py-4 pr-4"><StatusBadge status={item.status} /></td>
                    <td className="py-4">
                      <button onClick={() => updateViolation(item.id)}
                        disabled={item.status === 'Under Review'}
                        className="rounded-lg border border-cyan-400/20 px-3 py-2 text-xs text-cyan-300 hover:bg-cyan-400/10 disabled:opacity-50">
                        {item.status === 'Under Review' ? 'Review Started' : 'Review'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && <p className="py-8 text-center text-sm text-slate-500">No records in this category.</p>}
          </div>
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
            <h3 className="font-semibold">Violation Evidence Preview</h3>
            <p className="text-xs text-slate-500 mt-1">Sample evidence placeholder</p>
            <div className="mt-5 flex h-48 flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-[#080f1d]">
              <Eye size={36} className="text-slate-600" />
              <p className="mt-3 text-sm text-slate-400">Evidence image preview</p>
              <p className="mt-1 text-xs text-amber-400">No real image attached</p>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
            <h3 className="font-semibold">Verification Guidelines</h3>
            <div className="space-y-4 mt-5">
              <div className="flex gap-3"><CheckCircle2 size={19} className="text-cyan-400 shrink-0" /><p className="text-sm text-slate-400">Check whether the vehicle overlaps a configured restricted zone.</p></div>
              <div className="flex gap-3"><CheckCircle2 size={19} className="text-cyan-400 shrink-0" /><p className="text-sm text-slate-400">Review timestamp and camera evidence.</p></div>
              <div className="flex gap-3"><CheckCircle2 size={19} className="text-cyan-400 shrink-0" /><p className="text-sm text-slate-400">Verify the observation with an authorized human reviewer.</p></div>
            </div>
          </div>
        </section>
      </div>
    )
  }

  // EVIDENCE MANAGEMENT
  function renderEvidenceManagement() {
    const pending = evidence.filter(item => item.status === 'Pending Review').length
    const reviewing = evidence.filter(item => item.status === 'Under Review').length
    const verified = evidence.filter(item => item.status === 'Verified').length

    const filtered = evidence.filter(item => {
      const matchesFilter = evidenceFilter === 'All' || item.status === evidenceFilter
      const query = evidenceSearch.toLowerCase()
      const matchesSearch =
        item.id.toLowerCase().includes(query) ||
        item.violation.toLowerCase().includes(query) ||
        item.camera.toLowerCase().includes(query) ||
        item.tracking.toLowerCase().includes(query) ||
        item.zone.toLowerCase().includes(query)
      return matchesFilter && matchesSearch
    })

    return (
      <div className="space-y-6">
        <SectionTitle
          eyebrow="DIGITAL EVIDENCE CENTER"
          title="Evidence Management"
          description="Organize and review captured event records for pedestrian safety monitoring."
        />

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard title="Total Evidence" value={String(evidence.length).padStart(2, '0')} detail="Sample evidence records" icon={FileText} />
          <StatCard title="Pending Review" value={String(pending).padStart(2, '0')} detail="Awaiting verification" icon={Clock} />
          <StatCard title="Under Review" value={String(reviewing).padStart(2, '0')} detail="Review in progress" icon={Eye} />
          <StatCard title="Verified Records" value={String(verified).padStart(2, '0')} detail="Sample verified records" icon={ShieldCheck} />
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h3 className="font-semibold">Evidence Records</h3>
              <p className="text-xs text-slate-500 mt-1">Search and filter stored event evidence.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex items-center gap-2 rounded-lg border border-slate-700 bg-[#080f1d] px-3 py-2">
                <Search size={16} className="text-slate-500" />
                <input value={evidenceSearch} onChange={e => setEvidenceSearch(e.target.value)}
                  placeholder="Search evidence..." className="w-full sm:w-44 bg-transparent text-sm text-white outline-none placeholder:text-slate-500" />
              </div>
              <select value={evidenceFilter} onChange={e => setEvidenceFilter(e.target.value)}
                className="rounded-lg border border-slate-700 bg-[#080f1d] px-3 py-2 text-sm text-white">
                <option value="All">All Evidence</option>
                <option value="Pending Review">Pending Review</option>
                <option value="Under Review">Under Review</option>
                <option value="Verified">Verified</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto mt-5">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="border-b border-slate-800 text-xs text-slate-500">
                <tr>
                  <th className="py-3 pr-4">Evidence ID</th><th className="py-3 pr-4">Violation ID</th>
                  <th className="py-3 pr-4">Camera</th><th className="py-3 pr-4">Tracking ID</th>
                  <th className="py-3 pr-4">Date & Time</th><th className="py-3 pr-4">Status</th><th className="py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filtered.map(item => (
                  <tr key={item.id}>
                    <td className="py-4 pr-4 font-semibold text-cyan-300">{item.id}</td>
                    <td className="py-4 pr-4">{item.violation}</td>
                    <td className="py-4 pr-4 text-slate-400">{item.camera}</td>
                    <td className="py-4 pr-4 text-slate-400">{item.tracking}</td>
                    <td className="py-4 pr-4 text-slate-400">{item.date}<br />{item.time}</td>
                    <td className="py-4 pr-4"><StatusBadge status={item.status} /></td>
                    <td className="py-4">
                      <button onClick={() => setSelectedEvidence(item)}
                        className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/20 px-3 py-2 text-xs text-cyan-300 hover:bg-cyan-400/10">
                        <Eye size={14} /> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && <p className="py-8 text-center text-sm text-slate-500">No matching evidence records found.</p>}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-cyan-400/10 p-3"><Image size={23} className="text-cyan-400" /></div>
              <div><h3 className="font-semibold">Image & Video Evidence</h3><p className="text-xs text-slate-500 mt-1">Evidence media storage module</p></div>
            </div>
            <div className="mt-5 rounded-xl border border-dashed border-slate-700 bg-[#080f1d] p-6 text-center">
              <FileText size={32} className="mx-auto text-slate-600" />
              <p className="mt-3 text-sm text-slate-300">Media storage not connected</p>
              <p className="mt-1 text-xs text-slate-500">Real snapshots and video clips will appear after backend integration.</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
            <h3 className="font-semibold">Evidence Information</h3>
            <div className="space-y-4 mt-5">
              <div className="flex gap-3"><Camera size={19} className="text-cyan-400 shrink-0" /><div><p className="text-sm">Camera Reference</p><p className="text-xs text-slate-500 mt-1">Identifies the camera that recorded the event.</p></div></div>
              <div className="flex gap-3"><Calendar size={19} className="text-cyan-400 shrink-0" /><div><p className="text-sm">Timestamp</p><p className="text-xs text-slate-500 mt-1">Stores the event date and time.</p></div></div>
              <div className="flex gap-3"><ClipboardCheck size={19} className="text-cyan-400 shrink-0" /><div><p className="text-sm">Human Verification</p><p className="text-xs text-slate-500 mt-1">Allows an authorized reviewer to check the observation.</p></div></div>
            </div>
          </div>
        </section>

        {selectedEvidence && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
            <div className="w-full max-w-xl rounded-2xl border border-slate-700 bg-[#101b2d] p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <div><p className="text-xs tracking-widest text-cyan-400">EVIDENCE DETAILS</p><h3 className="text-xl font-bold mt-1">{selectedEvidence.id}</h3></div>
                <button onClick={() => setSelectedEvidence(null)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-800"><X size={20} /></button>
              </div>

              <div className="mt-5 flex h-44 flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-[#080f1d]">
                {selectedEvidence.type === 'Video Clip' ? <Video size={36} className="text-slate-500" /> : <Image size={36} className="text-slate-500" />}
                <p className="mt-3 text-sm text-slate-300">{selectedEvidence.type}</p>
                <p className="mt-1 text-xs text-amber-400">Demo placeholder – media not attached</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-5 text-sm">
                <div><p className="text-xs text-slate-500">Violation ID</p><p className="mt-1">{selectedEvidence.violation}</p></div>
                <div><p className="text-xs text-slate-500">Vehicle</p><p className="mt-1">{selectedEvidence.vehicle}</p></div>
                <div><p className="text-xs text-slate-500">Camera ID</p><p className="mt-1">{selectedEvidence.camera}</p></div>
                <div><p className="text-xs text-slate-500">Tracking ID</p><p className="mt-1">{selectedEvidence.tracking}</p></div>
                <div><p className="text-xs text-slate-500">Zone</p><p className="mt-1">{selectedEvidence.zone}</p></div>
                <div><p className="text-xs text-slate-500">Date & Time</p><p className="mt-1">{selectedEvidence.date}, {selectedEvidence.time}</p></div>
              </div>

              <div className="flex items-center justify-between gap-3 mt-6">
                <StatusBadge status={selectedEvidence.status} />
                <div className="flex gap-2">
                  {selectedEvidence.status === 'Pending Review' && (
                    <button onClick={() => {
                      updateEvidence(selectedEvidence.id, 'Under Review')
                      setSelectedEvidence({ ...selectedEvidence, status: 'Under Review' })
                    }} className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-cyan-400">Start Review</button>
                  )}
                  {selectedEvidence.status === 'Under Review' && (
                    <button onClick={() => {
                      updateEvidence(selectedEvidence.id, 'Verified')
                      setSelectedEvidence({ ...selectedEvidence, status: 'Verified' })
                    }} className="rounded-lg bg-green-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-green-400">Mark Verified</button>
                  )}
                  <button onClick={() => setSelectedEvidence(null)} className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800">Close</button>
                </div>
              </div>
            </div>
          </div>
        )}

        <section className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
          <p className="text-sm font-semibold text-cyan-300">Evidence Review Notice</p>
          <p className="text-xs leading-6 text-slate-400 mt-2">
            Evidence records are illustrative. Real media storage, timestamps and database records will be connected through the backend. An authorized human reviewer must verify each observation.
          </p>
        </section>
      </div>
    )
  }

  // REPORTS & ANALYTICS
  function renderReportsAnalytics() {
    const totalRecords = violations.length
    const pending = violations.filter(item => item.status === 'Pending Review').length
    const reviewing = violations.filter(item => item.status === 'Under Review').length
    const verified = evidence.filter(item => item.status === 'Verified').length

    const vehicleTypes = [
      { name: 'Cars', count: violations.filter(item => item.vehicle === 'Car').length },
      { name: 'Two Wheelers', count: violations.filter(item => item.vehicle === 'Two Wheeler').length },
    ]

    const zoneData = [
      { name: 'East Footpath', count: violations.filter(item => item.zone === 'East Footpath').length },
      { name: 'Main Road Footpath', count: violations.filter(item => item.zone === 'Main Road Footpath').length },
      { name: 'Restricted Parking Zone', count: violations.filter(item => item.zone === 'Restricted Parking Zone').length },
      { name: 'Crossing Area', count: violations.filter(item => item.zone === 'Crossing Area').length },
    ]

    const maxZone = Math.max(...zoneData.map(item => item.count), 1)

    return (
      <div className="space-y-6">
        <SectionTitle
          eyebrow="SYSTEM PERFORMANCE CENTER"
          title="Reports & Analytics"
          description="Review monitoring results and analyze vehicle obstruction records."
        />

        <section>
          <h3 className="text-xl font-bold">Results Overview</h3>
          <p className="text-sm text-slate-500 mt-1">Summary of recorded observations</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-4">
            <StatCard title="Total Records" value={totalRecords} detail="Potential observations" icon={FileText} />
            <StatCard title="Pending Review" value={pending} detail="Awaiting human review" icon={Clock} />
            <StatCard title="Under Review" value={reviewing} detail="Review in progress" icon={Eye} />
            <StatCard title="Verified Evidence" value={verified} detail="Verified sample records" icon={ShieldCheck} />
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
          <h3 className="font-semibold">Observation Records</h3>
          <div className="overflow-x-auto mt-4">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="text-xs text-slate-500 border-b border-slate-800">
                <tr>
                  <th className="py-3 pr-4">Record ID</th><th className="py-3 pr-4">Vehicle</th>
                  <th className="py-3 pr-4">Zone</th><th className="py-3 pr-4">Camera</th><th className="py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {violations.map(item => (
                  <tr key={item.id}>
                    <td className="py-4 pr-4 text-cyan-300">{item.id}</td>
                    <td className="py-4 pr-4">{item.vehicle}</td>
                    <td className="py-4 pr-4 text-slate-400">{item.zone}</td>
                    <td className="py-4 pr-4 text-slate-400">{item.camera}</td>
                    <td className="py-4"><StatusBadge status={item.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h3 className="text-xl font-bold">Data Analysis</h3>
          <p className="text-sm text-slate-500 mt-1">Vehicle category and zone-wise analysis</p>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mt-4">
            <div className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
              <h3 className="font-semibold">Vehicle Category Analysis</h3>
              <div className="space-y-6 mt-6">
                {vehicleTypes.map(item => (
                  <div key={item.name}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-300">{item.name}</span>
                      <span className="text-cyan-300">{item.count}</span>
                    </div>
                    <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full rounded-full bg-cyan-400"
                        style={{ width: `${totalRecords ? item.count / totalRecords * 100 : 0}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
              <h3 className="font-semibold">Zone-wise Analysis</h3>
              <div className="space-y-5 mt-6">
                {zoneData.map(item => (
                  <div key={item.name}>
                    <div className="flex justify-between gap-3 text-sm mb-2">
                      <span className="text-slate-300">{item.name}</span>
                      <span className="text-cyan-300">{item.count}</span>
                    </div>
                    <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full rounded-full bg-cyan-400"
                        style={{ width: `${item.count / maxZone * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
          <h3 className="font-semibold">System Analysis Summary</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
            <div className="rounded-xl bg-[#080f1d] p-4">
              <p className="text-sm text-slate-400">Vehicle Categories</p>
              <p className="text-2xl font-bold mt-2">02</p>
              <p className="text-xs text-slate-500 mt-1">Cars and two-wheelers</p>
            </div>
            <div className="rounded-xl bg-[#080f1d] p-4">
              <p className="text-sm text-slate-400">Evidence Records</p>
              <p className="text-2xl font-bold mt-2">{evidence.length}</p>
              <p className="text-xs text-slate-500 mt-1">Sample stored records</p>
            </div>
            <div className="rounded-xl bg-[#080f1d] p-4">
              <p className="text-sm text-slate-400">Monitoring Zones</p>
              <p className="text-2xl font-bold mt-2">{zoneData.length}</p>
              <p className="text-xs text-slate-500 mt-1">Zones with sample records</p>
            </div>
          </div>
        </section>

        <p className="text-xs text-slate-500">
          All results and analysis are based on sample records. Actual AI detection statistics will be available after backend integration.
        </p>
      </div>
    )
  }

  // SETTINGS
  function renderSettings() {
    function toggleCamera(id) {
      setCameraSettings(current =>
        current.map(camera =>
          camera.id === id
            ? { ...camera, status: camera.status === 'Disabled' ? 'Connected' : 'Disabled' }
            : camera
        )
      )
      setSettingsSaved(false)
    }

    function toggleZone(index) {
      setZoneSettings(current =>
        current.map((zone, i) =>
          i === index ? { ...zone, enabled: !zone.enabled } : zone
        )
      )
      setSettingsSaved(false)
    }

    function toggleDetection(key) {
      setDetectionSettings(current => ({
        ...current,
        [key]: !current[key],
      }))
      setSettingsSaved(false)
    }

    const detectionOptions = [
      { key: 'vehicleDetection', label: 'Vehicle Detection', desc: 'Detect vehicles in camera frames.' },
      { key: 'pedestrianDetection', label: 'Pedestrian Detection', desc: 'Identify pedestrians in monitored views.' },
      { key: 'footpathMonitoring', label: 'Footpath Monitoring', desc: 'Observe possible footpath obstructions.' },
      { key: 'restrictedZoneAlerts', label: 'Restricted Zone Alerts', desc: 'Flag objects inside configured restricted zones.' },
    ]

    return (
      <div className="space-y-6">
        <SectionTitle
          eyebrow="SYSTEM CONFIGURATION"
          title="Settings"
          description="Manage camera availability, monitoring zones and AI detection preferences."
        />

        {/* Camera Configuration */}
        <section className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
          <div className="flex items-center gap-3">
            <Camera className="text-cyan-400" size={22} />
            <div>
              <h3 className="font-semibold">Camera Configuration</h3>
              <p className="text-xs text-slate-500 mt-1">Enable or disable configured camera views.</p>
            </div>
          </div>

          <div className="space-y-3 mt-5">
            {cameraSettings.map(camera => (
              <div key={camera.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-[#080f1d] p-4">
                <div>
                  <p className="font-medium text-sm">{camera.name}</p>
                  <p className="text-xs text-slate-500 mt-1">{camera.id} · {camera.location}</p>
                  <p className={`text-xs mt-2 ${camera.status === 'Disabled' ? 'text-red-400' : 'text-green-400'}`}>
                    {camera.status}
                  </p>
                </div>
                <button onClick={() => toggleCamera(camera.id)}
                  className={`rounded-lg px-4 py-2 text-xs font-medium ${
                    camera.status === 'Disabled'
                      ? 'bg-green-400/10 text-green-300 border border-green-400/20'
                      : 'bg-red-400/10 text-red-300 border border-red-400/20'
                  }`}>
                  {camera.status === 'Disabled' ? 'Enable Camera' : 'Disable Camera'}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Zone Configuration */}
        <section className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
          <div className="flex items-center gap-3">
            <MapPin className="text-cyan-400" size={22} />
            <div>
              <h3 className="font-semibold">Monitoring Zone Configuration</h3>
              <p className="text-xs text-slate-500 mt-1">Enable or disable configured monitoring zones.</p>
            </div>
          </div>

          <div className="space-y-3 mt-5">
            {zoneSettings.map((zone, index) => (
              <div key={zone.name}
                className="flex items-center justify-between gap-3 rounded-xl bg-[#080f1d] p-4">
                <div>
                  <p className="text-sm font-medium">{zone.name}</p>
                  <p className="text-xs text-slate-500 mt-1">{zone.type} Zone</p>
                </div>
                <button onClick={() => toggleZone(index)}
                  className={`rounded-lg px-4 py-2 text-xs ${
                    zone.enabled ? 'bg-green-400/10 text-green-300' : 'bg-slate-700 text-slate-400'
                  }`}>
                  {zone.enabled ? 'Enabled' : 'Disabled'}
                </button>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-4">
            Zone boundaries must be configured using verified camera views and local rules.
          </p>
        </section>

        {/* Detection Preferences */}
        <section className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
          <div className="flex items-center gap-3">
            <Activity className="text-cyan-400" size={22} />
            <div>
              <h3 className="font-semibold">AI Detection Preferences</h3>
              <p className="text-xs text-slate-500 mt-1">Configure detection feature preferences.</p>
            </div>
          </div>

          <div className="space-y-4 mt-5">
            {detectionOptions.map(item => (
              <div key={item.key}
                className="flex items-center justify-between gap-4 rounded-xl bg-[#080f1d] p-4">
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                </div>
                <button type="button" role="switch" aria-checked={detectionSettings[item.key]}
                  onClick={() => toggleDetection(item.key)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    detectionSettings[item.key] ? 'bg-cyan-500' : 'bg-slate-600'
                  }`}>
                  <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
                    detectionSettings[item.key] ? 'left-6' : 'left-1'
                  }`} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Save Settings */}
        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
          <div>
            <h3 className="font-semibold">Save Configuration</h3>
            <p className="text-xs text-slate-500 mt-1">
              Save your current demo configuration in this dashboard session.
            </p>
            {settingsSaved && (
              <p className="text-sm text-green-400 mt-2">
                <CheckCircle2 size={15} className="inline mr-1" />
                Settings saved successfully!
              </p>
            )}
          </div>
          <button onClick={() => setSettingsSaved(true)}
            className="rounded-xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-400">
            Save Settings
          </button>
        </section>

        <p className="text-xs text-slate-500">
          Note: These are frontend demo settings. Real camera control and AI configuration will work after backend integration.
        </p>
      </div>
    )
  }

  // PAGE NAVIGATION
  function renderPage() {
    if (activePage === 'Overview') return renderOverview()
    if (activePage === 'Live Monitoring') return renderLiveMonitoring()
    if (activePage === 'Pedestrian Analysis') return renderPedestrianAnalysis()
    if (activePage === 'Parking Violations') return renderParkingViolations()
    if (activePage === 'Evidence Management') return renderEvidenceManagement()
    if (activePage === 'Risk Hotspot Map') return <RiskHotspotMap />
    if (activePage === 'Reports & Analytics') return renderReportsAnalytics()
    if (activePage === 'Settings') return renderSettings()

    return (
      <section className="rounded-2xl border border-slate-800 bg-[#101b2d] p-8 md:p-12 min-h-80">
        <div className="rounded-xl bg-cyan-400/10 p-3 w-fit">
          <ActiveIcon size={30} className="text-cyan-400" />
        </div>
        <h2 className="text-2xl font-bold mt-6">{activePage}</h2>
        <p className="text-slate-400 mt-3 max-w-xl">Module under development.</p>
      </section>
    )
  }

  return (
    <div className="min-h-screen bg-[#080f1d] text-white flex">
      {mobileMenuOpen && (
        <button aria-label="Close menu backdrop" onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden" />
      )}

      <aside className={`${mobileMenuOpen ? 'flex' : 'hidden'} fixed inset-y-0 left-0 z-50 w-72 flex-col border-r border-slate-800 bg-[#0b1424] p-5 lg:static lg:flex lg:w-64 lg:shrink-0`}>
        <div className="flex items-center justify-between gap-3 mb-10">
          <div className="flex items-center gap-3">
            <ShieldCheck size={30} className="text-cyan-400" />
            <div>
              <h1 className="text-xl font-bold">SafePath <span className="text-cyan-400">AI</span></h1>
              <p className="text-xs text-slate-500">IMPACT INTELLIGENCE</p>
            </div>
          </div>
          <button onClick={() => setMobileMenuOpen(false)} className="lg:hidden text-slate-400"><X /></button>
        </div>

        <p className="text-xs font-semibold text-slate-500 mb-4">MAIN MENU</p>
        <nav className="space-y-2">
          {menuItems.map(item => {
            const Icon = item.icon
            const active = activePage === item.name
            return (
              <button key={item.name} type="button" onClick={() => handleNavigation(item.name)}
                className={`w-full flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-left transition ${
                  active ? 'bg-cyan-400/10 text-cyan-400 border border-cyan-400/20' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}>
                <Icon size={18} /> {item.name}
              </button>
            )
          })}
        </nav>

        <div className="mt-auto rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4">
          <ShieldCheck className="text-cyan-400 mb-2" size={24} />
          <p className="text-sm font-semibold">SafePath AI System</p>
          <p className="text-xs text-slate-500 mt-1">Prototype dashboard</p>
          <div className="mt-3 flex items-center gap-2 text-xs text-green-400">
            <span className="h-2 w-2 rounded-full bg-green-400" /> Frontend Active
          </div>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <header className="h-20 border-b border-slate-800 flex items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden text-slate-400" aria-label="Open menu"><Menu /></button>
            <div>
              <h2 className="text-lg md:text-xl font-bold">{activePage}</h2>
              <p className="text-xs text-slate-500">SafePath AI Monitoring Center</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 rounded-lg bg-slate-900 border border-slate-800 px-3 py-2">
              <Search size={16} className="text-slate-500" />
              <span className="text-sm text-slate-500">Search dashboard</span>
            </div>
            <button type="button" className="relative rounded-lg border border-slate-800 p-2 text-slate-400">
              <Bell size={19} />
            </button>
            <div className="h-9 w-9 rounded-full bg-cyan-400/20 text-cyan-300 flex items-center justify-center font-bold">SP</div>
          </div>
        </header>

        <div className="p-5 md:p-8">
          {renderPage()}
          <footer className="border-t border-slate-800 mt-10 pt-5 text-center text-xs text-slate-600">
            SafePath AI · Intelligent Roadside Parking & Pedestrian Safety Monitoring
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App
