import React from 'react'
import { NavLink } from 'react-router-dom'
import '../styles/BottomNav.css'

function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <span className="nav-icon">🏠</span>
        <span className="nav-label">Home</span>
      </NavLink>

      <NavLink to="/map" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <span className="nav-icon">🗺️</span>
        <span className="nav-label">Map</span>
      </NavLink>

      <NavLink to="/register" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <span className="nav-icon">➕</span>
        <span className="nav-label">등록</span>
      </NavLink>

      <NavLink to="/mypage" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <span className="nav-icon">👤</span>
        <span className="nav-label">My</span>
      </NavLink>
    </nav>
  )
}

export default BottomNav
