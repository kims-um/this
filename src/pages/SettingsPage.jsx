import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocalStorage } from '../hooks/useLocalStorage'
import '../styles/SettingsPage.css'

function SettingsPage() {
  const navigate = useNavigate()
  const [profile, setProfile] = useLocalStorage('userProfile', {
    name: '카드 수집가',
    bio: '트레이딩 카드를 사랑하는 수집가입니다',
    image: 'https://via.placeholder.com/150?text=Profile',
    sns: {
      instagram: '',
      twitter: '',
      youtube: ''
    }
  })

  const [settlement, setSettlement] = useLocalStorage('settlementSettings', {
    bankName: '',
    accountNumber: '',
    accountHolder: ''
  })

  const [formData, setFormData] = useState({
    name: profile.name,
    bio: profile.bio,
    image: profile.image,
    instagram: profile.sns?.instagram || '',
    twitter: profile.sns?.twitter || '',
    youtube: profile.sns?.youtube || ''
  })

  const [settlementData, setSettlementData] = useState({
    bankName: settlement.bankName,
    accountNumber: settlement.accountNumber,
    accountHolder: settlement.accountHolder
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

  const handleProfileSave = () => {
    const updatedProfile = {
      name: formData.name,
      bio: formData.bio,
      image: formData.image,
      sns: {
        instagram: formData.instagram,
        twitter: formData.twitter,
        youtube: formData.youtube
      }
    }
    setProfile(updatedProfile)
    alert('프로필이 저장되었습니다!')
  }

  const handleSettlementSave = () => {
    setSettlement(settlementData)
    alert('정산 정보가 저장되었습니다!')
  }

  return (
    <div className="settings-page">
      <header className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← 뒤로
        </button>
        <h1>설정</h1>
        <div className="header-spacer" />
      </header>

      <div className="settings-content">
        {/* 프로필 설정 */}
        <section className="settings-section">
          <h2>프로필 설정</h2>

          <div className="profile-image-section">
            <label className="image-upload-label">
              <div className="profile-image-preview">
                <img src={formData.image} alt="Profile" />
                <div className="image-overlay">
                  <span>📷</span>
                  <p>사진 변경</p>
                </div>
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: 'none' }}
              />
            </label>
          </div>

          <div className="form-field">
            <label>이름</label>
            <input
              type="text"
              placeholder="이름을 입력하세요"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="form-field">
            <label>소개</label>
            <textarea
              placeholder="자기소개를 입력하세요"
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              rows="4"
            />
          </div>

          <button className="save-btn" onClick={handleProfileSave}>
            프로필 저장
          </button>
        </section>

        {/* SNS 링크 설정 */}
        <section className="settings-section">
          <h2>SNS 링크</h2>

          <div className="form-field">
            <label>📷 Instagram</label>
            <input
              type="url"
              placeholder="https://instagram.com/username"
              value={formData.instagram}
              onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
            />
          </div>

          <div className="form-field">
            <label>🐦 Twitter</label>
            <input
              type="url"
              placeholder="https://twitter.com/username"
              value={formData.twitter}
              onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
            />
          </div>

          <div className="form-field">
            <label>📺 YouTube</label>
            <input
              type="url"
              placeholder="https://youtube.com/@username"
              value={formData.youtube}
              onChange={(e) => setFormData({ ...formData, youtube: e.target.value })}
            />
          </div>

          <button className="save-btn" onClick={handleProfileSave}>
            SNS 링크 저장
          </button>
        </section>

        {/* 정산 설정 */}
        <section className="settings-section">
          <h2>정산 설정</h2>

          <div className="form-field">
            <label>은행명</label>
            <input
              type="text"
              placeholder="예: 국민은행"
              value={settlementData.bankName}
              onChange={(e) => setSettlementData({ ...settlementData, bankName: e.target.value })}
            />
          </div>

          <div className="form-field">
            <label>계좌번호</label>
            <input
              type="text"
              placeholder="계좌번호를 입력하세요"
              value={settlementData.accountNumber}
              onChange={(e) => setSettlementData({ ...settlementData, accountNumber: e.target.value })}
            />
          </div>

          <div className="form-field">
            <label>예금주</label>
            <input
              type="text"
              placeholder="예금주명을 입력하세요"
              value={settlementData.accountHolder}
              onChange={(e) => setSettlementData({ ...settlementData, accountHolder: e.target.value })}
            />
          </div>

          <p className="helper-text">
            💡 정산금은 등록하신 계좌로 입금됩니다. 정확한 정보를 입력해주세요.
          </p>

          <button className="save-btn" onClick={handleSettlementSave}>
            정산 정보 저장
          </button>
        </section>
      </div>
    </div>
  )
}

export default SettingsPage
