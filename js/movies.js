const MOVIE_RECOMMENDATIONS = {
    INTJ: {
        title: "인셉션",
        image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\인셉션.jpg",
        summary: "전략적 사고와 깊은 통찰을 지닌 설계자형",
        reason: "복잡한 구조와 치밀한 복선, 철학적인 질문을 좋아하는 유형에게 추천합니다."
    },
    INTP: {
        title: "이미테이션 게임",
        image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\이미테이션 게임.jpg",
        summary: "논리와 호기심으로 본질을 파고드는 탐구자형",
        reason: "독창적인 사고와 논리, 세상의 통념을 넘어서는 천재의 이야기를 담았습니다."
    },
    ENTJ: {
        title: "더 울프 오브 월 스트리트",
        image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\더 울프 오브 월 스트리트.jpg",
        summary: "목표를 향해 거침없이 나아가는 추진력 있는 리더형",
        reason: "야망과 성공 욕구, 권력의 이면을 "
    },
    ENTP: {
        title: "소셜 네트워크",
        image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\소셜 네트워크.jpg",
        summary: "아이디어와 토론으로 판을 바꾸는 혁신가형",
        reason: "기발한 발상과 도전 정신, 논쟁과 경쟁을 즐기는 사람에게 추천합니다."
    },
    INFJ: {
        title: "죽은 시인의 사회",
        image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\죽은 시인의 사회.jpg",
        summary: "깊은 공감과 신념으로 진정한 가치를 찾는 조언가형",
        reason: "삶의 의미와 신념, 자신만의 길을 찾아가는 이야기입니다."
    },
    INFP: {
        title: "작은 아씨들",
        image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\작은 아씨들.jpg",
        summary: "따뜻한 감성과 이상을 품은 낭만적 이상주의자형",
        reason: "꿈과 사랑, 가족, 독립에 관한 섬세하고 따뜻한 이야기입니다."
    },
    ENFJ: {
        title: "위대한 쇼맨",
        image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\위대한 쇼맨.jpg",
        summary: "사람들의 마음을 움직여 비전을 현실로 만드는 선도자형",
        reason: "사람들을 하나로 모으고 꿈을 현실로 만들어 가는 열정적인 이야기입니다."
    },
    ENFP: {
        title: "에브리씽 에브리웨어 올 앳 원스",
        image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\에브리씽 에브리웨어 올 앳 원스.jpg",
        summary: "넘치는 상상력과 에너지로 가능성을 여는 활동가형",
        reason: "기발하고 자유로운 상상력 속에서 삶과 사랑의 의미를 발견합니다."
    },
    ISTJ: {
        title: "다키스트 아워",
        image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\다키스트 아워.jpg",
        summary: "책임감과 원칙으로 흔들림 없이 역할을 다하는 현실주의자형",
        reason: "위기의 순간 원칙과 책임을 지키는 지도자의 이야기입니다."
    },
    ISFJ: {
        title: "인턴",
        image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\인턴.jpg",
        summary: "세심한 배려와 성실함으로 주변을 지키는 수호자형",
        reason: "배려와 성실함, 세대를 초월한 우정을 담은 따뜻한 영화입니다."
    },
    ESTJ: {
        title: "탑건: 매버릭",
        image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\탑건.jpg",
        summary: "실행력과 리더십으로 조직을 이끄는 관리자형",
        reason: "책임감과 실력, 조직을 이끄는 리더십을 다룬 작품입니다."
    },
    ESFJ: {
        title: "월터의 상상은 현실이 된다",
        image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\월터의 상상은 현실이 된다.jpg",
        summary: "사람들과 어울리며 새로운 경험으로 일상을 넓히는 조화로운 소통가형",
        reason: "평범한 일상에서 벗어나 새로운 세상과 사람들을 만나는 이야기입니다."
    },
    ISTP: {
        title: "드라이브",
        image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\드라이브.jpg",
        summary: "침착한 관찰력과 행동력으로 상황을 돌파하는 장인형",
        reason: "말보다 행동으로 보여주는 주인공과 감각적인 연출이 인상적인 영화입니다."
    },
    ISFP: {
        title: "어바웃 타임",
        image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\어바웃 타임.jpg",
        summary: "소소한 순간의 온기와 감성을 소중히 여기는 예술가형",
        reason: "일상의 아름다움과 사랑하는 사람들과 보내는 시간의 소중함을 전합니다."
    },
    ESTP: {
        title: "매드 맥스: 분노의 도로",
        image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\스매드맥.jpg",
        summary: "순발력과 대담함으로 현장을 장악하는 모험가형",
        reason: "거침없는 속도감과 긴장감, 극한의 상황에서 펼쳐지는 행동력을 보여줍니다."
    },
    ESFP: {
        title: "라라랜드",
        image: "C:\\Users\\Yeonw\\OneDrive\\바탕 화면\\오픈소스\\mbti-test\\assets\\라라랜드.jpg",
        summary: "현재의 즐거움과 열정으로 주변을 밝히는 자유로운 스타형",
        reason: "생생한 에너지와 꿈을 향한 설렘을 가득 담은 작품입니다."
    }
    
}