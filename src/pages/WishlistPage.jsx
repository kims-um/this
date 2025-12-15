import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { initialProducts, initialWishlist } from '../utils/initialData'
import '../styles/WishlistPage.css'

function WishlistPage() {
  const navigate = useNavigate()
  const [products] = useLocalStorage('products', initialProducts)
  const [wishlist, setWishlist] = useLocalStorage('wishlist', initialWishlist)

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id))

  const removeFromWishlist = (productId, e) => {
    e.stopPropagation()
    setWishlist(wishlist.filter(id => id !== productId))
  }

  return (
    <div className="wishlist-page">
      <header className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← 뒤로
        </button>
        <h1>💖 찜한 카드</h1>
        <div className="header-spacer" />
      </header>

      <div className="page-content">
        <div className="wishlist-count">
          총 {wishlistedProducts.length}개의 카드
        </div>

        {wishlistedProducts.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">💔</span>
            <p>찜한 카드가 없습니다</p>
            <button className="browse-btn" onClick={() => navigate('/')}>
              카드 둘러보기
            </button>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlistedProducts.map(product => (
              <div
                key={product.id}
                className="wishlist-card"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <button
                  className="remove-wishlist-btn"
                  onClick={(e) => removeFromWishlist(product.id, e)}
                >
                  ❌
                </button>
                <div className="product-image-wrapper">
                  <img src={product.image} alt={product.name} />
                  {product.cardType === 'graded' && (
                    <span className="graded-badge">
                      {product.grading?.toUpperCase()} {product.gradingScore}
                    </span>
                  )}
                </div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-price">{product.price.toLocaleString()}원</p>
                  <p className="product-seller">{product.sellerName}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default WishlistPage
