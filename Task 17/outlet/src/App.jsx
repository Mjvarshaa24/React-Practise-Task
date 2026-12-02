import React from 'react'
import {BrowserRouter,Route,Routes} from 'react-router-dom'
import Dashboard from './Dashboard'
import Overview from './pages/Overview'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import './style.css'

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<Overview />}></Route>
          <Route path="profile" element={<Profile />}></Route>
          <Route path="settings" element={<Settings />}></Route>
      </Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App
