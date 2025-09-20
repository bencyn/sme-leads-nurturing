import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const ProductCard = styled(motion.div)`
  background: white;
  border-radius: 16px;
  padding: 1rem;
  margin: 0.5rem 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  }
`;

const ProductImage = styled.div`
  width: 100%;
  height: 140px;
  background: linear-gradient(135deg, #f8fafc, #e2e8f0);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  margin-bottom: 1rem;
  position: relative;
  overflow: hidden;
  background-image: url(${props => props.imageUrl});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
`;

const SaleBadge = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
  background: linear-gradient(135deg, #ef4444, #dc2626);
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
`;

const StockBadge = styled.div`
  position: absolute;
  bottom: 8px;
  left: 8px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 6px;
  font-size: 0.75rem;
`;

const ProductInfo = styled.div`
  margin-bottom: 1rem;
`;

const ProductName = styled.h4`
  margin: 0 0 0.5rem 0;
  font-size: 1rem;
  font-weight: 600;
  color: #111827;
  line-height: 1.3;
`;

const PriceContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
`;

const CurrentPrice = styled.div`
  font-size: 1.125rem;
  font-weight: 700;
  color: #25D366;
`;

const OriginalPrice = styled.div`
  font-size: 0.875rem;
  color: #9ca3af;
  text-decoration: line-through;
`;

const ProductDescription = styled.p`
  margin: 0 0 0.75rem 0;
  font-size: 0.875rem;
  color: #6b7280;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const ProductMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  font-size: 0.75rem;
  color: #6b7280;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const Stars = styled.span`
  color: #fbbf24;
`;

const Reviews = styled.span`
  color: #6b7280;
`;

const SizeInfo = styled.div`
  font-size: 0.75rem;
  color: #6b7280;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const Button = styled.button`
  flex: 1;
  padding: 0.75rem;
  border: none;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &.primary {
    background: linear-gradient(135deg, #25D366, #128C7E);
    color: white;
    
    &:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3);
    }
  }
  
  &.secondary {
    background: #f3f4f6;
    color: #374151;
    border: 1px solid #d1d5db;
    
    &:hover {
      background: #e5e7eb;
    }
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const SizeSelector = styled.div`
  margin-bottom: 1rem;
`;

const SizeLabel = styled.div`
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
  margin-bottom: 0.5rem;
`;

const SizeOptions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const SizeButton = styled.button`
  padding: 0.5rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: white;
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    border-color: #25D366;
    background: rgba(37, 211, 102, 0.1);
  }
  
  &.selected {
    border-color: #25D366;
    background: rgba(37, 211, 102, 0.1);
    color: #25D366;
  }
`;

function FashionProductCard({ 
  product, 
  onAddToCart, 
  onViewDetails, 
  showSizeSelector = false,
  selectedSize = null,
  onSizeSelect = null 
}) {
  const isOnSale = product.originalPrice > product.price;
  const discountPercentage = isOnSale 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    if (showSizeSelector && !selectedSize) {
      return; // Don't add to cart without size selection
    }
    onAddToCart(product, selectedSize);
  };

  return (
    <ProductCard
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <ProductImage imageUrl={product.image}>
        {isOnSale && (
          <SaleBadge>
            -{discountPercentage}%
          </SaleBadge>
        )}
        <StockBadge>
          {product.stockCount} left
        </StockBadge>
      </ProductImage>

      <ProductInfo>
        <ProductName>{product.name}</ProductName>
        
        <PriceContainer>
          <CurrentPrice>${product.price}</CurrentPrice>
          {isOnSale && (
            <OriginalPrice>${product.originalPrice}</OriginalPrice>
          )}
        </PriceContainer>

        <ProductDescription>{product.description}</ProductDescription>

        <ProductMeta>
          <Rating>
            <Stars>{'★'.repeat(Math.floor(product.rating))}</Stars>
            <span>{product.rating}</span>
            <Reviews>({product.reviews} reviews)</Reviews>
          </Rating>
          <SizeInfo>
            Available in {product.sizes.length} sizes
          </SizeInfo>
        </ProductMeta>
      </ProductInfo>

      {showSizeSelector && (
        <SizeSelector>
          <SizeLabel>Select Size:</SizeLabel>
          <SizeOptions>
            {product.sizes.map(size => (
              <SizeButton
                key={size}
                className={selectedSize === size ? 'selected' : ''}
                onClick={() => onSizeSelect && onSizeSelect(size)}
              >
                {size}
              </SizeButton>
            ))}
          </SizeOptions>
        </SizeSelector>
      )}

      <ActionButtons>
        <Button 
          className="primary"
          onClick={handleAddToCart}
          disabled={showSizeSelector && !selectedSize}
        >
          Add to Cart
        </Button>
        <Button 
          className="secondary"
          onClick={() => onViewDetails && onViewDetails(product)}
        >
          View Details
        </Button>
      </ActionButtons>
    </ProductCard>
  );
}

export default FashionProductCard;
