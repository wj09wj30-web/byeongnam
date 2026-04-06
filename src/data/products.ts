export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'curtain' | 'bedding' | 'deco';
  image: string;
  description: string;
  material: string;
  features: string[];
  colors: string[];
  isBest?: boolean;
}

export const products: Product[] = [
  {
    id: 'c1',
    name: '내추럴 린넨 암막 커튼',
    price: 45000,
    category: 'curtain',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800',
    description: '자연스러운 린넨의 질감과 완벽한 암막 기능을 동시에 갖춘 베스트셀러 커튼입니다.',
    material: '린넨 혼방',
    features: ['99% 암막', '방한/방풍', '세탁기 사용 가능'],
    colors: ['아이보리', '베이지', '오트밀', '그레이'],
    isBest: true,
  },
  {
    id: 'c2',
    name: '화이트 쉬폰 나비주름 커튼',
    price: 28000,
    category: 'curtain',
    image: 'https://images.unsplash.com/photo-1548611635-b6e78bb0d502?auto=format&fit=crop&q=80&w=800',
    description: '부드럽게 떨어지는 나비주름으로 공간을 더욱 화사하고 넓어 보이게 합니다.',
    material: '쉬폰',
    features: ['비침 방지', '부드러운 드레이프', '먼지 없는 소재'],
    colors: ['화이트'],
    isBest: true,
  },
  {
    id: 'b1',
    name: '60수 모달 코튼 침구 세트',
    price: 125000,
    category: 'bedding',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800',
    description: '실크 같은 부드러움과 면의 쾌적함을 동시에 느낄 수 있는 최고급 모달 침구입니다.',
    material: '모달 70% + 면 30%',
    features: ['항균 가공', '먼지 최소화', '사계절용'],
    colors: ['샌드베이지', '더스티핑크', '세이지그린', '차콜'],
    isBest: true,
  },
  {
    id: 'b2',
    name: '워싱 린넨 침구 커버',
    price: 89000,
    category: 'bedding',
    image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=800',
    description: '시간이 흐를수록 멋스러운 워싱 린넨 소재로 내추럴한 침실 분위기를 연출하세요.',
    material: '워싱 린넨 100%',
    features: ['통기성 우수', '자연스러운 주름', '흡습성'],
    colors: ['내추럴', '화이트', '스카이블루'],
    isBest: false,
  },
  {
    id: 'd1',
    name: '핸드메이드 마크라메 월행잉',
    price: 32000,
    category: 'deco',
    image: 'https://images.unsplash.com/photo-1528255671579-01b9e182ed1d?auto=format&fit=crop&q=80&w=800',
    description: '벽면에 따뜻한 감성을 더해주는 핸드메이드 마크라메 장식입니다.',
    material: '면사',
    features: ['핸드메이드', '친환경 소재'],
    colors: ['아이보리'],
    isBest: false,
  },
];
