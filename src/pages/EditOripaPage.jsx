import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useLocalStorage } from '../hooks/useLocalStorage'
import '../styles/CreateOripaPage.css'

function EditOripaPage() {
  const navigate = useNavigate()
  const { oripaId } = useParams()
  const [oripas, setOripas] = useLocalStorage('myOripas', [])

  const [oripaName, setOripaName] = useState('')
  const [oripaImage, setOripaImage] = useState('')
  const [aiPrompt, setAiPrompt] = useState('')
  const [isGeneratingAI, setIsGeneratingAI] = useState(false)
  const [totalCards, setTotalCards] = useState('')
  const [prizes, setPrizes] = useState([
    { rank: 1, name: '', quantity: '', image: '' }
  ])

  // 오리파 데이터 로드
  useEffect(() => {
    const oripa = oripas.find(o => o.id === oripaId)
    if (oripa) {
      setOripaName(oripa.name)
      setOripaImage(oripa.image)
      setTotalCards(oripa.totalCards.toString())
      setPrizes(oripa.prizes)
    } else {
      alert('오리파를 찾을 수 없습니다')
      navigate('/my-oripas')
    }
  }, [oripaId, oripas, navigate])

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

  const handleOripaImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setOripaImage(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const generateAIImage = async () => {
    if (!aiPrompt.trim()) {
      alert('프롬프트를 입력해주세요!')
      return
    }

    setIsGeneratingAI(true)
    setTimeout(() => {
      const randomId = Math.floor(Math.random() * 1000)
      setOripaImage(`https://picsum.photos/400/400?random=${randomId}`)
      setIsGeneratingAI(false)
      alert('AI 이미지가 생성되었습니다!')
    }, 2000)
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

    const updatedOripa = {
      id: oripaId,
      name: oripaName,
      image: oripaImage,
      totalCards: total,
      prizes: prizes,
      updatedAt: new Date().toISOString()
    }

    const updatedOripas = oripas.map(o => o.id === oripaId ? updatedOripa : o)
    setOripas(updatedOripas)

    alert('오리파가 수정되었습니다!')
    navigate('/my-oripas')
  }

  const probabilityData = calculateProbabilities()
  const totalPrizes = prizes.reduce((sum, prize) => sum + (parseInt(prize.quantity) || 0), 0)

  return (
    <div className="create-oripa-page">
      <header className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← 취소
        </button>
        <h1>🎲 오리파 수정</h1>
        <div className="header-spacer" />
      </header>

      <form className="oripa-form" onSubmit={handleSubmit}>
        {/* 오리파 기본 정보 */}
        <div className="oripa-basic-info">
          <div className="form-section">
            <label>오리파 이름</label>
            <input
              type="text"
              placeholder="예: 포켓몬 레전드 오리파"
              value={oripaName}
              onChange={(e) => setOripaName(e.target.value)}
              required
            />
          </div>

          {/* 오리파 이미지 */}
          <div className="form-section">
            <label>오리파 대표 이미지</label>
            <div className="oripa-image-section">
              <label className="oripa-image-upload">
                <div className="oripa-image-preview">
                  {oripaImage ? (
                    <img src={oripaImage} alt="오리파 이미지" />
                  ) : (
                    <div className="upload-placeholder">
                      <span>🖼️</span>
                      <p>이미지 업로드</p>
                    </div>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleOripaImageUpload}
                  style={{ display: 'none' }}
                />
              </label>

              {/* AI 이미지 생성 */}
              <div className="ai-generation">
                <h4>🤖 AI로 이미지 생성</h4>
                <div className="ai-input-group">
                  <input
                    type="text"
                    placeholder="오리파 이미지 설명 (예: 화려한 포켓몬 카드 배경)"
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                  />
                  <button
                    type="button"
                    className="ai-generate-btn"
                    onClick={generateAIImage}
                    disabled={isGeneratingAI}
                  >
                    {isGeneratingAI ? '생성중...' : 'AI 생성'}
                  </button>
                </div>
                <p className="helper-text">원하는 이미지를 텍스트로 설명해주세요</p>
              </div>
            </div>
          </div>
        </div>

        {/* 당첨 등급 */}
        <div className="prizes-section">
          <h3>당첨 등급</h3>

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

          <button type="button" className="add-prize-btn-bottom" onClick={addPrize}>
            + 등급 추가
          </button>
        </div>

        {/* 총 수량 */}
        <div className="total-cards-section">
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
          오리파 수정하기
        </button>
      </form>
    </div>
  )
}

export default EditOripaPage
