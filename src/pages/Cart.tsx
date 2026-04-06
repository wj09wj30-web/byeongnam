import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ChevronLeft, CreditCard, Truck, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();
  const navigate = useNavigate();

  const shippingFee = totalPrice >= 50000 ? 0 : 3000;
  const finalPrice = totalPrice + shippingFee;

  if (cart.length === 0) {
    return (
      <div className="container px-4 py-32 text-center flex flex-col items-center gap-8">
        <div className="w-24 h-24 rounded-full bg-secondary/5 flex items-center justify-center text-secondary/30">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-heading font-bold">장바구니가 비어있습니다.</h2>
          <p className="text-foreground/60">병남 홈패션의 감성적인 제품들로 공간을 채워보세요.</p>
        </div>
        <Link to="/">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-12 py-6">
            쇼핑하러 가기
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container px-4 py-12">
      <div className="flex items-center gap-4 mb-12">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="rounded-full">
          <ChevronLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-4xl font-heading font-bold">장바구니</h1>
        <Badge className="bg-primary/10 text-primary border-none px-3 py-1 text-sm font-bold">
          {cart.length}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-8">
          <AnimatePresence mode="popLayout">
            {cart.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group relative bg-white rounded-2xl p-6 border border-secondary/10 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row gap-6"
              >
                <Link to={`/product/${item.productId}`} className="w-full sm:w-32 aspect-square rounded-xl overflow-hidden bg-secondary/5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </Link>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <Link to={`/product/${item.productId}`}>
                        <h3 className="text-lg font-bold hover:text-primary transition-colors">{item.name}</h3>
                      </Link>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => removeFromCart(item.id)}
                        className="text-foreground/30 hover:text-destructive transition-colors rounded-full"
                      >
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    </div>
                    {item.options && (
                      <div className="flex flex-wrap gap-2">
                        {item.options.color && (
                          <Badge variant="secondary" className="bg-secondary/5 text-foreground/60 border-none font-normal">
                            컬러: {item.options.color}
                          </Badge>
                        )}
                        {item.options.width && item.options.height && (
                          <Badge variant="secondary" className="bg-secondary/5 text-foreground/60 border-none font-normal">
                            사이즈: {item.options.width}cm x {item.options.height}cm
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-6">
                    <div className="flex items-center border border-secondary/20 rounded-full p-1 bg-secondary/5">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 rounded-full"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="w-10 text-center text-sm font-bold">{item.quantity}</span>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 rounded-full"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                    <p className="text-xl font-bold text-primary">
                      {(item.price * item.quantity).toLocaleString()}원
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Recently Viewed (Optional) */}
          <div className="pt-12">
            <h4 className="text-lg font-bold mb-6">함께 보면 좋은 제품</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {/* Mock recommendations */}
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="space-y-3 group cursor-pointer">
                  <div className="aspect-square rounded-xl overflow-hidden bg-secondary/5">
                    <img 
                      src={`https://images.unsplash.com/photo-${1500000000000 + i}?auto=format&fit=crop&q=80&w=200`} 
                      alt="Recommended" 
                      className="h-full w-full object-cover transition-transform group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <p className="text-xs font-medium line-clamp-1">내추럴 소품 시리즈 {i}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:sticky lg:top-32 space-y-8">
          <div className="bg-white rounded-3xl p-8 border border-secondary/10 shadow-xl space-y-8">
            <h3 className="text-xl font-bold">결제 예정 금액</h3>
            <div className="space-y-4">
              <div className="flex justify-between text-foreground/60">
                <span>총 상품 금액</span>
                <span className="font-medium">{totalPrice.toLocaleString()}원</span>
              </div>
              <div className="flex justify-between text-foreground/60">
                <span>배송비</span>
                <span className="font-medium">
                  {shippingFee === 0 ? '무료' : `+ ${shippingFee.toLocaleString()}원`}
                </span>
              </div>
              {shippingFee > 0 && (
                <p className="text-[10px] text-primary bg-primary/5 p-2 rounded-md text-center">
                  50,000원 이상 구매 시 배송비 무료! ({(50000 - totalPrice).toLocaleString()}원 추가 시)
                </p>
              )}
              <Separator className="my-2 opacity-50" />
              <div className="flex justify-between items-end">
                <span className="text-lg font-bold">최종 결제 금액</span>
                <span className="text-3xl font-bold text-primary">{finalPrice.toLocaleString()}원</span>
              </div>
            </div>
            <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-8 text-lg font-bold shadow-lg shadow-primary/20 group">
              주문하기 <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
            
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3 text-xs text-foreground/50">
                <ShieldCheck className="w-4 h-4 text-secondary" />
                <span>안전한 보안 결제 시스템 적용</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-foreground/50">
                <Truck className="w-4 h-4 text-secondary" />
                <span>평균 2-3일 내 빠른 배송 (맞춤 제작 제외)</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-foreground/50">
                <CreditCard className="w-4 h-4 text-secondary" />
                <span>무이자 할부 최대 6개월 혜택</span>
              </div>
            </div>
          </div>

          <div className="bg-secondary/5 rounded-2xl p-6 border border-secondary/10">
            <h4 className="text-sm font-bold mb-4">도움이 필요하신가요?</h4>
            <div className="space-y-3">
              <p className="text-xs text-foreground/60 leading-relaxed">
                맞춤 제작 사이즈 측정이 어려우신가요? <br />
                전문가와 상담을 통해 정확한 사이즈를 확인하세요.
              </p>
              <Button variant="link" className="p-0 h-auto text-primary text-xs font-bold">
                1:1 실시간 상담하기
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
