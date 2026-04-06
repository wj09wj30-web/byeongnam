import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products, Product } from '../data/products';
import ProductCard from '../components/product/ProductCard';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Slider } from '../components/ui/slider';
import { Checkbox } from '../components/ui/checkbox';
import { Label } from '../components/ui/label';
import { Filter, SlidersHorizontal, ChevronDown, LayoutGrid, List, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Category: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 200000]);
  const [sortBy, setSortBy] = useState('newest');

  const categoryName = useMemo(() => {
    switch (type) {
      case 'curtain': return '커튼';
      case 'bedding': return '침구';
      case 'deco': return '데코';
      default: return '전체 상품';
    }
  }, [type]);

  const filteredProducts = useMemo(() => {
    let result = products;
    if (type && type !== 'all') {
      result = result.filter((p) => p.category === type);
    }
    
    if (selectedMaterials.length > 0) {
      result = result.filter((p) => selectedMaterials.some(m => p.material.includes(m)));
    }
    
    if (selectedFeatures.length > 0) {
      result = result.filter((p) => selectedFeatures.some(f => p.features.includes(f)));
    }
    
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    
    switch (sortBy) {
      case 'price-low': return [...result].sort((a, b) => a.price - b.price);
      case 'price-high': return [...result].sort((a, b) => b.price - a.price);
      case 'best': return [...result].sort((a, b) => (b.isBest ? 1 : 0) - (a.isBest ? 1 : 0));
      default: return result;
    }
  }, [type, selectedMaterials, selectedFeatures, priceRange, sortBy]);

  const materials = ['린넨', '면', '쉬폰', '모달'];
  const features = ['암막', '항균', '방한', '세탁 가능'];

  const toggleMaterial = (material: string) => {
    setSelectedMaterials(prev => 
      prev.includes(material) ? prev.filter(m => m !== material) : [...prev, material]
    );
  };

  const toggleFeature = (feature: string) => {
    setSelectedFeatures(prev => 
      prev.includes(feature) ? prev.filter(f => f !== feature) : [...prev, feature]
    );
  };

  return (
    <div className="container px-4 py-12">
      <div className="flex flex-col gap-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-heading font-bold text-foreground">{categoryName}</h1>
          <p className="text-foreground/50 max-w-xl mx-auto">
            병남 홈패션이 제안하는 감성적인 {categoryName} 컬렉션입니다. 
            자연스러운 소재와 세련된 디자인으로 당신의 공간을 완성하세요.
          </p>
        </div>

        {/* Filters & Sort */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 space-y-10 lg:sticky lg:top-32">
            <div className="space-y-6">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Filter className="w-4 h-4 text-primary" />
                상세 필터
              </h3>
              <Separator className="bg-secondary/10" />
              
              {/* Material Filter */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-foreground/80 uppercase tracking-widest">소재</h4>
                <div className="space-y-3">
                  {materials.map((material) => (
                    <div key={material} className="flex items-center space-x-3">
                      <Checkbox 
                        id={`material-${material}`} 
                        checked={selectedMaterials.includes(material)}
                        onCheckedChange={() => toggleMaterial(material)}
                        className="border-secondary/30 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                      />
                      <Label htmlFor={`material-${material}`} className="text-sm font-medium text-foreground/70 cursor-pointer">
                        {material}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Feature Filter */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-foreground/80 uppercase tracking-widest">기능</h4>
                <div className="space-y-3">
                  {features.map((feature) => (
                    <div key={feature} className="flex items-center space-x-3">
                      <Checkbox 
                        id={`feature-${feature}`} 
                        checked={selectedFeatures.includes(feature)}
                        onCheckedChange={() => toggleFeature(feature)}
                        className="border-secondary/30 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                      />
                      <Label htmlFor={`feature-${feature}`} className="text-sm font-medium text-foreground/70 cursor-pointer">
                        {feature}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="space-y-6">
                <h4 className="text-sm font-bold text-foreground/80 uppercase tracking-widest">가격대</h4>
                <div className="px-2">
                  <Slider 
                    defaultValue={[0, 200000]} 
                    max={200000} 
                    step={10000} 
                    value={priceRange}
                    onValueChange={setPriceRange}
                    className="text-primary"
                  />
                </div>
                <div className="flex justify-between text-xs font-bold text-primary">
                  <span>{priceRange[0].toLocaleString()}원</span>
                  <span>{priceRange[1].toLocaleString()}원</span>
                </div>
              </div>

              <Button 
                variant="outline" 
                className="w-full rounded-full border-secondary/20 text-xs font-bold py-6"
                onClick={() => {
                  setSelectedMaterials([]);
                  setSelectedFeatures([]);
                  setPriceRange([0, 200000]);
                }}
              >
                필터 초기화
              </Button>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1 space-y-8">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-2xl border border-secondary/10 shadow-sm">
              <p className="text-sm text-foreground/50">
                총 <span className="font-bold text-primary">{filteredProducts.length}</span>개의 상품이 있습니다.
              </p>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 border-r border-secondary/10 pr-6">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className={`rounded-lg ${viewMode === 'grid' ? 'bg-primary/10 text-primary' : 'text-foreground/30'}`}
                    onClick={() => setViewMode('grid')}
                  >
                    <LayoutGrid className="w-5 h-5" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className={`rounded-lg ${viewMode === 'list' ? 'bg-primary/10 text-primary' : 'text-foreground/30'}`}
                    onClick={() => setViewMode('list')}
                  >
                    <List className="w-5 h-5" />
                  </Button>
                </div>
                <div className="relative">
                  <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-transparent text-sm font-bold pr-8 focus:outline-none cursor-pointer"
                  >
                    <option value="newest">신상품순</option>
                    <option value="best">인기상품순</option>
                    <option value="price-low">낮은가격순</option>
                    <option value="price-high">높은가격순</option>
                  </select>
                  <ChevronDown className="w-4 h-4 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none opacity-30" />
                </div>
              </div>
            </div>

            {/* Grid */}
            <AnimatePresence mode="wait">
              {filteredProducts.length > 0 ? (
                <motion.div 
                  key={`${type}-${sortBy}-${selectedMaterials}-${selectedFeatures}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={`grid gap-10 ${
                    viewMode === 'grid' 
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                      : 'grid-cols-1'
                  }`}
                >
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-32 text-center space-y-4"
                >
                  <div className="w-20 h-20 rounded-full bg-secondary/5 flex items-center justify-center mx-auto text-secondary/30">
                    <Search className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold">검색 결과가 없습니다.</h3>
                  <p className="text-foreground/50">필터를 조정하여 다른 상품을 찾아보세요.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
