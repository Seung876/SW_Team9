import React from 'react';
import styled from 'styled-components';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiCheck } from 'react-icons/fi';

const Container = styled.div`
  width: 393px;
  min-height: 100vh;
  margin: 0 auto;
  background-color: #ffffff;
  font-family: 'Pretendard', sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  box-shadow: 0 0 20px rgba(0,0,0,0.05);

  @media (max-width: 393px) {
    width: 100%;
    padding: 16px;
  }
`;

const IconWrapper = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 4px solid #1E90FF;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
  margin-top: 60px;
  
  svg {
    font-size: 40px;
    color: #1E90FF;
  }
`;

const Title = styled.h1`
  font-size: 1.5rem;
  font-weight: 700;
  color: #000;
  margin-bottom: 40px;
`;

const MessageBox = styled.div`
  width: 100%;
  background-color: #F8F9FA;
  border: 1px solid #E9ECEF;
  border-radius: 10px;
  padding: 30px 20px;
  text-align: center;
  margin-bottom: 60px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.03);
`;

const MessageText = styled.p`
  font-size: 1rem;
  color: #495057;
  line-height: 1.5;
  margin: 0;
`;

const LinkSection = styled.div`
  width: 100%;
`;

const Label = styled.div`
  font-size: 0.9rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
`;

const LinkInputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
`;

const InputRow = styled.div`
  display: flex;
  gap: 10px;
  width: 100%;
`;

const LinkInput = styled.input`
  flex: 1;
  padding: 12px;
  border: 1px solid #1E90FF;
  border-radius: 8px;
  font-size: 0.9rem;
  color: #333;
  outline: none;
  background-color: white;
`;

const ActionButton = styled.button`
  padding: 12px 20px;
  background-color: white;
  border: 1px solid #1E90FF;
  border-radius: 8px;
  color: #333;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    background-color: #f0f8ff;
  }
`;

const ShareButton = styled.button`
  width: 100%;
  padding: 12px;
  background-color: white;
  border: 1px solid #1E90FF;
  border-radius: 8px;
  color: #1E90FF;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;

  &:hover {
    background-color: #f0f8ff;
  }
`;

const HomeButton = styled.button`
  width: 100%;
  padding: 15px;
  background-color: #1E90FF;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: auto;

  &:hover {
    background-color: #187bcd;
  }
`;

function LinkPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const pollData = location.state?.pollData;

  console.log('LinkPage - pollData:', pollData);
  console.log('LinkPage - shortCode:', pollData?.shortCode);

  // Construct link using current origin and shortCode if available
  const link = pollData?.shortCode
    ? `${window.location.origin}/vote/${pollData.shortCode}`
    : pollData?.shareUrl || `https://onpoll.com/vote/mock`;

  console.log('LinkPage - generated link:', link);

  const handleCopy = () => {
    navigator.clipboard.writeText(link);
    alert('링크가 복사되었습니다.');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'OnPoll 투표',
        url: link,
      });
    } else {
      alert('공유하기를 지원하지 않는 브라우저입니다.');
    }
  };

  return (
    <Container>
      <IconWrapper>
        <FiCheck />
      </IconWrapper>
      <Title>링크 생성완료</Title>

      <MessageBox>
        <MessageText>
          링크가 생성되었습니다.<br />
          생성된 링크를 공유해 투표를 진행해보세요!
        </MessageText>
      </MessageBox>

      <LinkSection>
        <Label>링크 주소</Label>
        <LinkInputGroup>
          <InputRow>
            <LinkInput value={link} readOnly />
            <ActionButton onClick={handleCopy}>링크 복사</ActionButton>
          </InputRow>
          <ShareButton onClick={handleShare}>공유하기</ShareButton>
        </LinkInputGroup>
      </LinkSection>

      <HomeButton onClick={() => navigate('/main')}>홈으로 돌아가기</HomeButton>
    </Container>
  );
}

export default LinkPage;
