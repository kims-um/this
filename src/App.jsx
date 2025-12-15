import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MapPage from './pages/MapPage'
import SellerDetailPage from './pages/SellerDetailPage'
import ProductDetailPage from './pages/ProductDetailPage'
import AddProductPage from './pages/AddProductPage'
import CreateOripaPage from './pages/CreateOripaPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MapPage />} />
        <Route path="/seller/:sellerId" element={<SellerDetailPage />} />
        <Route path="/product/:productId" element={<ProductDetailPage />} />
        <Route path="/seller/:sellerId/add-product" element={<AddProductPage />} />
        <Route path="/seller/:sellerId/create-oripa" element={<CreateOripaPage />} />
      </Routes>
    </Router>
  )
}

export default App
