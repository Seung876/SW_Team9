import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { TbHandClick } from 'react-icons/tb';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  width: 393px;
  margin: 0 auto;
  background-color: #fff;
  padding: 20px;
  padding-bottom: 100px;
  box-shadow: 0 0 20px rgba(0,0,0,0.05);

  @media (max-width: 393px) {
    width: 100%;
  }
`;

const LogoWrapper = styled.div`
  position: relative;
  margin-bottom: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const LogoText = styled.h1`
  font-family: 'GangBold', sans-serif;
  font-size: 50px;
  font-weight: normal;
  color: #1A96FE;
  letter-spacing: -1px;
  line-height: 1;

  @media (max-width: 393px) {
    font-size: 40px;
  }
`;

const IconWrapper = styled.div`
  position: absolute;
  top: -35px;
  right: -15px;
  color: #1A96FE;
  font-size: 35px;
  padding: 0;
  transform: rotate(-10deg);

  @media (max-width: 393px) {
    font-size: 28px;
    top: -25px;
    right: -10px;
  }
`;

const StartButton = styled.button`
  font-family: 'PreMedium', sans-serif;
  background-color: #1A96FE;
  color: white;
  border: none;
  border-radius: 20px;
  width: 300px;
  max-width: 85%;
  height: 56px;
  font-size: 1.1rem;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 4px 10px rgba(30, 144, 255, 0.3);
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 15px rgba(30, 144, 255, 0.4);
  }

  &:active {
    transform: translateY(0);
  }
`;

function LandingPage() {
  const navigate = useNavigate();

  return (
    <Container>
      <LogoWrapper>
        <IconWrapper>
          <TbHandClick />
        </IconWrapper>
        <LogoText>OnPoll</LogoText>
      </LogoWrapper>
      <StartButton onClick={() => navigate('/main')}>시작하기</StartButton>
    </Container>
  );
}

export default LandingPage;
