import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const DashboardContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
`;

const DashboardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e5e7eb;
`;

const HeaderTitle = styled.h1`
  margin: 0;
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
`;

const HeaderSubtitle = styled.p`
  margin: 0;
  font-size: 1rem;
  color: #6b7280;
`;

const StatusBadge = styled.div`
  background: rgba(37, 211, 102, 0.1);
  color: #25D366;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 500;
  border: 1px solid rgba(37, 211, 102, 0.3);
`;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const MetricCard = styled(motion.div)`
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
`;

const MetricHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
`;

const MetricTitle = styled.h3`
  margin: 0;
  font-size: 0.875rem;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const MetricIcon = styled.div`
  font-size: 1.5rem;
`;

const MetricValue = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 0.5rem;
`;

const MetricChange = styled.div`
  font-size: 0.875rem;
  color: ${props => props.positive ? '#10b981' : '#ef4444'};
  font-weight: 500;
`;

const ConversationsSection = styled.div`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
  margin: 0 0 1rem 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #111827;
`;

const ConversationsList = styled.div`
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  overflow: hidden;
`;

const ConversationItem = styled(motion.div)`
  display: flex;
  align-items: center;
  padding: 1rem;
  border-bottom: 1px solid #f3f4f6;
  transition: background-color 0.2s ease;
  
  &:hover {
    background: #f9fafb;
  }
  
  &:last-child {
    border-bottom: none;
  }
`;

const ConversationAvatar = styled.div`
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #25D366, #128C7E);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1rem;
  margin-right: 1rem;
`;

const ConversationInfo = styled.div`
  flex: 1;
`;

const ConversationName = styled.div`
  font-size: 0.875rem;
  font-weight: 600;
  color: #111827;
  margin-bottom: 0.25rem;
`;

const ConversationStatus = styled.div`
  font-size: 0.75rem;
  color: #6b7280;
`;

const ConversationTime = styled.div`
  font-size: 0.75rem;
  color: #9ca3af;
`;

const ConversationActions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const ActionButton = styled.button`
  padding: 0.5rem;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: white;
  cursor: pointer;
  font-size: 0.75rem;
  transition: all 0.2s ease;
  
  &:hover {
    border-color: #25D366;
    background: rgba(37, 211, 102, 0.1);
  }
`;

const ProductsSection = styled.div`
  margin-bottom: 2rem;
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
`;

const ProductCard = styled(motion.div)`
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1rem;
  text-align: center;
