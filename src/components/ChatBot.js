import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import Message from './Message';
import MessageInput from './MessageInput';
import TypingIndicator from './TypingIndicator';
import PaymentModal from './PaymentModal';
import FashionProductCard from './FashionProductCard';
import ShoppingCart from './ShoppingCart';
import { useFashionConversationFlow } from '../hooks/useFashionConversationFlow';

const ChatContainer = styled(motion.div)`
  width: 100%;
  max-width: 400px;
  height: 600px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
`;

const ChatHeader = styled.div`
  background: linear-gradient(135deg, #25D366, #128C7E);
  padding: 1rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: white;
`;

const Avatar = styled.div`
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
`;

const HeaderInfo = styled.div`
  flex: 1;
`;

const HeaderTitle = styled.h3`
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
`;

const HeaderSubtitle = styled.p`
  margin: 0;
  font-size: 0.75rem;
  opacity: 0.8;
`;

const StatusDot = styled.div`
  width: 8px;
  height: 8px;
  background: #4ade80;
  border-radius: 50%;
  animation: pulse 2s infinite;
  
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
`;

const MessagesContainer = styled.div`
  flex: 1;
  padding: 1rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background: #f0f2f5;
  
  &::-webkit-scrollbar {
    width: 4px;
  }
  
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  
  &::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.1);
    border-radius: 2px;
  }
`;

const WelcomeMessage = styled(motion.div)`
  text-align: center;
  padding: 1rem;
  color: #666;
  font-size: 0.875rem;
`;

function ChatBot() {
  const messagesEndRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  
  const {
    currentStep,
    sendMessage,
    getNextMessage,
    selectedProduct,
    cart,
    handleOrderComplete
  } = useFashionConversationFlow();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Initial welcome message
    const timer = setTimeout(() => {
      setShowWelcome(false);
      setIsTyping(true);
      
      setTimeout(() => {
        setIsTyping(false);
        const welcomeMsg = getNextMessage();
        setMessages([welcomeMsg]);
      }, 1500);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleSendMessage = async (text) => {
    // Add user message
    const userMessage = {
      id: Date.now(),
      text,
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Process message and get bot response
    setTimeout(() => {
      setIsTyping(false);
      const botMessage = sendMessage(text);
      if (botMessage) {
        setMessages(prev => [...prev, botMessage]);
        
        // Check if payment modal should be opened
        if (botMessage.action === 'open_payment') {
          setShowPaymentModal(true);
        }
      }
    }, 1000 + Math.random() * 1000);
  };

  const handlePaymentComplete = (paymentData) => {
    handleOrderComplete(paymentData);
    setShowPaymentModal(false);
    
    // Add confirmation message
    const confirmationMessage = {
      id: Date.now(),
      text: `🎉 Payment successful! Your order has been confirmed. Order ID: ${paymentData.orderId}`,
      sender: 'bot',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, confirmationMessage]);
  };

  const handleAddToCart = (product, size) => {
    const cartMessage = {
      id: Date.now(),
      text: `Added ${product.name} (Size: ${size}) to your cart!`,
      sender: 'bot',
      timestamp: new Date(),
      quickReplies: ['View Cart', 'Continue Shopping', 'Proceed to Checkout']
    };
    setMessages(prev => [...prev, cartMessage]);
  };

  const handleViewDetails = (product) => {
    const detailsMessage = {
      id: Date.now(),
      text: `Here are the details for ${product.name}:`,
      sender: 'bot',
      timestamp: new Date(),
      product: product
    };
    setMessages(prev => [...prev, detailsMessage]);
  };

  return (
    <ChatContainer
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <ChatHeader>
        <Avatar>
          <div style={{ 
            width: '100%', 
            height: '100%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            fontSize: '1.5rem'
          }}>
            👗
          </div>
        </Avatar>
        <HeaderInfo>
          <HeaderTitle>StyleHub Assistant</HeaderTitle>
          <HeaderSubtitle>Your Personal Fashion Stylist</HeaderSubtitle>
        </HeaderInfo>
        <StatusDot />
      </ChatHeader>

      <MessagesContainer>
        <AnimatePresence>
          {showWelcome && (
            <WelcomeMessage
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Welcome to StyleHub! Your personal AI fashion assistant is ready to help you find the perfect outfit.
            </WelcomeMessage>
          )}
        </AnimatePresence>

        {messages.map((message) => (
          <div key={message.id}>
            <Message
              message={message}
              onQuickReply={handleSendMessage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            />
            
            {/* Render product cards if message has products */}
            {message.products && message.products.length > 0 && (
              <div style={{ margin: '0.5rem 0' }}>
                {message.products.map((product, index) => (
                  <FashionProductCard
                    key={`${message.id}-product-${index}`}
                    product={product}
                    onAddToCart={handleAddToCart}
                    onViewDetails={handleViewDetails}
                    showSizeSelector={true}
                  />
                ))}
              </div>
            )}
            
            {/* Render single product card */}
            {message.product && (
              <div style={{ margin: '0.5rem 0' }}>
                <FashionProductCard
                  key={`${message.id}-product`}
                  product={message.product}
                  onAddToCart={handleAddToCart}
                  onViewDetails={handleViewDetails}
                  showSizeSelector={true}
                />
              </div>
            )}
            
            {/* Render shopping cart */}
            {message.cart && (
              <div style={{ margin: '0.5rem 0' }}>
                <ShoppingCart
                  cart={cart}
                  onUpdateQuantity={(itemId, quantity) => {
                    // Handle quantity update
                  }}
                  onRemoveItem={(itemId) => {
                    // Handle item removal
                  }}
                  onProceedToCheckout={() => {
                    setShowPaymentModal(true);
                  }}
                  onContinueShopping={() => {
                    // Continue shopping logic
                  }}
                />
              </div>
            )}
          </div>
        ))}

        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </MessagesContainer>

      <MessageInput
        onSendMessage={handleSendMessage}
        disabled={isTyping}
        placeholder={
          currentStep === 'welcome' 
            ? "Type your message..." 
            : currentStep === 'qualification'
            ? "Answer the question above..."
            : currentStep === 'recommendations'
            ? "Choose an option or ask a question..."
            : "Type your message..."
        }
      />

      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        product={selectedProduct}
        onPaymentSuccess={handlePaymentComplete}
      />
    </ChatContainer>
  );
}

export default ChatBot;
