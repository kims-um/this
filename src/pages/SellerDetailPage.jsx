import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { initialSellers, initialProducts } from '../utils/initialData'
import '../styles/SellerDetailPage.css'

function SellerDetailPage() {
  const { sellerId } = useParams()
  const navigate = useNavigate()
  const [sellers] = useLocalStorage('sellers', initialSellers)
  const [products] = useLocalStorage('products', initialProducts)

  const seller = sellers.find(s => s.id === sellerId)
  const sellerProducts = products.filter(p => p.sellerId === sellerId)

  if (!seller) {
    return <div className="error-page">셀러를 찾을 수 없습니다</div>
  }

  return (
    <div className="seller-detail-page">
      <header className="seller-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          ← 뒤로
        </button>
        <h1>셀러 상세</h1>
        <div className="header-spacer" />
      </header>

      <div className="seller-profile-section">
        <img
          src={seller.profileImage}
          alt={seller.name}
          className="seller-profile-img"
        />
        <h2>{seller.name}</h2>
        <p className="seller-bio">{seller.description}</p>

        <div className="seller-actions">
          <button
            className="add-product-btn"
            onClick={() => navigate(`/seller/${sellerId}/add-product`)}
          >
            ➕ 카드 등록
          </button>
          <button
            className="create-oripa-btn"
            onClick={() => navigate(`/seller/${sellerId}/create-oripa`)}
          >
            🎲 오리파 만들기
          </button>
        </div>
      </div>

      <div className="products-section">
        <h3>보유 카드 ({sellerProducts.length})</h3>
        {sellerProducts.length === 0 ? (
          <div className="empty-state">
            <p>아직 등록된 카드가 없습니다</p>
            <button
              className="add-first-btn"
              onClick={() => navigate(`/seller/${sellerId}/add-product`)}
            >
              첫 카드 등록하기
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {sellerProducts.map(product => (
              <div
                key={product.id}
                className="product-card"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <img src={product.image} alt={product.name} />
                <div className="product-info">
                  <h4>{product.name}</h4>
                  <p className="product-rarity" style={{ color: product.rarityColor }}>
                    {product.rarityName}
                  </p>
                  <p className="product-price">{product.price.toLocaleString()}원</p>
                  <p className="product-stock">재고: {product.quantity}장</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default SellerDetailPage
