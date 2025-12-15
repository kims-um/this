import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import '../styles/CreateOripaPage.css'

function CreateOripaPage() {
  const { sellerId } = useParams()
  const navigate = useNavigate()

  const [totalCards, setTotalCards] = useState('')
  const [prizes, setPrizes] = useState([
    { rank: 1, name: '', quantity: '', image: '' }
  ])

  const addPrize = () => {
    setPrizes([
      ...prizes,
      { rank: prizes.length + 1, name: '', quantity: '', image: '' }
    ])
  }

  const removePrize = (index) => {
    if (prizes.length > 1) {
      const newPrizes = prizes.filter((_, i) => i !== index)
      const updatedPrizes = newPrizes.map((prize, idx) => ({
        ...prize,
        rank: idx + 1
      }))
      setPrizes(updatedPrizes)
    }
  }

  const updatePrize = (index, field, value) => {
    const newPrizes = [...prizes]
    newPrizes[index][field] = value
    setPrizes(newPrizes)
  }

  const handleImageUpload = (index, e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        updatePrize(index, 'image', reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const calculateProbabilities = () => {
    if (!totalCards || totalCards <= 0) return []

    const total = parseInt(totalCards)
    return prizes.map(prize => {
      const quantity = parseInt(prize.quantity) || 0
      const probability = (quantity / total) * 100
      return {
        ...prize,
        probability: probability.toFixed(2)
      }
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const totalPrizes = prizes.reduce((sum, prize) => sum + (parseInt(prize.quantity) || 0), 0)
    const total = parseInt(totalCards)

    if (totalPrizes > total) {
      alert('상품 총 개수가 전체 카드 수를 초과할 수 없습니다!')
      return
    }

    alert('오리파가 생성되었습니다! (데모)')
    navigate(`/seller/${sellerId}`)
  }

  const probabilityData = calculateProbabilities()
  const totalPrizes = prizes.reduce((sum, prize) => sum + (parseInt(prize.quantity) || 0), 0)

  return (
    <div className="create-oripa-page">
      <header className="page-header">
        <button className="back-btn" onClick={() => navigate(`/seller/${sellerId}`)}>
          ← 취소
        </button>
        <h1>🎲 오리파 생성</h1>
        <div className="header-spacer" />
      </header>

      <form className="oripa-form" onSubmit={handleSubmit}>
        <div className="oripa-settings">
          <div className="form-section">
            <label>총 카드 수</label>
            <input
              type="number"
              placeholder="예: 100"
              value={totalCards}
              onChange={(e) => setTotalCards(e.target.value)}
              required
              min="1"
            />
            <p className="helper-text">전체 오리파 카드 수량</p>
          </div>
        </div>

        <div className="prizes-section">
          <div className="section-header">
            <h3>당첨 등급</h3>
            <button type="button" className="add-prize-btn" onClick={addPrize}>
              + 등급 추가
            </button>
          </div>

          {prizes.map((prize, index) => (
            <div key={index} className="prize-card">
              <div className="prize-header">
                <h4>{prize.rank}등</h4>
                {prizes.length > 1 && (
                  <button
                    type="button"
                    className="remove-prize-btn"
                    onClick={() => removePrize(index)}
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="prize-form">
                <div className="prize-image-upload">
                  <label>
                    <div className="image-preview-small">
                      {prize.image ? (
                        <img src={prize.image} alt={`${prize.rank}등 상품`} />
                      ) : (
                        <div className="upload-placeholder-small">
                          <span>📷</span>
                        </div>
                      )}
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(index, e)}
                      style={{ display: 'none' }}
                    />
                  </label>
                </div>

                <div className="prize-details">
                  <div className="form-field">
                    <label>상품명</label>
                    <input
                      type="text"
                      placeholder={`${prize.rank}등 상품 이름`}
                      value={prize.name}
                      onChange={(e) => updatePrize(index, 'name', e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label>수량</label>
                    <input
                      type="number"
                      placeholder="개수"
                      value={prize.quantity}
                      onChange={(e) => updatePrize(index, 'quantity', e.target.value)}
                      required
                      min="1"
                    />
                  </div>
                </div>
              </div>

              {probabilityData[index] && (
                <div className="prize-probability">
                  <span>당첨 확률:</span>
                  <strong>{probabilityData[index].probability}%</strong>
                </div>
              )}
            </div>
          ))}
        </div>

        {totalCards && (
          <div className="oripa-summary">
            <h3>오리파 요약</h3>
            <div className="summary-grid">
              <div className="summary-item">
                <span>전체 카드:</span>
                <strong>{totalCards}장</strong>
              </div>
              <div className="summary-item">
                <span>당첨 카드:</span>
                <strong>{totalPrizes}장</strong>
              </div>
              <div className="summary-item">
                <span>꽝:</span>
                <strong>{parseInt(totalCards) - totalPrizes}장</strong>
              </div>
              <div className="summary-item">
                <span>당첨 등급:</span>
                <strong>{prizes.length}개</strong>
              </div>
            </div>

            {totalPrizes > parseInt(totalCards) && (
              <div className="warning">
                ⚠️ 상품 총 개수가 전체 카드 수를 초과합니다!
              </div>
            )}
          </div>
        )}

        <button type="submit" className="submit-btn" disabled={totalPrizes > parseInt(totalCards)}>
          오리파 생성하기
        </button>
      </form>
    </div>
  )
}

export default CreateOripaPage
