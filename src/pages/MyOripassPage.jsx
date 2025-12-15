import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocalStorage } from '../hooks/useLocalStorage'
import '../styles/MyOripassPage.css'

function MyOripassPage() {
  const navigate = useNavigate()
  const [oripas, setOripas] = useLocalStorage('myOripas', [])

  const deleteOripa = (oripaId, e) => {
    e.stopPropagation()
    if (window.confirm('정말 이 오리파를 삭제하시겠습니까?')) {
      setOripas(oripas.filter(o => o.id !== oripaId))
    }
  }

  return (
    <div className="my-oripas-page">
      <header className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← 뒤로
        </button>
        <h1>🎲 내 오리파</h1>
        <button className="create-btn" onClick={() => navigate('/create-oripa')}>
          + 생성
        </button>
      </header>

      <div className="page-content">
        <div className="oripas-count">
          총 {oripas.length}개의 오리파
        </div>

        {oripas.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">🎲</span>
            <p>생성한 오리파가 없습니다</p>
            <button className="create-oripa-btn" onClick={() => navigate('/create-oripa')}>
              오리파 생성하기
            </button>
          </div>
        ) : (
          <div className="oripas-grid">
            {oripas.map(oripa => (
              <div
                key={oripa.id}
                className="oripa-card"
                onClick={() => navigate(`/edit-oripa/${oripa.id}`)}
              >
                <button
                  className="delete-oripa-btn"
                  onClick={(e) => deleteOripa(oripa.id, e)}
                >
                  🗑️
                </button>
                <div className="oripa-image-wrapper">
                  <img src={oripa.image} alt={oripa.name} />
                </div>
                <div className="oripa-info">
                  <h3 className="oripa-name">{oripa.name}</h3>
                  <div className="oripa-stats">
                    <div className="stat-item">
                      <span className="stat-label">총 카드:</span>
                      <span className="stat-value">{oripa.totalCards}장</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">등급:</span>
                      <span className="stat-value">{oripa.prizes.length}개</span>
                    </div>
                  </div>
                  <button className="edit-btn" onClick={(e) => {
                    e.stopPropagation()
                    navigate(`/edit-oripa/${oripa.id}`)
                  }}>
                    편집하기
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MyOripassPage
