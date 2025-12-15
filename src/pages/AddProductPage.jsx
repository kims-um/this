import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { initialProducts, CARD_RARITIES, CARD_CONDITIONS } from '../utils/initialData'
import '../styles/AddProductPage.css'

function AddProductPage() {
  const { sellerId } = useParams()
  const navigate = useNavigate()
  const [products, setProducts] = useLocalStorage('products', initialProducts)

  const [formData, setFormData] = useState({
    name: '',
    image: '',
    price: '',
    quantity: '',
    rarity: 'common',
    condition: 'mint',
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

  const handleSubmit = (e) => {
    e.preventDefault()

    const rarity = CARD_RARITIES.find(r => r.id === formData.rarity)

    const newProduct = {
      id: Date.now().toString(),
      sellerId,
      name: formData.name,
      image: formData.image || 'https://via.placeholder.com/300x400?text=Card',
      price: parseInt(formData.price),
      quantity: parseInt(formData.quantity),
      rarity: formData.rarity,
      rarityName: rarity.name,
      rarityColor: rarity.color,
      condition: formData.condition,
      description: formData.description,
      createdAt: new Date().toISOString()
    }

    setProducts([...products, newProduct])
    navigate(`/seller/${sellerId}`)
  }

  return (
    <div className="add-product-page">
      <header className="page-header">
        <button className="back-btn" onClick={() => navigate(`/seller/${sellerId}`)}>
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
