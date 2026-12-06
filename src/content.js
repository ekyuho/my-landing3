const content = {
  brand: {
    name: '관리비 안심',
    tagline: '난방 효율 진단 서비스',
  },
  navigation: {
    label: '페이지 메뉴',
    links: [
      { label: '고객의 고민', href: '#concerns' },
      { label: '서비스 소개', href: '#service' },
      { label: '이용 흐름', href: '#process' },
      { label: '마무리', href: '#closing' },
    ],
    action: '서비스 알아보기',
  },
  hero: {
    eyebrow: '난방 효율 진단 서비스',
    title: '우리 집 난방,\n효율적으로 쓰이고 있을까요?',
    description: 'IoT 기기로 난방 효율을 진단하고, 필요하면 개선 방향을 제안합니다.',
    button: '서비스 알아보기',
    buttonHref: '#service',
    note: '난방비가 잘 쓰이고 있는지 궁금한 마음에서 시작합니다.',
    visualLabel: '난방 효율을 살펴봐요',
    visualCaption: '우리 집 난방',
  },
  concerns: {
    id: 'concerns',
    eyebrow: '고객의 고민',
    title: '겨울 난방비, 잘 쓰이고 있는지 궁금하신가요?',
    description: '매달 내는 관리비, 난방이 효율적으로 되고 있는지 알고 싶을 때가 있습니다.',
    cards: [
      { number: '01', title: '우리 집 난방은', description: '효율적으로 되고 있을까요?' },
      { number: '02', title: '난방비는', description: '잘 쓰이고 있는 걸까요?' },
      { number: '03', title: '더 나은 난방을 위해', description: '무엇을 바꿔야 할지 알고 싶어요.' },
    ],
  },
  service: {
    id: 'service',
    eyebrow: '서비스 소개',
    title: '난방 효율을 살펴보고, 개선 방향을 찾아요',
    description: '관리비 안심은 IoT 기기를 활용해 난방 효율을 진단하고, 필요한 경우 개선 방향을 제안하는 서비스입니다.',
    points: [
      { number: '01', title: '효율 진단', description: '난방이 효율적으로 이뤄지고 있는지 살펴봅니다.' },
      { number: '02', title: '개선 방향 제안', description: '진단 결과를 바탕으로 난방 개선 방향을 제안합니다.' },
    ],
    note: '난방 효율에 대한 궁금증을 확인할 수 있도록 돕습니다.',
    visualLabel: '난방 효율 진단',
  },
  process: {
    id: 'process',
    eyebrow: '이용 흐름',
    title: '난방 효율을 살펴보는 세 단계',
    description: 'IoT 기기를 활용한 진단에서 개선 방향 제안까지 이어집니다.',
    steps: [
      { number: '01', title: 'IoT 기기 활용', description: 'IoT 기기를 활용해 난방 관련 정보를 살펴봅니다.' },
      { number: '02', title: '효율 진단', description: '살펴본 정보를 바탕으로 난방 효율을 진단합니다.' },
      { number: '03', title: '개선 방향 제안', description: '필요하면 더 나은 난방을 위한 개선 방향을 제안합니다.' },
    ],
  },
  closing: {
    id: 'closing',
    eyebrow: '관리비 안심',
    title: '우리 집 난방 효율, 함께 살펴봐요',
    description: '난방비가 잘 쓰이고 있는지 궁금하다면 서비스 내용을 더 살펴보세요.',
    button: '서비스 다시 보기',
    buttonHref: '#service',
  },
  footer: {
    note: '난방 효율을 진단하고, 필요한 개선 방향을 제안합니다.',
    backToTop: '맨 위로',
  },
  accessibility: {
    brandLink: '관리비 안심 홈으로 이동',
    decorative: '집 모양으로 난방 효율 서비스를 표현한 장식 이미지',
  },
};

export default content;
