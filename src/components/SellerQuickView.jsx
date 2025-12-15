import React from 'react'
import '../styles/SellerQuickView.css'

function SellerQuickView({ seller, onClose, onViewDetail }) {
  return (
    <>
      <div className="modal-overlay" onClick={onClose} />
      <div className="quick-view-modal">
        <button className="close-btn" onClick={onClose}>✕</button>

        <div className="seller-quick-info">
          <img
            src={seller.profileImage}
            alt={seller.name}
            className="seller-avatar"
          />
          <h2>{seller.name}</h2>
          <p className="seller-description">{seller.description}</p>

          <div className="quick-stats">
            <div className="stat">
              <span className="stat-value">{seller.products?.length || 0}</span>
              <span className="stat-label">보유 카드</span>
            </div>
          </div>

          <button
            className="view-detail-btn"
            onClick={() => onViewDetail(seller.id)}
          >
            상세 보기
          </button>
        </div>
      </div>
    </>
  )
}

export default SellerQuickView
