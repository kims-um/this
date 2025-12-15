import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useLocalStorage } from './hooks/useLocalStorage'
import LoginPage from './pages/LoginPage'
import HomePage from './pages/HomePage'
import MapPage from './pages/MapPage'
import RegisterPage from './pages/RegisterPage'
import MyPage from './pages/MyPage'
import SettingsPage from './pages/SettingsPage'
import MyProductsPage from './pages/MyProductsPage'
import WishlistPage from './pages/WishlistPage'
import MyOripassPage from './pages/MyOripassPage'
import SettlementPage from './pages/SettlementPage'
import SellerDetailPage from './pages/SellerDetailPage'
import ProductDetailPage from './pages/ProductDetailPage'
import AddProductPage from './pages/AddProductPage'
import CreateOripaPage from './pages/CreateOripaPage'
import EditOripaPage from './pages/EditOripaPage'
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

          <Route path="/settings" element={
            <ProtectedRoute>
              <SettingsPage />
            </ProtectedRoute>
          } />

          <Route path="/my-products" element={
            <ProtectedRoute>
              <MyProductsPage />
            </ProtectedRoute>
          } />

          <Route path="/wishlist" element={
            <ProtectedRoute>
              <WishlistPage />
            </ProtectedRoute>
          } />

          <Route path="/my-oripas" element={
            <ProtectedRoute>
              <MyOripassPage />
            </ProtectedRoute>
          } />

          <Route path="/settlement" element={
            <ProtectedRoute>
              <SettlementPage />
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

          <Route path="/edit-oripa/:oripaId" element={
            <ProtectedRoute>
              <EditOripaPage />
            </ProtectedRoute>
          } />
        </Routes>

        {isLoggedIn && <BottomNav />}
      </div>
    </Router>
  )
}

export default App
