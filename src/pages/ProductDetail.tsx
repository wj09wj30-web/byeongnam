import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { products, Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Separator } from '../components/ui/separator';
import { ShoppingBag, Heart, Share2, Ruler, CheckCircle2, ChevronRight, ChevronLeft, Star, Info } from 'lucide-react';
import { toast } from 'sonner';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addProduct } = useRecentlyViewed();
  
  const product = products.find((p) => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [step, setStep] = useState(1);
  
  // Custom order state
  const [width, setWidth] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);
  const [totalPrice, setTotalPrice] = useState(product?.price || 0);

  useEffect(() => {
    if (product) {
      addProduct(product);
      setTotalPrice(product.price);
    }
  }, [product, addProduct]);

  useEffect(() => {
    if (product && product.category === 'curtain' && width > 0 && height > 0) {
      // Simple price calculation logic: base price + (area in sqm * multiplier)
      const area = (width / 100) * (height / 100);
      const calculatedPrice = product.price + Math.round(area * 5000);
      setTotalPrice(calculatedPrice);
    }
  }, [width, height, product]);

  if (!product) {
    return (
      <div className="container px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">상품을 찾을 수 없습니다.</h2>
        <Button onClick={() => navigate('/')} className="mt-4">홈으로 돌아가기</Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      id: `${product.id}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      price: totalPrice,
      quantity,
      image: product.image,
      options: {
        width: width > 0 ? width : undefined,
        height: height > 0 ? height : undefined,
        color: selectedColor,
      },
    });
    toast.success(`${product.name}이 장바구니에 담겼습니다.`, {
      action: {
        label: '장바구니 보기',
        onClick: () => navigate('/cart'),
      },
    });
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 3));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  return (
    <div className="container px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Product Images */}
        <div className="space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-[4/5] rounded-2xl overflow-hidden bg-secondary/5"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square rounded-lg overflow-hidden bg-secondary/5 cursor-pointer hover:ring-2 ring-primary transition-all">
                <img
                  src={product.image}
                  alt={`${product.name} thumbnail ${i}`}
                  className="h-full w-full object-cover opacity-60 hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info & Custom Order */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Badge variant="outline" className="text-primary border-primary">{product.category.toUpperCase()}</Badge>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="rounded-full"><Heart className="w-5 h-5" /></Button>
                <Button variant="ghost" size="icon" className="rounded-full"><Share2 className="w-5 h-5" /></Button>
              </div>
            </div>
            <h1 className="text-4xl font-heading font-bold text-foreground">{product.name}</h1>
            <div className="flex items-center gap-4">
              <p className="text-3xl font-bold text-primary">{totalPrice.toLocaleString()}원</p>
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm font-medium text-foreground/70">4.9 (128 reviews)</span>
              </div>
            </div>
            <p className="text-foreground/70 leading-relaxed font-light">
              {product.description}
            </p>
          </div>

          <Separator className="bg-secondary/10" />

          {/* Custom Order Stepper */}
          <div className="bg-secondary/5 rounded-2xl p-8 space-y-6">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Ruler className="w-5 h-5 text-primary" />
                맞춤 제작 옵션
              </h3>
              <div className="flex items-center gap-2">
                {[1, 2, 3].map((s) => (
                  <div 
                    key={s} 
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      step === s ? 'bg-primary w-6' : 'bg-secondary/30'
                    }`} 
                  />
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="space-y-4">
                    <Label className="text-sm font-semibold">컬러 선택</Label>
                    <RadioGroup value={selectedColor} onValueChange={setSelectedColor} className="flex flex-wrap gap-3">
                      {product.colors.map((color) => (
                        <div key={color} className="flex items-center space-x-2">
                          <RadioGroupItem value={color} id={color} className="sr-only" />
                          <Label
                            htmlFor={color}
                            className={`px-4 py-2 rounded-full border cursor-pointer transition-all ${
                              selectedColor === color 
                                ? 'bg-primary text-white border-primary shadow-md' 
                                : 'bg-white text-foreground/60 border-secondary/20 hover:border-primary/50'
                            }`}
                          >
                            {color}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                  <Button onClick={nextStep} className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-6">
                    다음 단계로 <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="width" className="text-sm font-semibold">가로 길이 (cm)</Label>
                      <Input 
                        id="width" 
                        type="number" 
                        placeholder="0" 
                        value={width || ''} 
                        onChange={(e) => setWidth(Number(e.target.value))}
                        className="bg-white border-secondary/20 focus:ring-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="height" className="text-sm font-semibold">세로 길이 (cm)</Label>
                      <Input 
                        id="height" 
                        type="number" 
                        placeholder="0" 
                        value={height || ''} 
                        onChange={(e) => setHeight(Number(e.target.value))}
                        className="bg-white border-secondary/20 focus:ring-primary"
                      />
                    </div>
                  </div>
                  <div className="bg-white/50 p-4 rounded-lg flex items-start gap-3">
                    <Info className="w-4 h-4 text-primary mt-0.5" />
                    <p className="text-xs text-foreground/60 leading-relaxed">
                      가로 길이는 설치할 공간의 1.5~2배 정도로 넉넉하게 입력하시면 더욱 풍성한 주름을 연출할 수 있습니다.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" onClick={prevStep} className="flex-1 rounded-full py-6 border-secondary/20">
                      이전
                    </Button>
                    <Button onClick={nextStep} className="flex-[2] bg-primary hover:bg-primary/90 text-white rounded-full py-6">
                      최종 확인 <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="bg-white p-6 rounded-xl border border-secondary/10 space-y-4">
                    <h4 className="font-bold text-sm text-primary uppercase tracking-widest">주문 요약</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-foreground/50">선택 컬러</span>
                        <span className="font-medium">{selectedColor}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-foreground/50">사이즈</span>
                        <span className="font-medium">{width}cm x {height}cm</span>
                      </div>
                      <Separator className="my-2 opacity-50" />
                      <div className="flex justify-between text-base font-bold">
                        <span>예상 가격</span>
                        <span className="text-primary">{totalPrice.toLocaleString()}원</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" onClick={prevStep} className="flex-1 rounded-full py-6 border-secondary/20">
                      수정하기
                    </Button>
                    <Button onClick={handleAddToCart} className="flex-[2] bg-primary hover:bg-primary/90 text-white rounded-full py-6">
                      장바구니 담기 <ShoppingBag className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-3 gap-4">
            {product.features.map((feature, i) => (
              <div key={i} className="flex flex-col items-center gap-2 text-center p-4 rounded-xl bg-secondary/5">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span className="text-xs font-medium text-foreground/70">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="mt-24">
        <Tabs defaultValue="details" className="w-full">
          <TabsList className="w-full justify-start border-b rounded-none bg-transparent h-auto p-0 gap-8">
            <TabsTrigger 
              value="details" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-4 text-base font-medium"
            >
              상세정보
            </TabsTrigger>
            <TabsTrigger 
              value="reviews" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-4 text-base font-medium"
            >
              리뷰 (128)
            </TabsTrigger>
            <TabsTrigger 
              value="qna" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-4 text-base font-medium"
            >
              Q&A
            </TabsTrigger>
            <TabsTrigger 
              value="delivery" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-0 py-4 text-base font-medium"
            >
              배송/교환/반품
            </TabsTrigger>
          </TabsList>
          <TabsContent value="details" className="py-12">
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="space-y-6">
                <h3 className="text-2xl font-heading font-bold">Natural Minimal Lifestyle</h3>
                <p className="text-lg text-foreground/70 leading-relaxed font-light">
                  병남 홈패션의 {product.name}은 자연스러운 소재의 질감을 최대한 살려 
                  어떤 공간에도 조화롭게 어우러지도록 디자인되었습니다. 
                  고급스러운 {product.material} 소재를 사용하여 내구성이 뛰어나며, 
                  오랜 시간 사용해도 변함없는 가치를 선사합니다.
                </p>
              </div>
              <img 
                src={product.image} 
                alt="Product Detail 1" 
                className="w-full rounded-2xl shadow-lg"
                referrerPolicy="no-referrer"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <h4 className="text-xl font-bold">세심한 디테일</h4>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                      <span className="text-foreground/70">숙련된 장인의 정교한 바느질 마감</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                      <span className="text-foreground/70">친환경 인증을 받은 안전한 소재 사용</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                      <span className="text-foreground/70">사용자의 편의를 고려한 이지-케어 가공</span>
                    </li>
                  </ul>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=600" 
                  alt="Product Detail 2" 
                  className="w-full rounded-2xl shadow-md"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </TabsContent>
          <TabsContent value="reviews" className="py-12">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="flex items-center justify-between bg-secondary/5 p-8 rounded-2xl">
                <div className="text-center space-y-2">
                  <p className="text-sm text-foreground/50">사용자 총점</p>
                  <p className="text-5xl font-bold text-primary">4.9</p>
                  <div className="flex justify-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
                <div className="flex-1 max-w-xs space-y-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <div key={rating} className="flex items-center gap-3">
                      <span className="text-xs text-foreground/50 w-4">{rating}</span>
                      <div className="flex-1 h-1.5 bg-secondary/20 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary" 
                          style={{ width: rating === 5 ? '85%' : rating === 4 ? '12%' : '1%' }} 
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <Button className="bg-primary text-white rounded-full">리뷰 작성하기</Button>
              </div>
              {/* Mock Reviews */}
              <div className="space-y-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="border-b border-secondary/10 pb-8 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-secondary/20" />
                        <div>
                          <p className="text-sm font-bold">김*희</p>
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, j) => (
                              <Star key={j} className="w-3 h-3 fill-primary text-primary" />
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs text-foreground/40">2026.03.24</span>
                    </div>
                    <p className="text-sm text-foreground/70 leading-relaxed">
                      커튼 소재가 너무 고급스러워요. 암막 기능도 확실하고 설치하고 나니 방 분위기가 확 달라졌습니다. 
                      맞춤 제작이라 걱정했는데 사이즈도 딱 맞게 잘 왔네요. 감사합니다!
                    </p>
                    <div className="flex gap-2">
                      <img 
                        src={product.image} 
                        alt="Review Image" 
                        className="w-20 h-20 rounded-lg object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ProductDetail;