`;

const ProductImage = styled.div`
  width: 100%;
  height: 120px;
  background: linear-gradient(135deg, #f8fafc, #e2e8f0);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  margin-bottom: 0.75rem;
  background-image: url(${props => props.imageUrl});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
`;

const ProductName = styled.div`
  font-size: 0.875rem;
  font-weight: 600;
  color: #111827;
  margin-bottom: 0.25rem;
`;

const ProductPrice = styled.div`
  font-size: 0.875rem;
  color: #25D366;
  font-weight: 600;
`;

const ProductStock = styled.div`
  font-size: 0.75rem;
  color: #6b7280;
  margin-top: 0.25rem;
`;

function AdminDashboard() {
  const [metrics, setMetrics] = useState({
    totalConversations: 0,
    activeConversations: 0,
    totalOrders: 0,
    conversionRate: 0,
    revenue: 0
  });

  const [conversations, setConversations] = useState([]);
  const [products] = useState([
    { id: 1, name: 'Summer Dress', price: 89.99, stock: 15, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=300&fit=crop&crop=center' },
    { id: 2, name: 'Cotton Shirt', price: 45.99, stock: 23, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=300&fit=crop&crop=center' },
    { id: 3, name: 'Skinny Jeans', price: 69.99, stock: 18, image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&h=300&fit=crop&crop=center' },
    { id: 4, name: 'Running Shoes', price: 89.99, stock: 19, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop&crop=center' },
    { id: 5, name: 'Leather Bag', price: 125.99, stock: 8, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop&crop=center' },
    { id: 6, name: 'Silk Scarf', price: 35.99, stock: 25, image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=300&h=300&fit=crop&crop=center' }
  ]);

  useEffect(() => {
    // Simulate real-time data updates
    const interval = setInterval(() => {
      setMetrics(prev => ({
        totalConversations: prev.totalConversations + Math.floor(Math.random() * 3),
        activeConversations: Math.floor(Math.random() * 20) + 5,
        totalOrders: prev.totalOrders + Math.floor(Math.random() * 2),
        conversionRate: (Math.random() * 10 + 15).toFixed(1),
        revenue: prev.revenue + Math.floor(Math.random() * 500)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Simulate conversation data
    const mockConversations = [
      { id: 1, name: 'Sarah Johnson', status: 'Shopping', time: '2 min ago', avatar: '👩' },
      { id: 2, name: 'Mike Chen', status: 'Checkout', time: '5 min ago', avatar: '👨' },
      { id: 3, name: 'Emma Wilson', status: 'Browsing', time: '8 min ago', avatar: '👩' },
      { id: 4, name: 'David Brown', status: 'Completed Order', time: '12 min ago', avatar: '👨' },
      { id: 5, name: 'Lisa Garcia', status: 'Shopping', time: '15 min ago', avatar: '👩' }
    ];
    setConversations(mockConversations);
  }, []);

  return (
    <DashboardContainer>
      <DashboardHeader>
        <div>
          <HeaderTitle>StyleHub Admin Dashboard</HeaderTitle>
          <HeaderSubtitle>Real-time monitoring and analytics</HeaderSubtitle>
        </div>
        <StatusBadge>🟢 System Online</StatusBadge>
      </DashboardHeader>

      <MetricsGrid>
        <MetricCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <MetricHeader>
            <MetricTitle>Total Conversations</MetricTitle>
            <MetricIcon>💬</MetricIcon>
          </MetricHeader>
          <MetricValue>{metrics.totalConversations}</MetricValue>
          <MetricChange positive>+12% from yesterday</MetricChange>
        </MetricCard>

        <MetricCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <MetricHeader>
            <MetricTitle>Active Conversations</MetricTitle>
            <MetricIcon>🟢</MetricIcon>
          </MetricHeader>
          <MetricValue>{metrics.activeConversations}</MetricValue>
          <MetricChange positive>+5% from yesterday</MetricChange>
        </MetricCard>

        <MetricCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <MetricHeader>
            <MetricTitle>Conversion Rate</MetricTitle>
            <MetricIcon>📈</MetricIcon>
          </MetricHeader>
          <MetricValue>{metrics.conversionRate}%</MetricValue>
          <MetricChange positive>+2.3% from yesterday</MetricChange>
        </MetricCard>

        <MetricCard
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
        >
          <MetricHeader>
            <MetricTitle>Revenue Today</MetricTitle>
            <MetricIcon>💰</MetricIcon>
          </MetricHeader>
          <MetricValue>${metrics.revenue}</MetricValue>
          <MetricChange positive>+18% from yesterday</MetricChange>
        </MetricCard>
      </MetricsGrid>

      <ConversationsSection>
        <SectionTitle>Active Conversations</SectionTitle>
        <ConversationsList>
          {conversations.map((conversation, index) => (
            <ConversationItem
              key={conversation.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <ConversationAvatar>{conversation.avatar}</ConversationAvatar>
              <ConversationInfo>
                <ConversationName>{conversation.name}</ConversationName>
                <ConversationStatus>Status: {conversation.status}</ConversationStatus>
              </ConversationInfo>
              <ConversationTime>{conversation.time}</ConversationTime>
              <ConversationActions>
                <ActionButton>View</ActionButton>
                <ActionButton>Message</ActionButton>
              </ConversationActions>
            </ConversationItem>
          ))}
        </ConversationsList>
      </ConversationsSection>

      <ProductsSection>
        <SectionTitle>Product Performance</SectionTitle>
        <ProductsGrid>
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <ProductImage imageUrl={product.image}></ProductImage>
              <ProductName>{product.name}</ProductName>
              <ProductPrice>${product.price}</ProductPrice>
              <ProductStock>{product.stock} in stock</ProductStock>
            </ProductCard>
          ))}
        </ProductsGrid>
      </ProductsSection>
    </DashboardContainer>
  );
}

export default AdminDashboard;
