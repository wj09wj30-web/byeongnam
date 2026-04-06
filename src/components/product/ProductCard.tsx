import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Product } from '../../data/products';
import { ShoppingBag, Eye } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { useCart } from '../../context/CartContext';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: `${product.id}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
    });
    toast.success(`${product.name}이 장바구니에 담겼습니다.`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative flex flex-col gap-4"
    >
      <Link to={`/product/${product.id}`} className="relative aspect-[4/5] overflow-hidden rounded-xl bg-secondary/5">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {product.isBest && (
          <Badge className="absolute top-4 left-4 bg-primary/90 text-white border-none px-3 py-1 text-xs font-medium">
            BEST
          </Badge>
        )}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <Button variant="secondary" size="icon" className="rounded-full bg-white text-foreground hover:bg-primary hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300">
            <Eye className="w-5 h-5" />
          </Button>
          <Button 
            variant="secondary" 
            size="icon" 
            className="rounded-full bg-white text-foreground hover:bg-primary hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75"
            onClick={handleAddToCart}
          >
            <ShoppingBag className="w-5 h-5" />
          </Button>
        </div>
      </Link>
      <div className="flex flex-col gap-1 px-1">
        <p className="text-xs text-foreground/50 uppercase tracking-widest">{product.category}</p>
        <h3 className="text-lg font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">
          {product.name}
        </h3>
        <p className="text-base font-semibold text-primary">
          {product.price.toLocaleString()}원
        </p>
      </div>
    </motion.div>
  );
};

export default ProductCard;
