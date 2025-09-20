import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const LandingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
  padding: 2rem;
  min-height: 60vh;
`;

const Title = styled(motion.h1)`
  font-size: 4rem;
  margin-bottom: 1rem;
  font-weight: 700;
  background: linear-gradient(135deg, #ffffff, #f0f9ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled(motion.p)`
  font-size: 1.5rem;
  margin-bottom: 2rem;
  opacity: 0.9;
  font-weight: 400;
`;

const Description = styled(motion.p)`
  font-size: 1.125rem;
  opacity: 0.8;
  max-width: 600px;
  line-height: 1.6;
  margin-bottom: 3rem;
`;

const FeaturesList = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin: 3rem 0;
  max-width: 800px;
`;

const FeatureCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const FeatureIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 1rem;
`;

const FeatureTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
`;

const FeatureDescription = styled.p`
  font-size: 0.875rem;
  opacity: 0.8;
  line-height: 1.4;
`;

const CallToAction = styled(motion.div)`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  max-width: 500px;
`;

const CTAIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const CTATitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
`;

const CTAText = styled.p`
  font-size: 1rem;
  opacity: 0.9;
  line-height: 1.5;
`;

function LandingPage() {
  const features = [
    {
      icon: '🤖',
      title: 'AI-Powered Styling',
      description: 'Get personalized fashion recommendations based on your style preferences and body type.'
    },
    {
      icon: '🛍️',
      title: 'Complete Shopping Experience',
      description: 'Browse, select sizes, add to cart, and checkout all within the chat interface.'
    },
    {
      icon: '💬',
      title: 'WhatsApp-Style Interface',
      description: 'Familiar and intuitive chat experience that feels natural and engaging.'
    },
    {
      icon: '📊',
      title: 'Real-Time Analytics',
      description: 'Track conversions, monitor conversations, and optimize your fashion business.'
    }
  ];

  return (
    <LandingContainer>
      <Title
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        StyleHub
      </Title>
      
      <Subtitle
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Your AI-Powered Fashion Assistant
      </Subtitle>
      
      <Description
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        Transform your fashion retail business with intelligent automation. 
        StyleHub converts more leads into customers through personalized, 
        conversational shopping experiences that feel natural and engaging.
      </Description>

      <FeaturesList
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
          >
            <FeatureIcon>{feature.icon}</FeatureIcon>
            <FeatureTitle>{feature.title}</FeatureTitle>
            <FeatureDescription>{feature.description}</FeatureDescription>
          </FeatureCard>
        ))}
      </FeaturesList>

      <CallToAction
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
      >
        <CTAIcon>👗</CTAIcon>
        <CTATitle>Meet Maya</CTATitle>
        <CTAText>
          Click on Maya, our stylish mascot in the bottom right corner, 
          to start your personalized shopping experience!
        </CTAText>
      </CallToAction>
    </LandingContainer>
  );
}

export default LandingPage;
