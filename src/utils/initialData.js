export const initialSellers = [
  {
    id: '1',
    name: '포켓몬 카드샵',
    description: '포켓몬 카드 전문 / 희귀 카드 다수 보유',
    profileImage: 'https://via.placeholder.com/150?text=Pokemon',
    position: { x: 100, y: 150 },
    products: []
  },
  {
    id: '2',
    name: '유희왕 트레이딩',
    description: '유희왕 카드 / 오리파 운영',
    profileImage: 'https://via.placeholder.com/150?text=YuGiOh',
    position: { x: 300, y: 200 },
    products: []
  },
  {
    id: '3',
    name: '원피스 카드 코너',
    description: '원피스 카드게임 전문',
    profileImage: 'https://via.placeholder.com/150?text=OnePiece',
    position: { x: 500, y: 100 },
    products: []
  },
  {
    id: '4',
    name: '매직 더 개더링',
    description: 'MTG 카드 / 빈티지 카드',
    profileImage: 'https://via.placeholder.com/150?text=MTG',
    position: { x: 250, y: 300 },
    products: []
  }
]

export const CARD_RARITIES = [
  { id: 'common', name: '커먼', color: '#9E9E9E' },
  { id: 'uncommon', name: '언커먼', color: '#4CAF50' },
  { id: 'rare', name: '레어', color: '#2196F3' },
  { id: 'ultra', name: '울트라레어', color: '#9C27B0' },
  { id: 'secret', name: '시크릿레어', color: '#FF9800' }
]

export const CARD_CONDITIONS = [
  { id: 'mint', name: '민트' },
  { id: 'near-mint', name: '니어민트' },
  { id: 'excellent', name: '엑설런트' },
  { id: 'good', name: '굿' },
  { id: 'played', name: '플레이드' }
]

export const CARD_GRADING_COMPANIES = [
  { id: 'none', name: '등급 없음' },
  { id: 'psa', name: 'PSA' },
  { id: 'bgs', name: 'BGS' },
  { id: 'cgc', name: 'CGC' },
  { id: 'brg', name: 'BRG' }
]

export const initialProducts = []

export const initialWishlist = []
