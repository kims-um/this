import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { initialProducts, CARD_RARITIES, CARD_CONDITIONS, CARD_GRADING_COMPANIES } from '../utils/initialData'
import '../styles/AddProductPage.css'

function AddProductPage() {
  const navigate = useNavigate()
  const [products, setProducts] = useLocalStorage('products', initialProducts)
  const [profile] = useLocalStorage('userProfile', { name: '카드 수집가' })

  const [formData, setFormData] = useState({
    name: '',
    image: '',
    price: '',
    quantity: '',
    rarity: 'common',
    condition: 'mint',
    grading: 'none',
    gradingScore: '',
    serialNumber: '',
    description: ''
  })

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

  // 시리얼넘버 자동 생성 (데모용)
  const generateSerialNumber = () => {
    const prefix = formData.grading.toUpperCase()
    const random = Math.floor(Math.random() * 100000000).toString().padStart(8, '0')
    const serialNumber = `${prefix !== 'NONE' ? prefix : 'CARD'}-${random}`
    setFormData({ ...formData, serialNumber })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const rarity = CARD_RARITIES.find(r => r.id === formData.rarity)

    const newProduct = {
      id: Date.now().toString(),
      sellerId: 'my-cards', // 내 카드로 저장
      sellerName: profile.name,
      name: formData.name,
      image: formData.image || 'https://via.placeholder.com/300x400?text=Card',
      price: parseInt(formData.price),
      quantity: parseInt(formData.quantity),
      rarity: formData.rarity,
      rarityName: rarity.name,
      rarityColor: rarity.color,
      condition: formData.condition,
      grading: formData.grading,
      gradingScore: formData.gradingScore ? parseFloat(formData.gradingScore) : null,
      serialNumber: formData.serialNumber,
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

        {/* 등급 섹션 */}
        <div className="form-row">
          <div className="form-section">
            <label>등급 회사</label>
            <select
              value={formData.grading}
              onChange={(e) => setFormData({ ...formData, grading: e.target.value })}
            >
              {CARD_GRADING_COMPANIES.map(company => (
                <option key={company.id} value={company.id}>
                  {company.name}
                </option>
              ))}
            </select>
          </div>

          {formData.grading !== 'none' && (
            <div className="form-section">
              <label>등급 점수</label>
              <input
                type="number"
                placeholder="10"
                value={formData.gradingScore}
                onChange={(e) => setFormData({ ...formData, gradingScore: e.target.value })}
                step="0.5"
                min="1"
                max="10"
              />
            </div>
          )}
        </div>

        {/* 시리얼넘버 섹션 */}
        <div className="form-section">
          <label>시리얼넘버</label>
          <div className="serial-number-group">
            <input
              type="text"
              placeholder="시리얼넘버 입력 또는 자동생성"
              value={formData.serialNumber}
              onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
            />
            <button
              type="button"
              className="generate-btn"
              onClick={generateSerialNumber}
            >
              자동생성
            </button>
          </div>
          <p className="helper-text">시리얼넘버를 입력하거나 자동생성 버튼을 눌러주세요</p>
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
