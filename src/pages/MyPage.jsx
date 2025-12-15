import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocalStorage } from '../hooks/useLocalStorage'
import '../styles/MyPage.css'

function MyPage() {
  const navigate = useNavigate()
  const [isLoggedIn, setIsLoggedIn] = useLocalStorage('isLoggedIn', false)
  const [profile, setProfile] = useLocalStorage('userProfile', {
    name: '카드 수집가',
    bio: '트레이딩 카드를 사랑하는 수집가입니다',
    image: 'https://via.placeholder.com/150?text=Profile'
  })

  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState(profile)

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setEditForm({ ...editForm, image: reader.result })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = () => {
    setProfile(editForm)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditForm(profile)
    setIsEditing(false)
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
      </header>

      <div className="mypage-content">
        {/* 프로필 섹션 */}
        <section className="profile-section">
          {isEditing ? (
            <>
              <label className="profile-image-edit">
                <img src={editForm.image} alt="Profile" className="profile-image" />
                <div className="image-edit-overlay">
                  <span>📷</span>
                  <p>사진 변경</p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                />
              </label>

              <div className="profile-edit-form">
                <div className="form-group">
                  <label>이름</label>
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>소개</label>
                  <textarea
                    value={editForm.bio}
                    onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                    rows="3"
                  />
                </div>

                <div className="edit-buttons">
                  <button className="cancel-btn" onClick={handleCancel}>
                    취소
                  </button>
                  <button className="save-btn" onClick={handleSave}>
                    저장
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <img src={profile.image} alt="Profile" className="profile-image" />
              <h2>{profile.name}</h2>
              <p className="profile-bio">{profile.bio}</p>
              <button className="edit-profile-btn" onClick={() => setIsEditing(true)}>
                프로필 수정
              </button>
            </>
          )}
        </section>

        {/* 메뉴 섹션 */}
        <section className="menu-section">
          <div className="menu-item" onClick={() => navigate('/mypage/cards')}>
            <span className="menu-icon">🎴</span>
            <span className="menu-label">내 카드</span>
            <span className="menu-arrow">›</span>
          </div>

          <div className="menu-item" onClick={() => navigate('/mypage/oripas')}>
            <span className="menu-icon">🎲</span>
            <span className="menu-label">내 오리파</span>
            <span className="menu-arrow">›</span>
          </div>

          <div className="menu-item" onClick={() => navigate('/mypage/wishlist')}>
            <span className="menu-icon">💖</span>
            <span className="menu-label">찜한 카드</span>
            <span className="menu-arrow">›</span>
          </div>

          <div className="menu-item" onClick={() => navigate('/mypage/settings')}>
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
