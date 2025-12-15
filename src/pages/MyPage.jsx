import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { initialProducts, initialWishlist } from '../utils/initialData'
import '../styles/MyPage.css'

function MyPage() {
  const navigate = useNavigate()
  const [isLoggedIn, setIsLoggedIn] = useLocalStorage('isLoggedIn', false)
  const [profile] = useLocalStorage('userProfile', {
    name: '카드 수집가',
    bio: '트레이딩 카드를 사랑하는 수집가입니다',
    image: 'https://via.placeholder.com/150?text=Profile',
    sns: {
      instagram: '',
      twitter: '',
      youtube: ''
    }
  })

  const [products] = useLocalStorage('products', initialProducts)
  const [wishlist] = useLocalStorage('wishlist', initialWishlist)

  // 내 판매 상품
  const myProducts = products.filter(p => p.sellerId === 'my-cards')

  // 찜한 상품
  const wishlistedProducts = products.filter(p => wishlist.includes(p.id))

  // 정산 정보 (데모 데이터)
  const settlementInfo = {
    totalSales: 1250000,
    pendingAmount: 350000,
    completedAmount: 900000
  }

  const handleLogout = () => {
    if (window.confirm('로그아웃 하시겠습니까?')) {
      setIsLoggedIn(false)
      navigate('/login')
    }
  }

  return (
    <div className="mypage">
      <header className="mypage-header">
        <h1>👤 마이페이지</h1>
        <button className="settings-btn" onClick={() => navigate('/settings')}>
          ⚙️
        </button>
      </header>

      <div className="mypage-content">
        {/* 프로필 섹션 */}
        <section className="profile-card">
          <div className="profile-top">
            <img src={profile.image} alt="Profile" className="profile-image" />
            <div className="profile-info">
              <h2>{profile.name}</h2>
              <p className="profile-bio">{profile.bio}</p>
            </div>
          </div>

          {/* SNS 링크 */}
          <div className="sns-links">
            {profile.sns?.instagram && (
              <a href={profile.sns.instagram} target="_blank" rel="noopener noreferrer" className="sns-link">
                📷 Instagram
              </a>
            )}
            {profile.sns?.twitter && (
              <a href={profile.sns.twitter} target="_blank" rel="noopener noreferrer" className="sns-link">
                🐦 Twitter
              </a>
            )}
            {profile.sns?.youtube && (
              <a href={profile.sns.youtube} target="_blank" rel="noopener noreferrer" className="sns-link">
                📺 YouTube
              </a>
            )}
          </div>
        </section>

        {/* 찜한 카드 */}
        <section className="section-card">
          <div className="section-header">
            <h3>💖 찜한 카드 ({wishlistedProducts.length})</h3>
            <button className="view-all-btn" onClick={() => navigate('/wishlist')}>
              전체보기 ›
            </button>
          </div>
          <div className="cards-grid">
            {wishlistedProducts.slice(0, 4).map(product => (
              <div key={product.id} className="card-item" onClick={() => navigate(`/product/${product.id}`)}>
                <img src={product.image} alt={product.name} />
                <p className="card-name">{product.name}</p>
                <p className="card-price">{product.price.toLocaleString()}원</p>
              </div>
            ))}
            {wishlistedProducts.length === 0 && (
              <p className="empty-message">찜한 카드가 없습니다</p>
            )}
          </div>
        </section>

        {/* 판매 중인 상품 */}
        <section className="section-card">
          <div className="section-header">
            <h3>🎴 판매 중인 상품 ({myProducts.length})</h3>
            <button className="view-all-btn" onClick={() => navigate('/my-products')}>
              전체보기 ›
            </button>
          </div>
          <div className="cards-grid">
            {myProducts.slice(0, 4).map(product => (
              <div key={product.id} className="card-item" onClick={() => navigate(`/product/${product.id}`)}>
                <img src={product.image} alt={product.name} />
                <p className="card-name">{product.name}</p>
                <p className="card-price">{product.price.toLocaleString()}원</p>
                {product.cardType === 'graded' && (
                  <span className="graded-badge">{product.grading?.toUpperCase()} {product.gradingScore}</span>
                )}
              </div>
            ))}
            {myProducts.length === 0 && (
              <p className="empty-message">판매 중인 상품이 없습니다</p>
            )}
          </div>
        </section>

        {/* 내 오리파 */}
        <section className="section-card">
          <div className="section-header">
            <h3>🎲 내 오리파 (0)</h3>
            <button className="view-all-btn" onClick={() => navigate('/my-oripas')}>
              전체보기 ›
            </button>
          </div>
          <div className="oripas-grid">
            <p className="empty-message">생성한 오리파가 없습니다</p>
          </div>
        </section>

        {/* 정산 정보 */}
        <section className="settlement-card">
          <h3>💰 정산 정보</h3>
          <div className="settlement-grid">
            <div className="settlement-item">
              <span className="settlement-label">총 판매액</span>
              <span className="settlement-value">{settlementInfo.totalSales.toLocaleString()}원</span>
            </div>
            <div className="settlement-item">
              <span className="settlement-label">정산 대기</span>
              <span className="settlement-value pending">{settlementInfo.pendingAmount.toLocaleString()}원</span>
            </div>
            <div className="settlement-item">
              <span className="settlement-label">정산 완료</span>
              <span className="settlement-value completed">{settlementInfo.completedAmount.toLocaleString()}원</span>
            </div>
          </div>
          <button className="settlement-detail-btn" onClick={() => navigate('/settlement')}>
            상세 내역 보기
          </button>
        </section>

        {/* 메뉴 */}
        <section className="menu-card">
          <div className="menu-item" onClick={() => navigate('/settings')}>
            <span className="menu-icon">⚙️</span>
            <span className="menu-label">설정</span>
            <span className="menu-arrow">›</span>
          </div>

          <div className="menu-item logout" onClick={handleLogout}>
            <span className="menu-icon">🚪</span>
            <span className="menu-label">로그아웃</span>
            <span className="menu-arrow">›</span>
          </div>
        </section>
      </div>
    </div>
  )
}

export default MyPage
