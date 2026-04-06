import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary/10 pt-20 pb-10 border-t border-secondary/20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <h2 className="text-2xl font-heading font-bold text-primary">병남 홈패션</h2>
            <p className="text-foreground/70 text-sm leading-relaxed">
              자연의 따스함을 담은 내추럴 미니멀리즘 라이프스타일을 제안합니다. 
              당신의 소중한 공간에 감성과 편안함을 더해드리는 병남 홈패션입니다.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all shadow-sm">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all shadow-sm">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all shadow-sm">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">쇼핑 가이드</h3>
            <ul className="space-y-3">
              <li><Link to="/category/curtain" className="text-sm text-foreground/70 hover:text-primary transition-colors">커튼</Link></li>
              <li><Link to="/category/bedding" className="text-sm text-foreground/70 hover:text-primary transition-colors">침구</Link></li>
              <li><Link to="/category/deco" className="text-sm text-foreground/70 hover:text-primary transition-colors">데코</Link></li>
              <li><Link to="/guide" className="text-sm text-foreground/70 hover:text-primary transition-colors">맞춤 제작 가이드</Link></li>
              <li><Link to="/story" className="text-sm text-foreground/70 hover:text-primary transition-colors">브랜드 스토리</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">고객 센터</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-foreground/70">
                <Phone className="w-4 h-4 text-primary" />
                <span>1588-0000 (평일 10:00 - 18:00)</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-foreground/70">
                <Mail className="w-4 h-4 text-primary" />
                <span>help@byeongnam.com</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-foreground/70">
                <MapPin className="w-4 h-4 text-primary mt-1" />
                <span>서울특별시 강남구 테헤란로 123<br />병남빌딩 5층</span>
              </li>
            </ul>
          </div>

          {/* Membership */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">뉴스레터 구독</h3>
            <p className="text-sm text-foreground/70 leading-relaxed">
              신제품 소식과 멤버십 전용 혜택을 가장 먼저 받아보세요.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="이메일 주소" 
                className="flex-1 bg-background border border-secondary/20 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors">
                구독
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-secondary/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-foreground/50">
            © 2026 병남 홈패션. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/terms" className="text-xs text-foreground/50 hover:text-foreground transition-colors">이용약관</Link>
            <Link to="/privacy" className="text-xs text-foreground/50 hover:text-foreground transition-colors">개인정보처리방침</Link>
            <Link to="/business" className="text-xs text-foreground/50 hover:text-foreground transition-colors">사업자정보확인</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
