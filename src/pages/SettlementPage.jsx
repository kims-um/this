import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/SettlementPage.css'

function SettlementPage() {
  const navigate = useNavigate()

  // 데모 데이터
  const settlementInfo = {
    totalSales: 1250000,
    pendingAmount: 350000,
    completedAmount: 900000
  }

  const settlementHistory = [
    {
      id: 1,
      date: '2024-01-15',
      amount: 150000,
      status: 'completed',
      productName: '피카츄 V-MAX'
    },
    {
      id: 2,
      date: '2024-01-20',
      amount: 250000,
      status: 'completed',
      productName: '리자몽 GX'
    },
    {
      id: 3,
      date: '2024-01-25',
      amount: 500000,
      status: 'completed',
      productName: '뮤츠 EX'
    },
    {
      id: 4,
      date: '2024-02-01',
      amount: 200000,
      status: 'pending',
      productName: '이브이 프로모'
    },
    {
      id: 5,
      date: '2024-02-05',
      amount: 150000,
      status: 'pending',
      productName: '망나뇽 V'
    }
  ]

  return (
    <div className="settlement-page">
      <header className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← 뒤로
        </button>
        <h1>💰 정산 내역</h1>
        <div className="header-spacer" />
      </header>

      <div className="page-content">
        {/* 정산 요약 */}
        <section className="settlement-summary">
          <h2>정산 요약</h2>
          <div className="summary-cards">
            <div className="summary-card total">
              <span className="summary-label">총 판매액</span>
              <span className="summary-value">{settlementInfo.totalSales.toLocaleString()}원</span>
            </div>
            <div className="summary-card pending">
              <span className="summary-label">정산 대기</span>
              <span className="summary-value">{settlementInfo.pendingAmount.toLocaleString()}원</span>
            </div>
            <div className="summary-card completed">
              <span className="summary-label">정산 완료</span>
              <span className="summary-value">{settlementInfo.completedAmount.toLocaleString()}원</span>
            </div>
          </div>
        </section>

        {/* 정산 내역 */}
        <section className="settlement-history">
          <h2>정산 내역</h2>
          <div className="history-list">
            {settlementHistory.map(item => (
              <div key={item.id} className={`history-item ${item.status}`}>
                <div className="history-left">
                  <h3 className="history-product">{item.productName}</h3>
                  <p className="history-date">{item.date}</p>
                </div>
                <div className="history-right">
                  <p className="history-amount">{item.amount.toLocaleString()}원</p>
                  <span className={`status-badge ${item.status}`}>
                    {item.status === 'completed' ? '정산 완료' : '정산 대기'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 정산 안내 */}
        <section className="settlement-info">
          <h3>💡 정산 안내</h3>
          <ul>
            <li>정산은 매주 월요일에 진행됩니다</li>
            <li>구매 확정 후 3영업일 이내 정산됩니다</li>
            <li>정산금은 등록하신 계좌로 입금됩니다</li>
            <li>정산 관련 문의는 고객센터로 연락주세요</li>
          </ul>
          <button className="settings-link-btn" onClick={() => navigate('/settings')}>
            정산 계좌 설정하기
          </button>
        </section>
      </div>
    </div>
  )
}

export default SettlementPage
