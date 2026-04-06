import React from 'react';
import { motion } from 'motion/react';
import { Ruler, CheckCircle2, ChevronRight, Info, AlertCircle, HelpCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Link } from 'react-router-dom';

const CustomGuide: React.FC = () => {
  return (
    <div className="container px-4 py-24 space-y-24">
      {/* Header */}
      <div className="text-center space-y-6 max-w-3xl mx-auto">
        <span className="text-primary font-medium tracking-widest uppercase text-sm">Measurement Guide</span>
        <h1 className="text-5xl font-heading font-bold text-foreground">맞춤 제작 가이드</h1>
        <p className="text-lg text-foreground/60 leading-relaxed font-light">
          정확한 사이즈 측정은 완벽한 공간 연출의 시작입니다. 
          병남 홈패션의 가이드를 따라 쉽고 정확하게 측정해보세요.
        </p>
      </div>

      {/* Curtain Guide */}
      <section className="space-y-12">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <Ruler className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-heading font-bold">커튼 사이즈 측정법</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/3] bg-secondary/5 rounded-3xl overflow-hidden border border-secondary/10 p-8 flex items-center justify-center">
            {/* Line Drawing Mockup */}
            <div className="relative w-full h-full border-4 border-foreground/10 rounded-lg flex flex-col items-center justify-center">
              <div className="absolute top-0 left-0 right-0 h-8 bg-foreground/5 border-b-2 border-foreground/10" />
              <div className="w-3/4 h-2/3 border-2 border-dashed border-primary/40 rounded flex items-center justify-center relative">
                <div className="absolute -top-6 left-0 right-0 flex justify-between items-center px-2">
                  <div className="h-px bg-primary flex-1 mx-2" />
                  <span className="text-xs font-bold text-primary">가로 (W)</span>
                  <div className="h-px bg-primary flex-1 mx-2" />
                </div>
                <div className="absolute top-0 bottom-0 -right-6 flex flex-col justify-between items-center py-2">
                  <div className="w-px bg-primary flex-1 my-2" />
                  <span className="text-xs font-bold text-primary [writing-mode:vertical-rl]">세로 (H)</span>
                  <div className="w-px bg-primary flex-1 my-2" />
                </div>
                <div className="w-1/2 h-1/2 bg-primary/5 rounded border border-primary/20" />
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                가로(W) 측정하기
              </h3>
              <p className="text-sm text-foreground/70 leading-relaxed">
                창문 틀의 끝에서 끝까지의 길이를 측정합니다. <br />
                풍성한 주름 연출을 위해 측정된 가로 길이의 <span className="text-primary font-bold">1.5~2배</span>를 주문하시는 것이 좋습니다.
              </p>
            </div>
            <div className="space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                세로(H) 측정하기
              </h3>
              <p className="text-sm text-foreground/70 leading-relaxed">
                커튼 레일이나 봉이 설치될 위치부터 바닥까지의 길이를 측정합니다. <br />
                바닥에서 <span className="text-primary font-bold">1~2cm</span> 정도 띄우고 싶으시다면 해당 길이를 뺀 값을 입력해주세요.
              </p>
            </div>
            <div className="bg-secondary/5 p-6 rounded-2xl flex gap-4 items-start">
              <Info className="w-5 h-5 text-primary mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-bold">전문가 팁</p>
                <p className="text-xs text-foreground/60 leading-relaxed">
                  레일 설치 시에는 측정값 그대로, 봉 설치 시에는 링의 높이(약 3-5cm)를 고려하여 주문해주세요.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bedding Guide */}
      <section className="space-y-12">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-heading font-bold">침구 사이즈 가이드</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { size: 'Single (S)', dim: '160 x 210 cm', desc: '1인용 침대에 적합한 표준 사이즈입니다.' },
            { size: 'Queen (Q)', dim: '200 x 230 cm', desc: '2인용 침대에 가장 많이 사용되는 사이즈입니다.' },
            { size: 'King (K)', dim: '220 x 240 cm', desc: '넉넉한 공간을 선호하시는 분들께 추천합니다.' },
          ].map((item) => (
            <div key={item.size} className="bg-white p-8 rounded-3xl border border-secondary/10 shadow-sm hover:shadow-md transition-all space-y-4">
              <Badge className="bg-primary/10 text-primary border-none px-3 py-1 text-xs font-bold">{item.size}</Badge>
              <h4 className="text-xl font-bold">{item.dim}</h4>
              <p className="text-sm text-foreground/60 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ / CTA */}
      <section className="bg-primary rounded-3xl p-12 md:p-20 text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">측정이 여전히 어려우신가요?</h2>
          <p className="text-lg text-white/80 font-light">
            병남 홈패션의 전문 상담원이 1:1로 정확한 사이즈 측정을 도와드립니다.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <Button size="lg" className="bg-white text-primary hover:bg-white/90 px-10 py-6 text-lg rounded-full">
            1:1 실시간 상담
          </Button>
          <Link to="/category/all">
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 px-10 py-6 text-lg rounded-full">
              제품 보러가기
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default CustomGuide;
