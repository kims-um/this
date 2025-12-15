import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { initialSellers } from '../utils/initialData'
import SellerQuickView from '../components/SellerQuickView'
import '../styles/MapPage.css'

function MapPage() {
  const [sellers] = useLocalStorage('sellers', initialSellers)
  const [selectedSeller, setSelectedSeller] = useState(null)
  const navigate = useNavigate()

  const handleSellerClick = (seller) => {
    setSelectedSeller(seller)
  }

  const handleCloseModal = () => {
    setSelectedSeller(null)
  }

  const handleViewDetail = (sellerId) => {
    navigate(`/seller/${sellerId}`)
  }

  return (
    <div className="map-page">
      <header className="map-header">
        <h1>🗺️ 행사장 지도</h1>
      </header>

      <div className="map-container">
        <div className="map-background">
          <svg width="100%" height="300" className="event-map" viewBox="0 0 600 300">
            <rect width="600" height="300" fill="#e8f4f8" stroke="#333" strokeWidth="2"/>
            <text x="300" y="30" textAnchor="middle" fontSize="18" fill="#666">행사장 평면도</text>

            {sellers.map((seller) => (
              <g
                key={seller.id}
                className="seller-marker"
                onClick={() => handleSellerClick(seller)}
                style={{ cursor: 'pointer' }}
              >
                <circle
                  cx={seller.position.x}
                  cy={seller.position.y}
                  r="20"
                  fill="#667eea"
                  stroke="#fff"
                  strokeWidth="2"
                />
                <text
                  x={seller.position.x}
                  y={seller.position.y + 5}
                  textAnchor="middle"
                  fontSize="14"
                  fill="#fff"
                  fontWeight="bold"
                >
                  {seller.id}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {selectedSeller && (
        <SellerQuickView
          seller={selectedSeller}
          onClose={handleCloseModal}
          onViewDetail={handleViewDetail}
        />
      )}
    </div>
  )
}

export default MapPage
