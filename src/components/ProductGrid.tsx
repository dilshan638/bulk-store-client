import ProductCard from './ProductCard';
import { generateProducts } from '../utils/productData';

interface ProductGridProps {
  category?: string;
  limit?: number;
}

const ProductGrid = ({ category, limit }: ProductGridProps) => {
  const products = generateProducts(category, limit);

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  );
};

export default ProductGrid;

