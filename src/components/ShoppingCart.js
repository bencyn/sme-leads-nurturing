import React from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const CartContainer = styled(motion.div)`
  background: white;
  border-radius: 16px;
  padding: 1rem;
  margin: 0.5rem 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
`;

const CartHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid #e5e7eb;
`;

const CartTitle = styled.h3`
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
  color: #111827;
`;

const ItemCount = styled.div`
  background: #25D366;
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
`;

const CartItems = styled.div`
  margin-bottom: 1rem;
`;

const CartItem = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid #f3f4f6;
  
  &:last-child {
    border-bottom: none;
  }
`;

const ItemImage = styled.div`
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #f8fafc, #e2e8f0);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  background-image: url(${props => props.imageUrl});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
`;

const ItemDetails = styled.div`
  flex: 1;
`;

const ItemName = styled.div`
  font-size: 0.875rem;
  font-weight: 600;
  color: #111827;
  margin-bottom: 0.25rem;
`;

const ItemSize = styled.div`
  font-size: 0.75rem;
  color: #6b7280;
  margin-bottom: 0.25rem;
`;

const ItemPrice = styled.div`
  font-size: 0.875rem;
  font-weight: 600;
  color: #25D366;
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const QuantityButton = styled.button`
  width: 24px;
  height: 24px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 0.75rem;
  
  &:hover {
    border-color: #25D366;
    background: rgba(37, 211, 102, 0.1);
  }
`;

const Quantity = styled.div`
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  min-width: 20px;
  text-align: center;
`;

const RemoveButton = styled.button`
  background: none;
  border: none;
  color: #ef4444;
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 4px;
  
  &:hover {
    background: rgba(239, 68, 68, 0.1);
  }
`;

const CartSummary = styled.div`
  background: #f9fafb;
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1rem;
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  
  &:last-child {
    margin-bottom: 0;
    font-weight: 700;
    font-size: 1.125rem;
    color: #111827;
    padding-top: 0.5rem;
    border-top: 1px solid #e5e7eb;
  }
`;

const SummaryLabel = styled.span`
  font-size: 0.875rem;
  color: #6b7280;
`;

const SummaryValue = styled.span`
  font-size: 0.875rem;
  font-weight: 600;
  color: #111827;
`;

const CartActions = styled.div`
  display: flex;
  gap: 0.75rem;
`;

const ActionButton = styled.button`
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
`;

const EmptyCart = styled.div`
  text-align: center;
  padding: 2rem 1rem;
  color: #6b7280;
`;

const EmptyCartIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const EmptyCartText = styled.div`
  font-size: 1rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
`;

const EmptyCartSubtext = styled.div`
  font-size: 0.875rem;
`;

function ShoppingCart({ 
  cart, 
  onUpdateQuantity, 
  onRemoveItem, 
  onProceedToCheckout, 
  onContinueShopping 
}) {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      onRemoveItem(itemId);
    } else {
      onUpdateQuantity(itemId, newQuantity);
    }
  };

  if (cart.length === 0) {
    return (
      <CartContainer
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <EmptyCart>
          <EmptyCartIcon>🛒</EmptyCartIcon>
          <EmptyCartText>Your cart is empty</EmptyCartText>
          <EmptyCartSubtext>Add some items to get started!</EmptyCartSubtext>
        </EmptyCart>
      </CartContainer>
    );
  }

  return (
    <CartContainer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <CartHeader>
        <CartTitle>Shopping Cart</CartTitle>
        <ItemCount>{cart.length} items</ItemCount>
      </CartHeader>

      <CartItems>
        <AnimatePresence>
          {cart.map((item) => (
            <CartItem
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <ItemImage imageUrl={item.product.image}></ItemImage>
              
              <ItemDetails>
                <ItemName>{item.product.name}</ItemName>
                <ItemSize>Size: {item.size}</ItemSize>
                <ItemPrice>${item.price}</ItemPrice>
              </ItemDetails>

              <QuantityControls>
                <QuantityButton 
                  onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                >
                  -
                </QuantityButton>
                <Quantity>{item.quantity}</Quantity>
                <QuantityButton 
                  onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                >
                  +
                </QuantityButton>
              </QuantityControls>

              <RemoveButton 
                onClick={() => onRemoveItem(item.id)}
                title="Remove item"
              >
                🗑️
              </RemoveButton>
            </CartItem>
          ))}
        </AnimatePresence>
      </CartItems>

      <CartSummary>
        <SummaryRow>
          <SummaryLabel>Subtotal</SummaryLabel>
          <SummaryValue>${subtotal.toFixed(2)}</SummaryValue>
        </SummaryRow>
        
        <SummaryRow>
          <SummaryLabel>Shipping</SummaryLabel>
          <SummaryValue>
            {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
          </SummaryValue>
        </SummaryRow>
        
        <SummaryRow>
          <SummaryLabel>Tax</SummaryLabel>
          <SummaryValue>${tax.toFixed(2)}</SummaryValue>
        </SummaryRow>
        
        <SummaryRow>
          <SummaryLabel>Total</SummaryLabel>
          <SummaryValue>${total.toFixed(2)}</SummaryValue>
        </SummaryRow>
      </CartSummary>

      <CartActions>
        <ActionButton 
          className="secondary"
          onClick={onContinueShopping}
        >
          Continue Shopping
        </ActionButton>
        <ActionButton 
          className="primary"
          onClick={onProceedToCheckout}
        >
          Checkout
        </ActionButton>
      </CartActions>
    </CartContainer>
  );
}

export default ShoppingCart;
