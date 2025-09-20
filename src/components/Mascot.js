import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const MascotContainer = styled(motion.div)`
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1000;
  cursor: pointer;
`;

const MascotAvatar = styled(motion.div)`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  border: 3px solid white;
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: scale(1.1);
  }
`;

const MascotImage = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  background: linear-gradient(135deg, #f8fafc, #e2e8f0);
  border-radius: 50%;
  position: relative;
  overflow: hidden;
`;

const MascotCharacter = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const HeadWrap = styled.div`
  position: absolute;
  top: 5px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 20px;
  background: linear-gradient(45deg, #3b82f6, #10b981, #f59e0b);
  border-radius: 10px;
  opacity: 0.8;
`;

const Face = styled.div`
  position: absolute;
  top: 15px;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 40px;
  background: #fbbf24;
  border-radius: 50%;
`;

const Eyes = styled.div`
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 30px;
  height: 8px;
  display: flex;
  justify-content: space-between;
`;

const Eye = styled.div`
  width: 6px;
  height: 6px;
  background: #1f2937;
  border-radius: 50%;
`;

const Smile = styled.div`
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 10px;
  border: 2px solid #1f2937;
  border-top: none;
  border-radius: 0 0 20px 20px;
`;

const Blazer = styled.div`
  position: absolute;
  top: 35px;
  left: 50%;
  transform: translateX(-50%);
  width: 50px;
  height: 30px;
  background: #ec4899;
  border-radius: 5px;
`;

const Blouse = styled.div`
  position: absolute;
  top: 40px;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 20px;
  background: linear-gradient(45deg, #06b6d4, #f59e0b, #84cc16);
  border-radius: 3px;
`;

const Necklace = styled.div`
  position: absolute;
  top: 45px;
  left: 50%;
  transform: translateX(-50%);
  width: 8px;
  height: 8px;
  background: #fbbf24;
  border-radius: 50%;
  border: 1px solid #92400e;
`;

const Pants = styled.div`
  position: absolute;
  top: 55px;
  left: 50%;
  transform: translateX(-50%);
  width: 35px;
  height: 20px;
  background: #65a30d;
  border-radius: 0 0 5px 5px;
`;

const Handbag = styled.div`
  position: absolute;
  top: 50px;
  right: 5px;
  width: 8px;
  height: 10px;
  background: #fbbf24;
  border-radius: 2px;
`;

const Bracelets = styled.div`
  position: absolute;
  top: 50px;
  left: 5px;
  width: 6px;
  height: 8px;
  background: linear-gradient(45deg, #ef4444, #3b82f6, #fbbf24);
  border-radius: 3px;
`;

const SpeechBubble = styled(motion.div)`
  position: absolute;
  bottom: 90px;
  right: 0;
  background: white;
  border-radius: 20px;
  padding: 1rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border: 1px solid #e5e7eb;
  max-width: 200px;
  font-size: 0.875rem;
  color: #374151;
  line-height: 1.4;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -8px;
    right: 20px;
    width: 0;
    height: 0;
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-top: 8px solid white;
  }
`;

const MascotMessages = [
  "Hi! I'm Maya, your StyleHub assistant! 👗✨",
  "Ready to find your perfect outfit? Let's shop! 🛍️",
  "I can help you discover amazing fashion pieces! 💫",
  "Looking for something specific? Just ask! 😊",
  "Welcome to StyleHub! Your style journey starts here! 🌟",
  "Let me help you look fabulous today! ✨",
  "I know all the latest fashion trends! 👑",
  "Ready to upgrade your wardrobe? Let's go! 🚀"
];

const PulseRing = styled(motion.div)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100px;
  height: 100px;
  border: 2px solid rgba(37, 211, 102, 0.3);
  border-radius: 50%;
`;

function Mascot({ onChatStart }) {
  const [isVisible, setIsVisible] = useState(true);
  const [showMessage, setShowMessage] = useState(false);
  const [currentMessage, setCurrentMessage] = useState(0);

  const handleClick = () => {
    if (onChatStart) {
      onChatStart();
    }
    setIsVisible(false);
  };

  const handleMouseEnter = () => {
    setShowMessage(true);
  };

  const handleMouseLeave = () => {
    setShowMessage(false);
  };

  // Cycle through messages
  React.useEffect(() => {
    if (showMessage) {
      const interval = setInterval(() => {
        setCurrentMessage(prev => (prev + 1) % MascotMessages.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [showMessage]);

  if (!isVisible) return null;

  return (
    <MascotContainer
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 2 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <PulseRing
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0, 0.5]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <MascotAvatar
        onClick={handleClick}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <MascotImage>
          <MascotCharacter>
            <HeadWrap />
            <Face>
              <Eyes>
                <Eye />
                <Eye />
              </Eyes>
              <Smile />
            </Face>
            <Blazer />
            <Blouse />
            <Necklace />
            <Pants />
            <Handbag />
            <Bracelets />
          </MascotCharacter>
        </MascotImage>
      </MascotAvatar>

      <AnimatePresence>
        {showMessage && (
          <SpeechBubble
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            transition={{ duration: 0.3 }}
          >
            {MascotMessages[currentMessage]}
          </SpeechBubble>
        )}
      </AnimatePresence>
    </MascotContainer>
  );
}

export default Mascot;
