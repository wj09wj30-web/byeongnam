import React from 'react';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { User, Package, Heart, CreditCard, Settings, ChevronRight, Truck, CheckCircle2, Clock, MapPin, Star, Gift } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const MyPage: React.FC = () => {
  const { recentlyViewed } = useRecentlyViewed();

  const orderHistory = [
    {
      id: 'ORD-20260324-001',
      date: '2026.03.24',
      product: '내추럴 린넨 암막 커튼',
      price: 45000,
      status: '배송중',
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=200',
    },
    {
      id: 'ORD-20260215-002',
      date: '2026.02.15',
      product: '화이트 쉬폰 나비주름 커튼',
      price: 28000,
      status: '배송완료',
      image: 'https://images.unsplash.com/photo-1548611635-b6e78bb0d502?auto=format&fit=crop&q=80&w=200',
    },
  ];

  const trackingSteps = [
    { label: '결제완료', icon: CreditCard, active: true, completed: true },
    { label: '상품준비중', icon: Clock, active: true, completed: true },
    { label: '배송중', icon: Truck, active: true, completed: false },
    { label: '배송완료', icon: CheckCircle2, active: false, completed: false },
  ];

  return (
    <div className="container px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white rounded-3xl p-8 border border-secondary/10 shadow-sm space-y-6 text-center">
            <div className="relative inline-block">
              <div className="w-24 h-24 rounded-full bg-secondary/10 flex items-center justify-center mx-auto border-4 border-white shadow-md overflow-hidden">
                <User className="w-12 h-12 text-secondary" />
              </div>
              <Badge className="absolute -bottom-1 -right-1 bg-primary text-white border-none px-3 py-1 text-[10px] font-bold">
                GOLD
              </Badge>
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold">김병남님</h3>
              <p className="text-xs text-foreground/50">wj09wj30@gmail.com</p>
            </div>
            <Button variant="outline" size="sm" className="w-full rounded-full border-secondary/20 text-xs font-bold">
              프로필 수정
            </Button>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-secondary/10 shadow-sm space-y-2">
            {[
              { label: '주문/배송 조회', icon: Package, active: true },
              { label: '위시리스트', icon: Heart, active: false },
              { label: '포인트/쿠폰', icon: Gift, active: false },
              { label: '나의 리뷰', icon: Star, active: false },
              { label: '1:1 문의', icon: Settings, active: false },
            ].map((item) => (
              <Button 
                key={item.label} 
                variant="ghost" 
                className={`w-full justify-between rounded-xl py-6 px-4 transition-all ${
                  item.active ? 'bg-primary/5 text-primary' : 'text-foreground/60 hover:bg-secondary/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 opacity-30" />
              </Button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-12">
          {/* Membership Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: '보유 포인트', value: '12,500P', icon: Star },
              { label: '사용 가능한 쿠폰', value: '3장', icon: Gift },
              { label: '이번 달 구매 혜택', value: '무료배송', icon: Truck },
            ].map((item) => (
              <Card key={item.label} className="rounded-3xl border-secondary/10 shadow-sm hover:shadow-md transition-all overflow-hidden group">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-foreground/50">{item.label}</span>
                    <item.icon className="w-4 h-4 text-primary opacity-50 group-hover:opacity-100 transition-opacity" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-foreground">{item.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Current Delivery Tracking */}
          <div className="bg-white rounded-3xl p-8 border border-secondary/10 shadow-sm space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Truck className="w-6 h-6 text-primary" />
                실시간 배송 현황
              </h3>
              <span className="text-xs text-foreground/40">송장번호: 1234567890</span>
            </div>
            
            <div className="relative flex justify-between items-center max-w-2xl mx-auto py-4">
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-secondary/10 -translate-y-1/2 z-0" />
              <div 
                className="absolute top-1/2 left-0 h-1 bg-primary -translate-y-1/2 z-0 transition-all duration-1000" 
                style={{ width: '66%' }} 
              />
              
              {trackingSteps.map((step, i) => (
                <div key={i} className="relative z-10 flex flex-col items-center gap-3">
                  <div 
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                      step.completed 
                        ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                        : step.active 
                          ? 'bg-white border-2 border-primary text-primary animate-pulse' 
                          : 'bg-white border-2 border-secondary/20 text-secondary/30'
                    }`}
                  >
                    <step.icon className="w-5 h-5" />
                  </div>
                  <span className={`text-xs font-bold ${step.active ? 'text-primary' : 'text-foreground/40'}`}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="bg-secondary/5 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-white shadow-sm">
                  <img 
                    src={orderHistory[0].image} 
                    alt="Current Order" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-foreground/50">현재 위치: 서울 강남 터미널</p>
                  <p className="text-sm font-bold">{orderHistory[0].product}</p>
                </div>
              </div>
              <Button className="bg-primary text-white rounded-full px-8">배송 상세조회</Button>
            </div>
          </div>

          {/* Order History */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">최근 주문 내역</h3>
              <Button variant="link" className="text-primary text-sm font-bold p-0">전체보기</Button>
            </div>
            <div className="space-y-4">
              {orderHistory.map((order) => (
                <div key={order.id} className="bg-white rounded-2xl p-6 border border-secondary/10 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-center gap-6">
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-secondary/5">
                    <img 
                      src={order.image} 
                      alt={order.product} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 space-y-1 text-center sm:text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                      <span className="text-xs text-foreground/40 font-medium">{order.date}</span>
                      <span className="hidden sm:inline text-foreground/20">|</span>
                      <span className="text-xs text-primary font-bold">{order.id}</span>
                    </div>
                    <h4 className="text-base font-bold">{order.product}</h4>
                    <p className="text-sm font-medium text-foreground/70">{order.price.toLocaleString()}원</p>
                  </div>
                  <div className="flex flex-col items-center sm:items-end gap-3">
                    <Badge className={order.status === '배송완료' ? 'bg-secondary/10 text-secondary border-none' : 'bg-primary/10 text-primary border-none'}>
                      {order.status}
                    </Badge>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="rounded-full text-xs border-secondary/20">리뷰작성</Button>
                      <Button variant="outline" size="sm" className="rounded-full text-xs border-secondary/20">재구매</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recently Viewed */}
          {recentlyViewed.length > 0 && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold">최근 본 상품</h3>
              <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
                {recentlyViewed.map((product) => (
                  <Link 
                    key={product.id} 
                    to={`/product/${product.id}`}
                    className="flex-shrink-0 w-40 space-y-3 group"
                  >
                    <div className="aspect-square rounded-2xl overflow-hidden bg-secondary/5">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-foreground/80 line-clamp-1 group-hover:text-primary transition-colors">
                        {product.name}
                      </p>
                      <p className="text-sm font-bold text-primary">
                        {product.price.toLocaleString()}원
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyPage;
