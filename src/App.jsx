import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useLocalStorage } from './hooks/useLocalStorage'
import LoginPage from './pages/LoginPage'
import HomePage from './pages/HomePage'
import MapPage from './pages/MapPage'
import RegisterPage from './pages/RegisterPage'
import MyPage from './pages/MyPage'
import SellerDetailPage from './pages/SellerDetailPage'
import ProductDetailPage from './pages/ProductDetailPage'
import AddProductPage from './pages/AddProductPage'
import CreateOripaPage from './pages/CreateOripaPage'
import BottomNav from './components/BottomNav'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useLocalStorage('isLoggedIn', false)

  // 로그인 필요한 페이지를 감싸는 래퍼
  const ProtectedRoute = ({ children }) => {
    return isLoggedIn ? children : <Navigate to="/login" replace />
  }

  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/login" element={<LoginPage onLogin={() => setIsLoggedIn(true)} />} />

          <Route path="/" element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          } />

          <Route path="/map" element={
            <ProtectedRoute>
              <MapPage />
            </ProtectedRoute>
          } />

          <Route path="/register" element={
            <ProtectedRoute>
              <RegisterPage />
            </ProtectedRoute>
          } />

          <Route path="/mypage" element={
            <ProtectedRoute>
              <MyPage />
            </ProtectedRoute>
          } />

          <Route path="/seller/:sellerId" element={
            <ProtectedRoute>
              <SellerDetailPage />
            </ProtectedRoute>
          } />

          <Route path="/product/:productId" element={
            <ProtectedRoute>
              <ProductDetailPage />
            </ProtectedRoute>
          } />

          <Route path="/add-product" element={
            <ProtectedRoute>
              <AddProductPage />
            </ProtectedRoute>
          } />

          <Route path="/create-oripa" element={
            <ProtectedRoute>
              <CreateOripaPage />
            </ProtectedRoute>
          } />
        </Routes>

        {isLoggedIn && <BottomNav />}
      </div>
    </Router>
  )
}

export default App
