import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/RegisterPage.css'

function RegisterPage() {
  const navigate = useNavigate()
  const [searchKeyword, setSearchKeyword] = useState('')

  return (
    <div className="register-page">
      <header className="register-header">
        <h1>➕ 등록</h1>
      </header>

      <div className="register-content">
        {/* 검색 섹션 */}
        <section className="search-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 카드 검색"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
          </div>

          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 부스 검색"
            />
          </div>

          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 오리파 검색"
            />
          </div>
        </section>

        {/* 빠른 등록 섹션 */}
        <section className="quick-register-section">
          <h3 className="section-title">빠른 등록</h3>

          <div className="register-cards">
            <div
              className="register-card"
              onClick={() => navigate('/add-product')}
            >
              <div className="card-icon">🎴</div>
              <h4>카드 등록</h4>
              <p>보유 카드를 등록하세요</p>
            </div>

            <div
              className="register-card"
              onClick={() => navigate('/create-oripa')}
            >
              <div className="card-icon">🎲</div>
              <h4>오리파 생성</h4>
              <p>새로운 오리파를 만드세요</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default RegisterPage
