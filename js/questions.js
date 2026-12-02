const QUESTIONS = [
  // E / I (3문항)
  {
    id: 1,
    axis: "EI",
    movie: "나 홀로 집에",
    image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\ei1.jpg",
    question: "나 혼자 집에 있는 상황이 나에게는...",
    options: [
      { text: "심심하고 외로워서 친구나 사람을 찾게 된다", score: { E: 1 } },
      { text: "방해받지 않고 자유로워서 좋다", score: { I: 1 } }
    ]
  },
  {
    id: 2,
    axis: "EI",
    movie: "퀸카로 살아남는 법",
    image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\ei2.jpg",
    question: "모르는 사람들이 가득한 파티에 초대받았다면?",
    options: [
      { text: "갈 수 있다! 새로운 사람들과 어울리는 게 재밌다", score: { E: 1 } },
      { text: "부담스럽다. 아는 사람이 없으면 가기 망설여진다", score: { I: 1 } }
    ]
  },
  {
    id: 3,
    axis: "EI",
    movie: "마블",
    image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\ei3.png",
    question: "힘든 전투가 끝난 뒤 나는 어떤 상태일까?",
    options: [
      { text: "함께 싸운 동료들과 이야기 나누며 에너지를 채운다", score: { E: 1 } },
      { text: "조용한 곳에서 혼자 쉬면서 기력을 회복하고 싶다", score: { I: 1 } }
    ]
  },

  // S / N (3문항)
  {
    id: 4,
    axis: "SN",
    movie: "해리포터",
    image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\ns1.png",
    question: "이 영화를 보면서 나는...",
    options: [
      { text: "마법 주문이나 설정 같은 현실적인 디테일에 눈이 간다", score: { S: 1 } },
      { text: "어느 기숙사에 배정될지, 내가 마법사가 된다면 어떨지 상상해 봤다", score: { N: 1 } }
    ]
  },
  {
    id: 5,
    axis: "SN",
    movie: "월터의 상상은 현실이 된다",
    image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\ns2.png",
    question: "일상 속에서 멍하니 새로운 세계나 모험을 상상하는 편인가?",
    options: [
      { text: "눈앞에 당장 해야 할 현실과 일상에 집중하는 편이다", score: { S: 1 } },
      { text: "이런 상상을 자주 한다! 머릿속 이야기가 끊이지 않는다", score: { N: 1 } }
    ]
  },
  {
    id: 6,
    axis: "SN",
    movie: "인셉션",
    image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\ns3.png",
    question: "꿈을 꾸었을 때 비현실적인 장면을 보면?",
    options: [
      { text: "말이 안 된다고 생각하거나 현실과 연결해 떠올린다", score: { S: 1 } },
      { text: "그 자체를 즐기고 상징이나 의미를 생각해 본다", score: { N: 1 } }
    ]
  },

  // T / F (3문항)
  {
    id: 7,
    axis: "TF",
    movie: "트와이라잇",
    image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\tf1.png",
    question: "상대가 나를 위해서 멀리한다는 사실을 알았을 때?",
    options: [
      { text: "상황과 이유를 따져보면 이해가 된다", score: { T: 1 } },
      { text: "이유와 별개로 마음이 서운하고 섭섭하다", score: { F: 1 } }
    ]
  },
  {
    id: 8,
    axis: "TF",
    movie: "파이브 피트",
    image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\tf2.png",
    question: "사랑하는 사람을 위해서 일정 거리를 떨어져 있어야 한다면?",
    options: [
      { text: "안전과 원칙을 지키는 것이 맞다고 판단해 거리를 둔다", score: { T: 1 } },
      { text: "마음이 너무 아파서 떨어져 있는 것 자체가 힘들다", score: { F: 1 } }
    ]
  },
  {
    id: 9,
    axis: "TF",
    movie: "부산행",
    image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\tf3.png",
    question: "극한 상황에서 내 선택 기준에 더 가까운 쪽은?",
    options: [
      { text: "냉정하게 생존 확률과 상황을 먼저 분석한다", score: { T: 1 } },
      { text: "함께하는 사람의 감정과 관계가 최우선이다", score: { F: 1 } }
    ]
  },

  // P / J (3문항)
  {
    id: 10,
    axis: "PJ",
    movie: "미션 임파서블",
    image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\jp1.png",
    question: "오랜 시간 작전을 짜두었는데 계획이 틀어지면?",
    options: [
      { text: "현장에서 즉흥적으로 변수를 해결하는 것도 재밌다", score: { P: 1 } },
      { text: "계획대로 흘러가지 않아 답답하고 짜증이 난다", score: { J: 1 } }
    ]
  },
  {
    id: 11,
    axis: "PJ",
    movie: "짱구는 못 말려",
    image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\jp2.png",
    question: "이슬이 누나가 놀러 온다고 했을 때 나는?",
    options: [
      { text: "미리 정하기보다 그날 분위기대로 논다", score: { P: 1 } },
      { text: "무엇을 할지 미리 생각하고 계획한다", score: { J: 1 } }
    ]
  },
  {
    id: 12,
    axis: "PJ",
    movie: "클루리스",
    image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\jp3.png",
    question: "중요한 약속이나 데이트 전에 옷을 고를 때?",
    options: [
      { text: "그냥 당일에 기분에 따라 정한다", score: { P: 1 } },
      { text: "미리 입어보고 코디를 완성해 둔다", score: { J: 1 } }
    ]
  }
];
