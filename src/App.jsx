import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Layout/Sidebar'
import Topbar from './components/Layout/Topbar'
import Dashboard from './pages/Dashboard'
import Surveillance from './pages/Surveillance'
import PerimeterMap from './pages/PerimeterMap'
import Guards from './pages/Guards'
import Vehicles from './pages/Vehicles'
import ThreatIntel from './pages/ThreatIntel'
import Incidents from './pages/Incidents'

function App() {
  return (
    <Router>
      <div className="app-layout">
        <Sidebar />
        <div className="main-wrapper">
          <Topbar />
          <div className="content-area">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/surveillance" element={<Surveillance />} />
              <Route path="/perimeter" element={<PerimeterMap />} />
              <Route path="/guards" element={<Guards />} />
              <Route path="/vehicles" element={<Vehicles />} />
              <Route path="/threats" element={<ThreatIntel />} />
              <Route path="/incidents" element={<Incidents />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  )
}

export default App
