
import { GameSet } from './types';

const parseWords = (str: string) => str.split(' ').filter(w => w.length > 0);

export const GAME_SETS: GameSet[] = [
  {
    id: 1, title: "과일 바구니",
    stages: [
      { level: 1, description: "1단계 (1글자)", words: parseWords("배 배 감 배 감 감 배 감") },
      { level: 2, description: "2단계 (2글자)", words: parseWords("사과 포도 포도 사과 사과 포도 사과 포도") },
      { level: 3, description: "3단계 (함정 A)", words: parseWords("자두 호두 자두 자두 호두 자두 호두 호두") },
      { level: 4, description: "4단계 (함정 B)", words: parseWords("호두 자두 호두 호두 자두 호두 자두 자두") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("바나나 토마토 바나나 바나나 토마토 바나나 토마토 토마토") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("파인애플 아보카도 아보카도 파인애플 파인애플 아보카도 파인애플 아보카도") },
    ]
  },
  {
    id: 2, title: "동물원",
    stages: [
      { level: 1, description: "1단계 (1글자)", words: parseWords("곰 곰 범 곰 범 범 곰 범") },
      { level: 2, description: "2단계 (2글자)", words: parseWords("사자 타조 타조 사자 타조 사자 사자 타조") },
      { level: 3, description: "3단계 (함정 A)", words: parseWords("노루 고래 노루 노루 고래 고래 노루 고래") },
      { level: 4, description: "4단계 (함정 B)", words: parseWords("고래 노루 고래 고래 노루 고래 노루 노루") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("고릴라 코알라 코알라 고릴라 고릴라 코알라 고릴라 코알라") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("아기상어 바다거북 아기상어 아기상어 바다거북 바다거북 아기상어 바다거북") },
    ]
  },
  {
    id: 3, title: "맛있는 간식",
    stages: [
      { level: 1, description: "1단계", words: parseWords("떡 빵 떡 떡 빵 떡 빵 빵") },
      { level: 2, description: "2단계", words: parseWords("김밥 쫄면 쫄면 김밥 김밥 쫄면 김밥 쫄면") },
      { level: 3, description: "3단계", words: parseWords("감자 과자 감자 감자 과자 과자 감자 과자") },
      { level: 4, description: "4단계", words: parseWords("과자 감자 과자 과자 감자 과자 감자 감자") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("떡볶이 핫도그 핫도그 떡볶이 핫도그 핫도그 떡볶이 떡볶이") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("계란말이 메추리알 메추리알 계란말이 계란말이 메추리알 계란말이 메추리알") },
    ]
  },
  {
    id: 4, title: "문구점",
    stages: [
      { level: 1, description: "1단계", words: parseWords("펜 펜 자 펜 자 자 펜 자") },
      { level: 2, description: "2단계", words: parseWords("가위 풀 풀 가위 가위 풀 가위 풀") },
      { level: 3, description: "3단계", words: parseWords("물감 곶감 물감 물감 곶감 곶감 물감 곶감") },
      { level: 4, description: "4단계", words: parseWords("곶감 물감 곶감 곶감 물감 곶감 물감 물감") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("지우개 필통 지우개 지우개 필통 지우개 필통 필통") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("스케치북 크레파스 크레파스 스케치북 스케치북 크레파스 스케치북 크레파스") },
    ]
  },
  {
    id: 5, title: "우리집 거실",
    stages: [
      { level: 1, description: "1단계", words: parseWords("문 방 문 문 방 문 방 방") },
      { level: 2, description: "2단계", words: parseWords("침대 소파 소파 침대 침대 소파 침대 소파") },
      { level: 3, description: "3단계", words: parseWords("현관 현금 현관 현관 현금 현금 현관 현금") },
      { level: 4, description: "4단계", words: parseWords("현금 현관 현금 현금 현관 현금 현관 현관") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("옷걸이 옷장 옷장 옷걸이 옷걸이 옷장 옷걸이 옷장") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("가습기 전자렌지 전자렌지 가습기 가습기 전자렌지 가습기 전자렌지") },
    ]
  },
  {
    id: 6, title: "탈것 타자",
    stages: [
      { level: 1, description: "1단계", words: parseWords("차 배 차 차 배 차 배 배") },
      { level: 2, description: "2단계", words: parseWords("택시 버스 버스 택시 택시 버스 택시 버스") },
      { level: 3, description: "3단계", words: parseWords("기차 기자 기차 기차 기자 기자 기차 기자") },
      { level: 4, description: "4단계", words: parseWords("기자 기차 기자 기자 기차 기자 기차 기차") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("자전거 킥보드 킥보드 자전거 자전거 킥보드 자전거 킥보드") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("지하철 비행기 비행기 지하철 지하철 비행기 지하철 비행기") },
    ]
  },
  {
    id: 7, title: "디지털 세상",
    stages: [
      { level: 1, description: "1단계", words: parseWords("폰 탭 폰 폰 탭 폰 탭 탭") },
      { level: 2, description: "2단계", words: parseWords("마우스 키보드 키보드 마우스 마우스 키보드 마우스 키보드") },
      { level: 3, description: "3단계", words: parseWords("전선 생선 전선 전선 생선 생선 전선 생선") },
      { level: 4, description: "4단계", words: parseWords("생선 전선 생선 생선 전선 생선 전선 전선") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("모니터 비디오 비디오 모니터 모니터 비디오 모니터 비디오") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("일시정지 새로고침 새로고침 일시정지 일시정지 새로고침 일시정지 새로고침") },
    ]
  },
  {
    id: 8, title: "날씨",
    stages: [
      { level: 1, description: "1단계", words: parseWords("해 달 해 해 달 해 달 달") },
      { level: 2, description: "2단계", words: parseWords("구름 바람 바람 구름 구름 바람 구름 바람") },
      { level: 3, description: "3단계", words: parseWords("태풍 폭풍 태풍 태풍 폭풍 폭풍 태풍 폭풍") },
      { level: 4, description: "4단계", words: parseWords("폭풍 태풍 폭풍 폭풍 태풍 폭풍 태풍 태풍") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("소나기 무지개 무지개 소나기 소나기 무지개 소나기 무지개") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("일기예보 미세먼지 미세먼지 일기예보 일기예보 미세먼지 일기예보 미세먼지") },
    ]
  },
  {
    id: 9, title: "신체",
    stages: [
      { level: 1, description: "1단계", words: parseWords("눈 코 눈 눈 코 눈 코 코") },
      { level: 2, description: "2단계", words: parseWords("머리 어깨 어깨 머리 머리 어깨 머리 어깨") },
      { level: 3, description: "3단계", words: parseWords("오른발 왼발 오른발 오른발 왼발 왼발 오른발 왼발") },
      { level: 4, description: "4단계", words: parseWords("왼발 오른발 왼발 왼발 오른발 왼발 오른발 오른발") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("엉덩이 종아리 종아리 엉덩이 엉덩이 종아리 엉덩이 종아리") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("손톱발톱 머리카락 머리카락 손톱발톱 손톱발톱 머리카락 손톱발톱 머리카락") },
    ]
  },
  {
    id: 10, title: "색깔 놀이",
    stages: [
      { level: 1, description: "1단계", words: parseWords("흰 검 흰 흰 검 흰 검 검") },
      { level: 2, description: "2단계", words: parseWords("빨강 파랑 파랑 빨강 빨강 파랑 빨강 파랑") },
      { level: 3, description: "3단계", words: parseWords("하늘 마늘 하늘 하늘 마늘 마늘 하늘 마늘") },
      { level: 4, description: "4단계", words: parseWords("마늘 하늘 마늘 마늘 하늘 마늘 하늘 하늘") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("보라색 초록색 초록색 보라색 보라색 초록색 보라색 초록색") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("에메랄드 다이아 다이아 에메랄드 에메랄드 다이아 에메랄드 다이아") },
    ]
  },
  {
    id: 11, title: "스포츠",
    stages: [
      { level: 1, description: "1단계", words: parseWords("공 골 공 공 골 공 골 골") },
      { level: 2, description: "2단계", words: parseWords("축구 농구 농구 축구 축구 농구 축구 농구") },
      { level: 3, description: "3단계", words: parseWords("양궁 장구 양궁 양궁 장구 장구 양궁 장구") },
      { level: 4, description: "4단계", words: parseWords("장구 양궁 장구 장구 양궁 장구 양궁 양궁") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("야구공 배구공 배구공 야구공 야구공 배구공 야구공 배구공") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("배드민턴 탁구라켓 탁구라켓 배드민턴 배드민턴 탁구라켓 배드민턴 탁구라켓") },
    ]
  },
  {
    id: 12, title: "바다 친구들",
    stages: [
      { level: 1, description: "1단계", words: parseWords("게 회 게 게 회 게 회 회") },
      { level: 2, description: "2단계", words: parseWords("참치 꽁치 꽁치 참치 참치 꽁치 참치 꽁치") },
      { level: 3, description: "3단계", words: parseWords("새우 여우 새우 새우 여우 여우 새우 여우") },
      { level: 4, description: "4단계", words: parseWords("여우 새우 여우 여우 새우 여우 새우 새우") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("오징어 문어 문어 오징어 오징어 문어 오징어 문어") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("바다거북 아기상어 아기상어 바다거북 바다거북 아기상어 바다거북 아기상어") },
    ]
  },
  {
    id: 13, title: "직업",
    stages: [
      { level: 1, description: "1단계", words: parseWords("왕 종 왕 왕 종 왕 종 종") },
      { level: 2, description: "2단계", words: parseWords("의사 판사 판사 의사 의사 판사 의사 판사") },
      { level: 3, description: "3단계", words: parseWords("가수 가스 가수 가수 가스 가스 가수 가스") },
      { level: 4, description: "4단계", words: parseWords("가스 가수 가스 가스 가수 가스 가수 가수") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("요리사 변호사 변호사 요리사 요리사 변호사 요리사 변호사") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("소방대원 경찰대원 경찰대원 소방대원 소방대원 경찰대원 소방대원 경찰대원") },
    ]
  },
  {
    id: 14, title: "카페",
    stages: [
      { level: 1, description: "1단계", words: parseWords("컵 콩 컵 컵 콩 컵 콩 콩") },
      { level: 2, description: "2단계", words: parseWords("커피 우유 우유 커피 커피 우유 커피 우유") },
      { level: 3, description: "3단계", words: parseWords("라떼 빨대 라떼 라떼 빨대 빨대 라떼 빨대") },
      { level: 4, description: "4단계", words: parseWords("빨대 라떼 빨대 빨대 라떼 빨대 라떼 라떼") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("스무디 에이드 에이드 스무디 스무디 에이드 스무디 에이드") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("카푸치노 마키아또 마키아또 카푸치노 카푸치노 마키아또 카푸치노 마키아또") },
    ]
  },
  {
    id: 15, title: "패션왕",
    stages: [
      { level: 1, description: "1단계", words: parseWords("옷 갓 옷 옷 갓 옷 갓 갓") },
      { level: 2, description: "2단계", words: parseWords("양말 신발 신발 양말 양말 신발 양말 신발") },
      { level: 3, description: "3단계", words: parseWords("조끼 토끼 조끼 조끼 토끼 토끼 조끼 토끼") },
      { level: 4, description: "4단계", words: parseWords("토끼 조끼 토끼 토끼 조끼 토끼 조끼 조끼") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("원피스 투피스 투피스 원피스 원피스 투피스 원피스 투피스") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("와이셔츠 넥타이 넥타이 와이셔츠 와이셔츠 넥타이 와이셔츠 넥타이") },
    ]
  },
  {
    id: 16, title: "곤충 박사",
    stages: [
      { level: 1, description: "1단계", words: parseWords("벌 알 벌 벌 알 벌 알 알") },
      { level: 2, description: "2단계", words: parseWords("개미 거미 거미 개미 개미 거미 개미 거미") },
      { level: 3, description: "3단계", words: parseWords("파리 다리 파리 파리 다리 다리 파리 다리") },
      { level: 4, description: "4단계", words: parseWords("다리 파리 다리 다리 파리 다리 파리 파리") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("잠자리 메뚜기 메뚜기 잠자리 잠자리 메뚜기 잠자리 메뚜기") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("사슴벌레 장수풍뎅 장수풍뎅 사슴벌레 사슴벌레 장수풍뎅 사슴벌레 장수풍뎅") },
    ]
  },
  {
    id: 17, title: "악기",
    stages: [
      { level: 1, description: "1단계", words: parseWords("북 징 북 북 징 북 징 징") },
      { level: 2, description: "2단계", words: parseWords("기타 드럼 드럼 기타 기타 드럼 기타 드럼") },
      { level: 3, description: "3단계", words: parseWords("가사 간사 가사 가사 간사 간사 가사 간사") },
      { level: 4, description: "4단계", words: parseWords("간사 가사 간사 간사 가사 간사 가사 가사") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("피아노 오르간 오르간 피아노 피아노 오르간 피아노 오르간") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("바이올린 첼로 첼로 바이올린 바이올린 첼로 바이올린 첼로") },
    ]
  },
  {
    id: 18, title: "시간",
    stages: [
      { level: 1, description: "1단계", words: parseWords("초 분 초 초 분 초 분 분") },
      { level: 2, description: "2단계", words: parseWords("하루 이틀 이틀 하루 하루 이틀 하루 이틀") },
      { level: 3, description: "3단계", words: parseWords("오전 동전 오전 오전 동전 동전 오전 동전") },
      { level: 4, description: "4단계", words: parseWords("동전 오전 동전 동전 오전 동전 오전 오전") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("일주일 공휴일 공휴일 일주일 일주일 공휴일 일주일 공휴일") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("아침점심 저녁새벽 저녁새벽 아침점심 아침점심 저녁새벽 아침점심 저녁새벽") },
    ]
  },
  {
    id: 19, title: "감정 표현",
    stages: [
      { level: 1, description: "1단계", words: parseWords("화 악 화 화 악 화 악 악") },
      { level: 2, description: "2단계", words: parseWords("웃음 울음 울음 웃음 웃음 울음 웃음 울음") },
      { level: 3, description: "3단계", words: parseWords("메롱 멜론 메롱 메롱 멜론 멜론 메롱 멜론") },
      { level: 4, description: "4단계", words: parseWords("멜론 메롱 멜론 멜론 메롱 멜론 메롱 메롱") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("사랑해 미안해 미안해 사랑해 사랑해 미안해 사랑해 미안해") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("두근두근 콩닥콩닥 콩닥콩닥 두근두근 두근두근 콩닥콩닥 두근두근 콩닥콩닥") },
    ]
  },
  {
    id: 20, title: "부엌",
    stages: [
      { level: 1, description: "1단계", words: parseWords("밥 국 밥 밥 국 밥 국 국") },
      { level: 2, description: "2단계", words: parseWords("식칼 도마 도마 식칼 식칼 도마 식칼 도마") },
      { level: 3, description: "3단계", words: parseWords("식초 양초 식초 식초 양초 양초 식초 양초") },
      { level: 4, description: "4단계", words: parseWords("양초 식초 양초 양초 식초 양초 식초 식초") },
      { level: 5, description: "5단계 (3글자)", words: parseWords("뚝배기 주전자 주전자 뚝배기 뚝배기 주전자 뚝배기 주전자") },
      { level: 6, description: "6단계 (4글자)", words: parseWords("고무장갑 수세미 수세미 고무장갑 고무장갑 수세미 고무장갑 수세미") },
    ]
  },
];

