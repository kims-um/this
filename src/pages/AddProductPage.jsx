import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { initialProducts, CARD_RARITIES, CARD_CONDITIONS, CARD_GRADING_COMPANIES } from '../utils/initialData'
import '../styles/AddProductPage.css'

function AddProductPage() {
  const navigate = useNavigate()
  const [products, setProducts] = useLocalStorage('products', initialProducts)
  const [profile] = useLocalStorage('userProfile', { name: '카드 수집가' })

  const [cardType, setCardType] = useState('normal') // 'normal' or 'graded'
  const [formData, setFormData] = useState({
    name: '',
    image: '',
    price: '',
    quantity: '',
    rarity: 'common',
    condition: 'mint',
    grading: 'psa',
    gradingScore: '',
    serialNumber: '',
    description: ''
  })

  const [isFetching, setIsFetching] = useState(false)

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result })
      }
      reader.readAsDataURL(file)
    }
  }

  // Cert 조회 (데모용 - 실제로는 API 호출)
  const fetchCertData = async () => {
    if (!formData.grading || formData.grading === 'none') {
      alert('등급사를 선택해주세요!')
      return
    }

    if (!formData.serialNumber) {
      alert('시리얼넘버를 입력해주세요!')
      return
    }

    setIsFetching(true)

    // 실제로는 cert API 호출
    // 데모용으로 2초 후 랜덤 데이터 반환
    setTimeout(() => {
      const randomScore = (Math.random() * 3 + 7).toFixed(1) // 7.0 ~ 10.0
      const randomId = Math.floor(Math.random() * 1000)

      setFormData({
        ...formData,
        gradingScore: randomScore,
        image: `https://picsum.photos/300/400?random=${randomId}`,
        name: formData.name || `${formData.grading.toUpperCase()} ${randomScore} 등급 카드`
      })

      setIsFetching(false)
      alert('Cert 정보를 불러왔습니다!')
    }, 2000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const rarity = CARD_RARITIES.find(r => r.id === formData.rarity)

    const newProduct = {
      id: Date.now().toString(),
      sellerId: 'my-cards',
      sellerName: profile.name,
      cardType,
      name: formData.name,
      image: formData.image || 'https://via.placeholder.com/300x400?text=Card',
      price: parseInt(formData.price),
      quantity: parseInt(formData.quantity),
      rarity: formData.rarity,
      rarityName: rarity.name,
      rarityColor: rarity.color,
      condition: formData.condition,
      grading: cardType === 'graded' ? formData.grading : 'none',
      gradingScore: cardType === 'graded' && formData.gradingScore ? parseFloat(formData.gradingScore) : null,
      serialNumber: cardType === 'graded' ? formData.serialNumber : '',
      description: formData.description,
      createdAt: new Date().toISOString()
    }

    setProducts([...products, newProduct])
    alert('카드가 등록되었습니다!')
    navigate('/mypage')
  }

  return (
    <div className="add-product-page">
      <header className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← 취소
        </button>
        <h1>카드 등록</h1>
        <div className="header-spacer" />
      </header>

      <form className="product-form" onSubmit={handleSubmit}>
        {/* 카드 타입 선택 */}
        <div className="card-type-selector">
          <button
            type="button"
            className={`type-btn ${cardType === 'normal' ? 'active' : ''}`}
            onClick={() => setCardType('normal')}
          >
            일반 카드
          </button>
          <button
            type="button"
            className={`type-btn ${cardType === 'graded' ? 'active' : ''}`}
            onClick={() => setCardType('graded')}
          >
            등급 카드
          </button>
        </div>

        {cardType === 'graded' ? (
          /* 등급 카드 입력 */
          <>
            <div className="form-section">
              <label>등급 회사</label>
              <select
                value={formData.grading}
                onChange={(e) => setFormData({ ...formData, grading: e.target.value })}
              >
                {CARD_GRADING_COMPANIES.filter(c => c.id !== 'none').map(company => (
                  <option key={company.id} value={company.id}>
                    {company.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-section">
              <label>시리얼넘버</label>
              <div className="serial-number-group">
                <input
                  type="text"
                  placeholder="시리얼넘버 입력"
                  value={formData.serialNumber}
                  onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
                  required
                />
                <button
                  type="button"
                  className="fetch-cert-btn"
                  onClick={fetchCertData}
                  disabled={isFetching}
                >
                  {isFetching ? '조회중...' : 'Cert 조회'}
                </button>
              </div>
              <p className="helper-text">등급사와 시리얼넘버를 입력하고 Cert 조회를 눌러주세요</p>
            </div>

            <div className="form-section">
              <label className="image-upload-label">
                <div className="image-preview">
                  {formData.image ? (
                    <img src={formData.image} alt="Preview" />
                  ) : (
                    <div className="upload-placeholder">
                      <span>📷</span>
                      <p>Cert 조회 시 자동 입력</p>
                    </div>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                />
              </label>
            </div>

            <div className="form-section">
              <label>등급 점수</label>
              <input
                type="number"
                placeholder="Cert 조회 시 자동 입력"
                value={formData.gradingScore}
                onChange={(e) => setFormData({ ...formData, gradingScore: e.target.value })}
                step="0.1"
                min="1"
                max="10"
                required
                readOnly
              />
            </div>

            <div className="form-section">
              <label>카드명</label>
              <input
                type="text"
                placeholder="예: 리자몽 V-MAX"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
          </>
        ) : (
          /* 일반 카드 입력 */
          <>
            <div className="form-section">
              <label className="image-upload-label">
                <div className="image-preview">
                  {formData.image ? (
                    <img src={formData.image} alt="Preview" />
                  ) : (
                    <div className="upload-placeholder">
                      <span>📷</span>
                      <p>카드 이미지 업로드</p>
                    </div>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                />
              </label>
            </div>

            <div className="form-section">
              <label>카드명</label>
              <input
                type="text"
                placeholder="예: 리자몽 V-MAX"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-section">
                <label>레어도</label>
                <select
                  value={formData.rarity}
                  onChange={(e) => setFormData({ ...formData, rarity: e.target.value })}
                >
                  {CARD_RARITIES.map(rarity => (
                    <option key={rarity.id} value={rarity.id}>
                      {rarity.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-section">
                <label>상태</label>
                <select
                  value={formData.condition}
                  onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                >
                  {CARD_CONDITIONS.map(condition => (
                    <option key={condition.id} value={condition.id}>
                      {condition.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </>
        )}

        {/* 공통 입력 필드 */}
        <div className="form-row">
          <div className="form-section">
            <label>가격 (원)</label>
            <input
              type="number"
              placeholder="10000"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              required
              min="0"
            />
          </div>

          <div className="form-section">
            <label>수량 (장)</label>
            <input
              type="number"
              placeholder="1"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              required
              min="1"
            />
          </div>
        </div>

        <div className="form-section">
          <label>설명 (선택)</label>
          <textarea
            placeholder="카드에 대한 상세 설명을 입력하세요"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows="4"
          />
        </div>

        <button type="submit" className="submit-btn">
          카드 등록하기
        </button>
      </form>
    </div>
  )
}

export default AddProductPage
