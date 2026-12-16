
import { useState } from 'react'
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap
} from 'react-leaflet'
import {
  MapPin,
  Camera,
  AlertTriangle,
  ShieldCheck
} from 'lucide-react'
import 'leaflet/dist/leaflet.css'

const hotspots = [
  {
    id: 'HS-001',
    name: 'East Footpath',
    camera: 'CAM-02',
    risk: 'High',
    lat: 11.0168,
    lng: 76.9558,
    issue: 'Possible footpath obstruction'
  },
  {
    id: 'HS-002',
    name: 'Main Road',
    camera: 'CAM-01',
    risk: 'Medium',
    lat: 11.0180,
    lng: 76.9580,
    issue: 'Partial footpath obstruction'
  },
  {
    id: 'HS-003',
    name: 'West Crossing',
    camera: 'CAM-04',
    risk: 'Low',
    lat: 11.0145,
    lng: 76.9530,
    issue: 'Low-level observation'
  },
  {
    id: 'HS-004',
    name: 'Parking Zone',
    camera: 'CAM-03',
    risk: 'High',
    lat: 11.0200,
    lng: 76.9520,
    issue: 'Possible restricted-zone obstruction'
  }
]

function MapFocus({ selected }) {
  const map = useMap()

  if (selected) {
    map.flyTo([selected.lat, selected.lng], 16, {
      duration: 0.8
    })
  }

  return null
}

function RiskHotspotMap() {
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All'
    ? hotspots
    : hotspots.filter(item => item.risk === filter)

  const high = hotspots.filter(item => item.risk === 'High').length
  const medium = hotspots.filter(item => item.risk === 'Medium').length
  const low = hotspots.filter(item => item.risk === 'Low').length

  const riskColor = {
    High: '#ef4444',
    Medium: '#f59e0b',
    Low: '#22c55e'
  }

  return (
    <div className="space-y-6 text-white">

      <section>
        <p className="text-xs font-semibold tracking-widest text-cyan-400">
          GEOGRAPHICAL RISK INTELLIGENCE
        </p>
        <h2 className="mt-2 text-2xl font-bold">
          Risk Hotspot Map
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          View camera locations and potential pedestrian obstruction hotspots.
        </p>
        <span className="mt-4 inline-flex rounded-lg border border-amber-400/20 bg-amber-400/5 px-3 py-2 text-xs text-amber-300">
          DEMO MAP · SAMPLE COORDINATES
        </span>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
          <MapPin className="text-cyan-400" size={22}/>
          <p className="mt-4 text-sm text-slate-400">Total Hotspots</p>
          <h3 className="mt-1 text-3xl font-bold">{hotspots.length}</h3>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
          <AlertTriangle className="text-red-400" size={22}/>
          <p className="mt-4 text-sm text-slate-400">High Risk</p>
          <h3 className="mt-1 text-3xl font-bold">{high}</h3>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
          <Camera className="text-amber-400" size={22}/>
          <p className="mt-4 text-sm text-slate-400">Medium Risk</p>
          <h3 className="mt-1 text-3xl font-bold">{medium}</h3>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
          <ShieldCheck className="text-green-400" size={22}/>
          <p className="mt-4 text-sm text-slate-400">Low Risk</p>
          <h3 className="mt-1 text-3xl font-bold">{low}</h3>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-[#101b2d] p-5">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-semibold">Geographical Monitoring Map</h3>
            <p className="mt-1 text-xs text-slate-500">
              Select a marker to view hotspot information.
            </p>
          </div>

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="rounded-lg border border-slate-700 bg-[#080f1d] px-3 py-2 text-sm text-white"
          >
            <option value="All">All Risk Levels</option>
            <option value="High">High Risk</option>
            <option value="Medium">Medium Risk</option>
            <option value="Low">Low Risk</option>
          </select>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-700">
          <MapContainer
            center={[11.0168, 76.9558]}
            zoom={15}
            scrollWheelZoom={true}
            style={{ height: '480px', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <MapFocus selected={selected}/>

            {filtered.map(item => (
              <CircleMarker
                key={item.id}
                center={[item.lat, item.lng]}
                radius={12}
                pathOptions={{
                  color: riskColor[item.risk],
                  fillColor: riskColor[item.risk],
                  fillOpacity: 0.75
                }}
                eventHandlers={{
                  click: () => setSelected(item)
                }}
              >
                <Popup>
                  <strong>{item.name}</strong>
                  <br/>
                  {item.camera}
                  <br/>
                  Risk: {item.risk}
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>

        <div className="mt-5 flex flex-wrap gap-5 text-xs text-slate-400">
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-500"/> High Risk
          </span>
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-amber-500"/> Medium Risk
          </span>
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-green-500"/> Low Risk
          </span>
        </div>
      </section>

      {selected && (
        <section className="rounded-2xl border border-cyan-400/20 bg-[#101b2d] p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Selected Hotspot Details</h3>
            <button
              onClick={() => setSelected(null)}
              className="text-sm text-cyan-400"
            >
              Clear Selection
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs text-slate-500">Hotspot ID</p>
              <p className="mt-1 font-medium">{selected.id}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Location</p>
              <p className="mt-1 font-medium">{selected.name}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Camera ID</p>
              <p className="mt-1 font-medium">{selected.camera}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Risk Level</p>
              <p
                className="mt-1 font-semibold"
                style={{ color: riskColor[selected.risk] }}
              >
                {selected.risk}
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-xl bg-[#080f1d] p-4">
            <p className="text-xs text-slate-500">Observation</p>
            <p className="mt-2 text-sm text-slate-300">{selected.issue}</p>
          </div>
        </section>
      )}

      <p className="text-xs leading-6 text-slate-500">
        This map uses illustrative sample coordinates around Coimbatore.
        Risk levels are demo labels, not actual safety assessments.
        Real camera coordinates and configured zones must be added later.
      </p>

    </div>
  )
}

export default RiskHotspotMap
