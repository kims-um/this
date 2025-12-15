import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { initialProducts, initialSellers } from '../utils/initialData'
import '../styles/HomePage.css'

function HomePage() {
  const navigate = useNavigate()
  const [products] = useLocalStorage('products', initialProducts)
  const [sellers] = useLocalStorage('sellers', initialSellers)

  // 인기 부스 (임시 데이터)
  const popularBooths = sellers.slice(0, 2)

  // 오리파 부스 (임시 데이터)
  const oripaBooths = sellers.slice(2, 4)

  return (
    <div className="home-page">
      <header className="home-header">
        <h1>🎴 트레이딩 카드 마켓</h1>
      </header>

      {/* 이벤트 배너 */}
      <section className="event-banner">
        <div className="banner-content">
          <h2>🎉 신규 오픈 이벤트</h2>
          <p>지금 가입하고 특별 혜택을 받아보세요!</p>
        </div>
      </section>

      {/* 지금 인기 있는 부스 */}
      <section className="section">
        <h3 className="section-title">🔥 지금 인기 있는 부스</h3>
        <div className="booth-grid">
          {popularBooths.map(seller => (
            <div
              key={seller.id}
              className="booth-card"
              onClick={() => navigate(`/seller/${seller.id}`)}
            >
              <img src={seller.profileImage} alt={seller.name} />
              <div className="booth-info">
                <h4>{seller.name}</h4>
                <p>{seller.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 오리파 부스 */}
      <section className="section">
        <h3 className="section-title">🎲 오리파 부스</h3>
        <div className="booth-grid">
          {oripaBooths.map(seller => (
            <div
              key={seller.id}
              className="booth-card oripa-card"
              onClick={() => navigate(`/seller/${seller.id}`)}
            >
              <img src={seller.profileImage} alt={seller.name} />
              <div className="booth-info">
                <h4>{seller.name}</h4>
                <p>{seller.description}</p>
                <span className="oripa-badge">오리파 운영중</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default HomePage
