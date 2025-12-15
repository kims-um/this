import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { initialProducts, initialWishlist } from '../utils/initialData'
import '../styles/ProductDetailPage.css'

function ProductDetailPage() {
  const { productId } = useParams()
  const navigate = useNavigate()
  const [products] = useLocalStorage('products', initialProducts)
  const [wishlist, setWishlist] = useLocalStorage('wishlist', initialWishlist)
  const [showPaymentModal, setShowPaymentModal] = useState(false)

  const product = products.find(p => p.id === productId)
  const isInWishlist = wishlist.includes(productId)

  if (!product) {
    return <div className="error-page">카드를 찾을 수 없습니다</div>
  }

  const handleToggleWishlist = () => {
    if (isInWishlist) {
      setWishlist(wishlist.filter(id => id !== productId))
    } else {
      setWishlist([...wishlist, productId])
    }
  }

  const handlePayment = () => {
    setShowPaymentModal(true)
  }

  const confirmPayment = () => {
    alert('결제가 완료되었습니다! (데모)')
    setShowPaymentModal(false)
    navigate('/')
  }

  return (
    <div className="product-detail-page">
      <header className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← 뒤로
        </button>
        <h1>카드 상세</h1>
        <div className="header-spacer" />
      </header>

      <div className="product-detail-content">
        <div className="product-image-section">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-info-section">
          <h2>{product.name}</h2>

          <div className="product-meta">
            <div className="meta-item">
              <span className="meta-label">레어도:</span>
              <span className="meta-value rarity" style={{ color: product.rarityColor }}>
                {product.rarityName}
              </span>
            </div>

            <div className="meta-item">
              <span className="meta-label">상태:</span>
              <span className="meta-value">{product.condition}</span>
            </div>

            <div className="meta-item">
              <span className="meta-label">재고:</span>
              <span className="meta-value">{product.quantity}장</span>
            </div>
          </div>

          <div className="price-section">
            <span className="price">{product.price.toLocaleString()}원</span>
          </div>

          {product.description && (
            <div className="description-section">
              <h3>설명</h3>
              <p>{product.description}</p>
            </div>
          )}

          <div className="action-buttons">
            <button
              className={`wishlist-btn ${isInWishlist ? 'active' : ''}`}
              onClick={handleToggleWishlist}
            >
              {isInWishlist ? '💖 찜 해제' : '🤍 찜하기'}
            </button>

            <button className="payment-btn" onClick={handlePayment}>
              💳 구매하기
            </button>
          </div>
        </div>
      </div>

      {showPaymentModal && (
        <>
          <div className="modal-overlay" onClick={() => setShowPaymentModal(false)} />
          <div className="payment-modal">
            <h3>결제 확인</h3>
            <div className="payment-summary">
              <p className="summary-item">
                <span>상품명:</span>
                <span>{product.name}</span>
              </p>
              <p className="summary-item">
                <span>가격:</span>
                <span>{product.price.toLocaleString()}원</span>
              </p>
              <hr />
              <p className="summary-total">
                <span>총 결제금액:</span>
                <span>{product.price.toLocaleString()}원</span>
              </p>
            </div>

            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setShowPaymentModal(false)}>
                취소
              </button>
              <button className="confirm-btn" onClick={confirmPayment}>
                결제하기
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default ProductDetailPage
