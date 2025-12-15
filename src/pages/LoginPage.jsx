import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/LoginPage.css'

function LoginPage({ onLogin }) {
  const navigate = useNavigate()

  const handleKakaoLogin = () => {
    // 실제로는 카카오 OAuth 연동
    onLogin()
    navigate('/')
  }

  const handleGoogleLogin = () => {
    // 실제로는 구글 OAuth 연동
    onLogin()
    navigate('/')
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>🎴</h1>
          <h2>트레이딩 카드 마켓</h2>
          <p>행사장에서 만나는 카드 거래의 즐거움</p>
        </div>

        <div className="login-buttons">
          <button className="kakao-login-btn" onClick={handleKakaoLogin}>
            <span className="login-icon">💬</span>
            카카오톡 로그인
          </button>

          <button className="google-login-btn" onClick={handleGoogleLogin}>
            <span className="login-icon">G</span>
            구글 로그인
          </button>
        </div>

        <div className="login-footer">
          <p>로그인하면 <a href="#">서비스 이용약관</a> 및</p>
          <p><a href="#">개인정보 처리방침</a>에 동의하게 됩니다</p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
