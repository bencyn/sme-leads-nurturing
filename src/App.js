import React, { useState } from 'react';
import styled from 'styled-components';
import ChatBot from './components/ChatBot';
import Header from './components/Header';
import Mascot from './components/Mascot';
import LandingPage from './components/LandingPage';

const AppContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const MainContent = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

function App() {
  const [showChatBot, setShowChatBot] = useState(false);

  const handleMascotClick = () => {
    setShowChatBot(true);
  };

  return (
    <AppContainer>
      <Header />
      <MainContent>
        {showChatBot ? (
          <ChatBot />
        ) : (
          <LandingPage />
        )}
      </MainContent>
      <Mascot onChatStart={handleMascotClick} />
    </AppContainer>
  );
}

export default App;
