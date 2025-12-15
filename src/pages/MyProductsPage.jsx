import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { initialProducts } from '../utils/initialData'
import '../styles/MyProductsPage.css'

function MyProductsPage() {
  const navigate = useNavigate()
  const [products] = useLocalStorage('products', initialProducts)

  const myProducts = products.filter(p => p.sellerId === 'my-cards')

  return (
    <div className="my-products-page">
      <header className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← 뒤로
        </button>
        <h1>판매 중인 상품</h1>
        <div className="header-spacer" />
      </header>

      <div className="page-content">
        <div className="products-count">
          총 {myProducts.length}개의 상품
        </div>

        {myProducts.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📦</span>
            <p>판매 중인 상품이 없습니다</p>
            <button className="add-product-btn" onClick={() => navigate('/add-product')}>
              카드 등록하기
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {myProducts.map(product => (
              <div
                key={product.id}
                className="product-card"
                onClick={() => navigate(`/product/${product.id}`)}
              >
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
                  <div className="product-meta">
                    <span className="product-quantity">재고: {product.quantity}장</span>
                    <span className="product-condition">{product.condition}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MyProductsPage