export const WORD_TO_ICON: Record<string, string> = {
  // Fruit
  "배": "🍐", "감": "🍊", "사과": "🍎", "포도": "🍇", "자두": "🍑", "호두": "🥜", "파인애플": "🍍", "아보카도": "🥑", "바나나": "🍌", "토마토": "🍅",
  // Animal
  "곰": "🐻", "범": "🐯", "사자": "🦁", "타조": "🦒", "노루": "🦌", "고래": "🐳", "아기상어": "🦈", "바다거북": "🐢", "고릴라": "🦍", "코알라": "🐨",
  // Food
  "떡": "🍡", "빵": "🍞", "김밥": "🍙", "쫄면": "🍜", "감자": "🥔", "과자": "🍪", "계란말이": "🍳", "메추리알": "🥚", "떡볶이": "🥘", "핫도그": "🌭",
  // Stationery
  "펜": "🖊️", "자": "📏", "가위": "✂️", "풀": "🧴", "물감": "🎨", "곶감": "🍊", "스케치북": "📔", "크레파스": "🖍️", "지우개": "🧼", "필통": "✏️",
  // Living Room
  "문": "🚪", "방": "🏠", "침대": "🛏️", "소파": "🛋️", "현관": "🏘️", "현금": "💸", "가습기": "🌬️", "전자렌지": "📟", "옷걸이": "🧥", "옷장": "🚪",
  // Vehicle
  "차": "🚗", "택시": "🚕", "버스": "🚌", "기차": "🚂", "기자": "🎤", "지하철": "🚇", "비행기": "✈️", "자전거": "🚲", "킥보드": "🛴",
  // Digital
  "폰": "📱", "탭": "💻", "마우스": "🖱️", "키보드": "⌨️", "전선": "🔌", "생선": "🐟", "일시정지": "⏸️", "새로고침": "🔄", "모니터": "🖥️", "비디오": "📽️",
  // Weather
  "해": "☀️", "달": "🌙", "구름": "☁️", "바람": "💨", "태풍": "🌀", "폭풍": "⛈️", "일기예보": "📺", "미세먼지": "🌫️", "소나기": "🌦️", "무지개": "🌈",
  // Body
  "눈": "👁️", "코": "👃", "머리": "💆", "어깨": "💪", "오른발": "👣", "왼발": "👟", "손톱발톱": "💅", "머리카락": "💇", "엉덩이": "🍑", "종아리": "🦵",
  // Colors
  "흰": "⚪", "검": "⚫", "빨강": "🔴", "파랑": "🔵", "하늘": "☁️", "마늘": "🧄", "에메랄드": "💎", "다이아": "💍", "보라색": "💜", "초록색": "💚",
  // Sports
  "공": "⚽", "골": "🥅", "축구": "⚽", "농구": "🏀", "양궁": "🏹", "장구": "🥁", "배드민턴": "🏸", "탁구라켓": "🏓", "야구공": "⚾", "배구공": "🏐",
  // Sea
  "게": "🦀", "회": "🍣", "참치": "🐟", "꽁치": "🐟", "새우": "🦐", "여우": "🦊", "오징어": "🦑", "문어": "🐙",
  // Jobs
  "왕": "👑", "종": "🔔", "의사": "👨‍⚕️", "판사": "⚖️", "가수": "🎤", "가스": "⛽", "소방대원": "👨‍🚒", "경찰대원": "👮", "요리사": "👨‍🍳", "변호사": "👨‍⚖️",
  // Cafe
  "컵": "🥤", "콩": "https://cdn-icons-png.flaticon.com/512/204/204707.png", "커피": "☕", "우유": "🥛", "라떼": "☕", "빨대": "🥤", "카푸치노": "☕", "마키아또": "☕", "스무디": "🥤", "에이드": "🍹",
  // Fashion
  "옷": "👕", "갓": "https://gongu.copyright.or.kr/gongu/wrt/cmmn/wrtFileImageView.do?wrtSn=13049404&filePath=L2Rpc2sxL25ld2RhdGEvMjAxNy8yMS9DTFM0L1dSVF9UUkVBU1VSRV9IVU5UXzIwMTcwOTExXzU0Mg==&thumbAt=Y&thumbSe=b_tbumb&wrtTy=10004", "양말": "🧦", "신발": "👟", "조끼": "🎽", "토끼": "🐰", "와이셔츠": "👔", "넥타이": "👔", "원피스": "👗", "투피스": "👗",
  // Insects
  "벌": "🐝", "알": "🥚", "개미": "🐜", "거미": "🕷️", "파리": "https://img.icons8.com/fluent/1200/fly.jpg", "다리": "🦵", "사슴벌레": "🪲", "장수풍뎅": "🪲", "잠자리": "🛸", "메뚜기": "🦗",
  // Instruments
  "북": "🥁", "징": "📀", "기타": "🎸", "드럼": "🥁", "가사": "📝", "간사": "🤵", "바이올린": "🎻", "첼로": "🎻", "피아노": "🎹", "오르간": "https://cdn-icons-png.flaticon.com/512/836/836925.png",
  // Time
  "초": "⏱️", "분": "⏳", "하루": "📅", "이틀": "📅", "오전": "🌅", "동전": "https://cdn-icons-png.flaticon.com/512/10693/10693001.png", "아침점심": "🍱", "저녁새벽": "🌃", "일주일": "🗓️", "공휴일": "🎉",
  // Emotion
  "화": "🔥", "악": "👺", "웃음": "😄", "울음": "😭", "메롱": "😛", "멜론": "🍈", "두근두근": "💓", "콩닥콩닥": "💗", "사랑해": "❤️", "미안해": "🙏",
  // Kitchen
  "밥": "🍚", "국": "🥣", "식칼": "🔪", "도마": "https://cdn-icons-png.flaticon.com/512/3100/3100656.png", "식초": "🧴", "양초": "🕯️", "고무장갑": "🧤", "수세미": "🧽", "뚝배기": "🍲", "주전자": "🫖",
};

export const DEFAULT_ICON = "💬";
