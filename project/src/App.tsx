import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import VehicleStore from './components/store/VehicleStore'
import AdminPanel from './components/admin/AdminPanel'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<VehicleStore />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </Router>
  )
}

export default App