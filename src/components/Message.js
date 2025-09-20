import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const MessageContainer = styled(motion.div)`
  display: flex;
  justify-content: ${props => props.sender === 'user' ? 'flex-end' : 'flex-start'};
  margin-bottom: 0.5rem;
`;

const MessageBubble = styled.div`
  max-width: 80%;
  padding: 0.75rem 1rem;
  border-radius: 18px;
  font-size: 0.875rem;
  line-height: 1.4;
  word-wrap: break-word;
  
  ${props => props.sender === 'user' 
    ? `
      background: linear-gradient(135deg, #25D366, #128C7E);
      color: white;
      border-bottom-right-radius: 4px;
    ` 
    : `
      background: white;
      color: #333;
      border-bottom-left-radius: 4px;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    `
  }
`;

const MessageTime = styled.div`
  font-size: 0.75rem;
  color: ${props => props.sender === 'user' ? 'rgba(255, 255, 255, 0.7)' : '#999'};
  margin-top: 0.25rem;
  text-align: ${props => props.sender === 'user' ? 'right' : 'left'};
`;

const QuickReplyContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.75rem;
`;

const QuickReplyButton = styled.button`
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 0.75rem 1rem;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
  
  &:hover {
    background: #f9fafb;
    border-color: #25D366;
    transform: translateY(-1px);
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const ProductCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1rem;
  margin-top: 0.75rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
`;

const ProductImage = styled.div`
  width: 100%;
  height: 120px;
  background: linear-gradient(135deg, #f3f4f6, #e5e7eb);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  margin-bottom: 0.75rem;
`;

const ProductTitle = styled.h4`
  margin: 0 0 0.5rem 0;
  font-size: 1rem;
  font-weight: 600;
  color: #111827;
`;

const ProductPrice = styled.div`
  font-size: 1.25rem;
  font-weight: 700;
  color: #25D366;
  margin-bottom: 0.5rem;
`;

const ProductDescription = styled.p`
  margin: 0 0 0.75rem 0;
  font-size: 0.875rem;
  color: #6b7280;
  line-height: 1.4;
`;

const ProductButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, #25D366, #128C7E);
  color: white;
  border: none;
  border-radius: 8px;
  padding: 0.75rem;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3);
  }
`;

function Message({ message, onQuickReply, onProductSelect }) {
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const handleQuickReply = (reply) => {
    if (onQuickReply) {
      onQuickReply(reply);
    }
  };

  const handleProductSelect = (product) => {
    if (onProductSelect) {
      onProductSelect(product);
    }
  };

  return (
    <MessageContainer sender={message.sender}>
      <div style={{ maxWidth: '100%' }}>
        <MessageBubble sender={message.sender}>
          {message.text}
          
          {message.quickReplies && (
            <QuickReplyContainer>
              {message.quickReplies.map((reply, index) => (
                <QuickReplyButton
                  key={index}
                  onClick={() => handleQuickReply(reply)}
                >
                  {reply}
                </QuickReplyButton>
              ))}
            </QuickReplyContainer>
          )}
          
          {message.product && (
            <ProductCard>
              <ProductImage>{message.product.emoji}</ProductImage>
              <ProductTitle>{message.product.name}</ProductTitle>
              <ProductPrice>{message.product.price}</ProductPrice>
              <ProductDescription>{message.product.description}</ProductDescription>
              <ProductButton onClick={() => handleProductSelect(message.product)}>
                Learn More
              </ProductButton>
            </ProductCard>
          )}
        </MessageBubble>
        
        <MessageTime sender={message.sender}>
          {formatTime(message.timestamp)}
        </MessageTime>
      </div>
    </MessageContainer>
  );
}

export default Message;
