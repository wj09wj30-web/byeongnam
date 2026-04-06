import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { products } from '../data/products';
import ProductCard from '../components/product/ProductCard';
import { Button } from '../components/ui/button';
import { ArrowRight, Star, Quote, Instagram, Heart } from 'lucide-react';

const Home: React.FC = () => {
  const bestProducts = products.filter((p) => p.isBest);

  const reviews = [
    {
      id: 1,
      user: '김*희',
      rating: 5,
      content: '린넨 암막 커튼 설치했는데 방 분위기가 확 살아요. 암막 기능도 너무 좋고 소재가 정말 고급스럽네요.',
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 2,
      user: '이*준',
      rating: 5,
      content: '모달 침구 세트 구매했는데 정말 부드러워요. 잠이 솔솔 옵니다. 색감도 화면이랑 똑같아요.',
      image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=400',
    },
    {
      id: 3,
      user: '박*영',
      rating: 4,
      content: '쉬폰 커튼 나비주름이 너무 예뻐요. 거실이 훨씬 넓어 보이고 화사해졌습니다. 추천해요!',
      image: 'https://images.unsplash.com/photo-1548611635-b6e78bb0d502?auto=format&fit=crop&q=80&w=400',
    },
  ];

  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1920"
            alt="Hero Background"
            className="h-full w-full object-cover scale-105 animate-slow-zoom"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        <div className="container relative h-full flex flex-col justify-center items-start px-4">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl space-y-6"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-white leading-tight">
              지금 우리 집<br />
              <span className="text-primary-foreground/90">무드 바꾸기</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed">
              자연스러운 소재와 세련된 디자인으로 완성하는<br />
              나만의 내추럴 미니멀리즘 공간.
            </p>
            <div className="flex gap-4 pt-4">
              <Link to="/category/curtain">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-full">
                  쇼핑하기
                </Button>
              </Link>
              <Link to="/story">
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 px-8 py-6 text-lg rounded-full">
                  브랜드 스토리
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest">Scroll Down</span>
          <div className="w-px h-12 bg-white/30 animate-pulse" />
        </motion.div>
      </section>

      {/* Best Products */}
      <section className="container px-4">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div className="space-y-2">
            <span className="text-primary font-medium tracking-widest uppercase text-sm">Best Sellers</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold">가장 사랑받는 제품</h2>
          </div>
          <Link to="/category/all" className="group flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors">
            전체보기 <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {bestProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Brand Story Banner */}
      <section className="bg-secondary/5 py-24">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=1000"
                alt="Brand Story"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="text-primary font-medium tracking-widest uppercase text-sm">Our Philosophy</span>
                <h2 className="text-4xl md:text-5xl font-heading font-bold leading-tight">
                  시간이 흘러도 변치 않는<br />
                  자연스러운 아름다움
                </h2>
                <p className="text-lg text-foreground/70 leading-relaxed font-light">
                  병남 홈패션은 단순히 제품을 파는 것이 아니라, 
                  당신의 일상이 머무는 공간에 따뜻한 온기를 채우는 일을 합니다. 
                  엄선된 소재와 정교한 공정으로 완성된 제품들은 
                  시간이 흐를수록 당신의 공간에 자연스럽게 스며듭니다.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <h4 className="text-2xl font-heading font-bold text-primary">100%</h4>
                  <p className="text-sm text-foreground/60">친환경 소재 사용 지향</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-2xl font-heading font-bold text-primary">15+</h4>
                  <p className="text-sm text-foreground/60">숙련된 장인의 손길</p>
                </div>
              </div>
              <Link to="/story">
                <Button variant="outline" className="rounded-full px-8 py-6 border-primary text-primary hover:bg-primary hover:text-white transition-all">
                  브랜드 스토리 더보기
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Reviews */}
      <section className="container px-4">
        <div className="text-center space-y-4 mb-16">
          <span className="text-primary font-medium tracking-widest uppercase text-sm">Customer Reviews</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold">생생한 포토 리뷰</h2>
          <p className="text-foreground/60 max-w-xl mx-auto">
            병남 홈패션과 함께 완성된 고객님들의 소중한 공간을 만나보세요.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-secondary/10"
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={review.image}
                  alt={`Review by ${review.user}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 text-primary">
                  <Heart className="w-4 h-4 fill-current" />
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed line-clamp-3 italic">
                  "{review.content}"
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-secondary/10">
                  <span className="text-xs font-medium text-foreground/50">{review.user}님</span>
                  <Link to="/reviews" className="text-xs text-primary font-semibold hover:underline">
                    자세히 보기
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-16 flex justify-center">
          <Button variant="outline" className="rounded-full px-10 py-6 flex items-center gap-2 group">
            <Instagram className="w-5 h-5 text-primary" />
            <span>인스타그램에서 더보기</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </section>

      {/* Membership Banner */}
      <section className="container px-4">
        <div className="bg-primary rounded-3xl p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <path fill="#FFFFFF" d="M44.7,-76.4C58.1,-69.2,69.2,-58.1,76.4,-44.7C83.6,-31.3,86.9,-15.7,85.6,-0.7C84.4,14.2,78.5,28.5,70.3,41.1C62.1,53.7,51.5,64.7,38.8,72.4C26.1,80.1,13,84.5,-0.6,85.5C-14.2,86.5,-28.5,84.1,-41.5,77.1C-54.5,70.1,-66.3,58.5,-74.4,44.9C-82.5,31.3,-86.9,15.7,-86.3,0.3C-85.7,-15.1,-80.1,-30.2,-71.2,-43.1C-62.3,-56,-50.1,-66.7,-36.5,-73.7C-22.9,-80.7,-7.9,-84,7.5,-84C22.9,-84,31.3,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
            </svg>
          </div>
          <div className="relative z-10 max-w-2xl space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-white leading-tight">
                병남 홈패션 멤버십<br />
                첫 구매 10% 할인 혜택
              </h2>
              <p className="text-lg text-white/80 font-light">
                지금 가입하고 첫 구매 할인 쿠폰과 함께<br />
                다양한 멤버십 전용 혜택을 누려보세요.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 px-10 py-6 text-lg rounded-full">
                지금 가입하기
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 px-10 py-6 text-lg rounded-full">
                혜택 자세히 보기
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
