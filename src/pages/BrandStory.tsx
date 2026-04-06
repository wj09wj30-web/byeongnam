import React from 'react';
import { motion } from 'motion/react';
import { Quote, Heart, Leaf, ShieldCheck, Star } from 'lucide-react';

const BrandStory: React.FC = () => {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=1920" 
            alt="Brand Story Hero" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="container relative text-center text-white space-y-6 px-4">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary-foreground/80 font-medium tracking-widest uppercase text-sm"
          >
            Our Story
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-heading font-bold"
          >
            공간에 온기를 채우다
          </motion.h1>
        </div>
      </section>

      {/* Philosophy */}
      <section className="container px-4">
        <div className="max-w-3xl mx-auto text-center space-y-12">
          <Quote className="w-12 h-12 text-primary/20 mx-auto" />
          <h2 className="text-3xl md:text-4xl font-heading font-bold leading-tight">
            "우리는 단순히 제품을 만드는 것이 아니라,<br />
            당신의 일상이 머무는 시간을 디자인합니다."
          </h2>
          <p className="text-lg text-foreground/70 leading-relaxed font-light">
            병남 홈패션은 2010년, 작은 공방에서 시작되었습니다. 
            좋은 소재가 주는 편안함과 정직한 공정이 만드는 아름다움을 믿으며, 
            지난 15년간 수많은 고객님들의 공간에 따뜻한 온기를 전해왔습니다.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-secondary/5 py-24">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: 'Natural Material',
                desc: '자연에서 온 소재를 엄선하여 피부에 닿는 모든 순간이 쾌적하도록 만듭니다.',
                icon: Leaf,
              },
              {
                title: 'Craftsmanship',
                desc: '숙련된 장인들의 세심한 손길로 보이지 않는 곳까지 완벽하게 마감합니다.',
                icon: ShieldCheck,
              },
              {
                title: 'Timeless Design',
                desc: '유행을 타지 않는 절제된 디자인으로 시간이 흐를수록 가치를 더합니다.',
                icon: Heart,
              },
            ].map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center space-y-6 p-8 bg-white rounded-3xl shadow-sm"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto text-primary">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">{value.title}</h3>
                <p className="text-sm text-foreground/60 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="container px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-heading font-bold">정직한 공정, 정성스러운 마감</h2>
            <div className="space-y-8">
              {[
                { step: '01', title: '소재 선별', desc: '최상급 원단만을 직접 보고 만지며 선별합니다.' },
                { step: '02', title: '맞춤 재단', desc: '고객님의 공간에 딱 맞는 사이즈로 정밀하게 재단합니다.' },
                { step: '03', title: '장인 봉제', desc: '15년 이상의 경력을 가진 장인들이 한 땀 한 땀 정성을 다합니다.' },
                { step: '04', title: '검수 및 포장', desc: '엄격한 품질 검사를 거쳐 안전하게 배송해 드립니다.' },
              ].map((item) => (
                <div key={item.step} className="flex gap-6">
                  <span className="text-2xl font-heading font-bold text-primary/30">{item.step}</span>
                  <div className="space-y-1">
                    <h4 className="text-lg font-bold">{item.title}</h4>
                    <p className="text-sm text-foreground/60">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1528255671579-01b9e182ed1d?auto=format&fit=crop&q=80&w=800" 
              alt="Process" 
              className="rounded-3xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -left-10 bg-primary p-8 rounded-3xl text-white shadow-xl hidden md:block">
              <p className="text-3xl font-bold">15+</p>
              <p className="text-xs opacity-80">Years of Excellence</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BrandStory;
