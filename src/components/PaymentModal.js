import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';

const Overlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
`;

const Modal = styled(motion.div)`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #6b7280;
  padding: 0.5rem;
  
  &:hover {
    color: #374151;
  }
`;

const ProductInfo = styled.div`
  background: #f9fafb;
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1.5rem;
`;

const ProductName = styled.h3`
  margin: 0 0 0.5rem 0;
  font-size: 1.125rem;
  font-weight: 600;
  color: #111827;
`;

const ProductPrice = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #25D366;
  margin-bottom: 0.5rem;
`;

const ProductDescription = styled.p`
  margin: 0;
  font-size: 0.875rem;
  color: #6b7280;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
`;

const Input = styled.input`
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 0.875rem;
  transition: border-color 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #25D366;
    box-shadow: 0 0 0 3px rgba(37, 211, 102, 0.1);
  }
  
  &.error {
    border-color: #ef4444;
  }
`;

const ErrorMessage = styled.span`
  font-size: 0.75rem;
  color: #ef4444;
`;

const PaymentMethods = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1rem;
`;

const PaymentMethod = styled.button`
  flex: 1;
  padding: 0.75rem;
  border: 2px solid ${props => props.selected ? '#25D366' : '#e5e7eb'};
  border-radius: 8px;
  background: ${props => props.selected ? 'rgba(37, 211, 102, 0.1)' : 'white'};
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  
  &:hover {
    border-color: #25D366;
  }
`;

const SubmitButton = styled.button`
  background: linear-gradient(135deg, #25D366, #128C7E);
  color: white;
  border: none;
  border-radius: 12px;
  padding: 1rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-top: 1rem;
  
  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const LoadingSpinner = styled.div`
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

function PaymentModal({ isOpen, onClose, product, onPaymentSuccess }) {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const onSubmit = async (data) => {
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      onPaymentSuccess({
        ...data,
        product,
        paymentMethod: selectedPaymentMethod,
        orderId: `LF-${Date.now()}`,
        timestamp: new Date()
      });
      reset();
      onClose();
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <Overlay
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <Modal
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          <Header>
            <Title>Complete Your Order</Title>
            <CloseButton onClick={onClose}>×</CloseButton>
          </Header>

          <ProductInfo>
            <ProductName>{product?.name}</ProductName>
            <ProductPrice>{product?.price}</ProductPrice>
            <ProductDescription>{product?.description}</ProductDescription>
          </ProductInfo>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <PaymentMethods>
              <PaymentMethod
                type="button"
                selected={selectedPaymentMethod === 'card'}
                onClick={() => setSelectedPaymentMethod('card')}
              >
                💳 Card
              </PaymentMethod>
              <PaymentMethod
                type="button"
                selected={selectedPaymentMethod === 'paypal'}
                onClick={() => setSelectedPaymentMethod('paypal')}
              >
                🅿️ PayPal
              </PaymentMethod>
              <PaymentMethod
                type="button"
                selected={selectedPaymentMethod === 'bank'}
                onClick={() => setSelectedPaymentMethod('bank')}
              >
                🏦 Bank Transfer
              </PaymentMethod>
            </PaymentMethods>

            <FormGroup>
              <Label>Full Name</Label>
              <Input
                {...register('fullName', { required: 'Full name is required' })}
                placeholder="Enter your full name"
                className={errors.fullName ? 'error' : ''}
              />
              {errors.fullName && <ErrorMessage>{errors.fullName.message}</ErrorMessage>}
            </FormGroup>

            <FormGroup>
              <Label>Email Address</Label>
              <Input
                type="email"
                {...register('email', { 
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address'
                  }
                })}
                placeholder="Enter your email"
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
            </FormGroup>

            <FormGroup>
              <Label>Phone Number</Label>
              <Input
                {...register('phone', { required: 'Phone number is required' })}
                placeholder="Enter your phone number"
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <ErrorMessage>{errors.phone.message}</ErrorMessage>}
            </FormGroup>

            {selectedPaymentMethod === 'card' && (
              <>
                <FormGroup>
                  <Label>Card Number</Label>
                  <Input
                    {...register('cardNumber', { required: 'Card number is required' })}
                    placeholder="1234 5678 9012 3456"
                    className={errors.cardNumber ? 'error' : ''}
                  />
                  {errors.cardNumber && <ErrorMessage>{errors.cardNumber.message}</ErrorMessage>}
                </FormGroup>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <FormGroup style={{ flex: 1 }}>
                    <Label>Expiry Date</Label>
                    <Input
                      {...register('expiryDate', { required: 'Expiry date is required' })}
                      placeholder="MM/YY"
                      className={errors.expiryDate ? 'error' : ''}
                    />
                    {errors.expiryDate && <ErrorMessage>{errors.expiryDate.message}</ErrorMessage>}
                  </FormGroup>

                  <FormGroup style={{ flex: 1 }}>
                    <Label>CVV</Label>
                    <Input
                      {...register('cvv', { required: 'CVV is required' })}
                      placeholder="123"
                      className={errors.cvv ? 'error' : ''}
                    />
                    {errors.cvv && <ErrorMessage>{errors.cvv.message}</ErrorMessage>}
                  </FormGroup>
                </div>
              </>
            )}

            <SubmitButton type="submit" disabled={isProcessing}>
              {isProcessing ? (
                <>
                  <LoadingSpinner />
                  Processing Payment...
                </>
              ) : (
                `Pay ${product?.price}`
              )}
            </SubmitButton>
          </Form>
        </Modal>
      </Overlay>
    </AnimatePresence>
  );
}

export default PaymentModal;
