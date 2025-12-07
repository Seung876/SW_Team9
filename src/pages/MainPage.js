import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { TbHandClick } from 'react-icons/tb';
import { FiSearch } from 'react-icons/fi';
import { BsFillPersonFill } from 'react-icons/bs';
import { BiCalendarAlt } from 'react-icons/bi';
import { AiFillPlusCircle } from 'react-icons/ai';
import Modal from '../components/Modal';
import ResultModal from '../components/ResultModal';
import { getPolls, searchPolls, getPollResults } from '../api/polls';

const Container = styled.div`
  width: 393px;
  min-height: 100vh;
  margin: 0 auto;
  background-color: #ffffff;
  font-family: 'Pretendard', sans-serif;
  display: flex;
  flex-direction: column;
  position: relative;
  padding: 20px;
  box-shadow: 0 0 20px rgba(0,0,0,0.05);

  @media (max-width: 393px) {
    width: 100%;
    padding: 16px;
  }
`;

const Header = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
  position: relative;
  padding-top: 10px;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1A96FE;
  font-family: 'GangBold', sans-serif;
  font-size: 30px;
  
  svg {
    margin-left: 2px;
    font-size: 24px;
    transform: rotate(-10deg);
  }
`;

const UserIcon = styled.div`
  position: absolute;
  right: 0;
  display: flex;
  align-items: center;
  color: #1A96FE;
  font-size: 1.5rem;
  cursor: pointer;
  
  &:hover {
    opacity: 0.8;
  }
`;

const TitleSection = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const Title = styled.h2`
  font-size: 22px;
  color: #333;
  font-weight: 700;
  display: flex;
  align-items: center;
  
  &::before {
    content: '';
    display: inline-block;
    width: 18px;
    height: 18px;
    border: 2px solid #1A96FE;
    border-radius: 50%;
    margin-right: 10px;
  }
`;

const SortDropdown = styled.select`
  padding: 6px 12px;
  border: 1px solid #1A96FE;
  border-radius: 8px;
  color: #333;
  background-color: white;
  font-size: 14px;
  outline: none;
  cursor: pointer;
`;

const SearchBar = styled.div`
  width: 100%;
  position: relative;
  margin-bottom: 25px;

  input {
    width: 100%;
    height: 48px;
    padding: 0 40px 0 15px;
    border: 1px solid #e0e0e0;
    border-radius: 12px;
    font-size: 16px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);
    outline: none;

    &:focus {
      border-color: #1A96FE;
    }
  }

  svg {
    position: absolute;
    right: 15px;
    top: 50%;
    transform: translateY(-50%);
    color: #999;
    font-size: 20px;
  }
`;

const PollCard = styled.div`
  width: 100%;
  background-color: white;
  border: 1px solid #e0e0e0;
  border-radius: 20px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.05);
`;

const PollHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 8px;
`;

const PollTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  margin-right: 8px;
  color: #333;
`;

const StatusBadge = styled.span`
  font-size: 12px;
  color: ${props => props.$active ? '#1A96FE' : '#999'};
  font-weight: 500;
`;

const PollInfo = styled.div`
  display: flex;
  flex-direction: column;
  font-size: 11px;
  color: #666;
  margin-bottom: 15px;
  gap: 4px;
  
  div {
    display: flex;
    align-items: center;
    
    svg {
      margin-right: 6px;
      color: #1A96FE;
    }
  }
`;

const PollContent = styled.div`
  border: 1px solid #c0c0c0;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
  font-size: 13px;
  color: #333;
  min-height: 80px;
  display: flex;
  align-items: center;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
`;

const ActionButton = styled.button`
  flex: 1;
  height: 44px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;

  ${props => props.$primary ? `
    background-color: #1A96FE;
    color: white;
    border: none;
    &:hover { background-color: #1379d1; }
  ` : `
    background-color: white;
    color: #1A96FE;
    border: 1px solid #1A96FE;
    &:hover { background-color: #f0f8ff; }
  `}
`;

const FloatingButtonWrapper = styled.div`
  position: fixed;
  bottom: 25px;
  width: 100%;
  max-width: 393px;
  pointer-events: none;
  display: flex;
  justify-content: flex-end;
  padding-right: 25px;
  z-index: 100;
`;

const FloatingButton = styled.button`
  width: 56px;
  height: 56px;
  padding: 0;
  background: none;
  border: none;
  color: #59B3FF;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  filter: drop-shadow(0 4px 8px rgba(0,0,0,0.15));
  pointer-events: auto;
  
  &:hover {
    transform: scale(1.05);
  }

  svg {
    width: 100%;
    height: 100%;
  }
`;

function MainPage() {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isResultModalOpen, setIsResultModalOpen] = useState(false);
  const [polls, setPolls] = useState([]);
  const [selectedPoll, setSelectedPoll] = useState(null);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');

  const fetchPolls = React.useCallback(async (searchKeyword = '') => {
    try {
      setLoading(true);
      let response;
      if (searchKeyword.trim()) {
        response = await searchPolls(searchKeyword);
      } else {
        response = await getPolls();
      }
      setPolls(response.data?.content || []);
    } catch (error) {
      console.error('Failed to fetch polls:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    fetchPolls();

    // Refresh polls when page becomes visible
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        fetchPolls();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [fetchPolls]);


  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      fetchPolls(keyword);
    }
  };

  const handleParticipate = (poll) => {
    // Check if user has already voted
    const participated = JSON.parse(localStorage.getItem('participatedPolls') || '[]');
    if (participated.includes(poll.shortCode)) {
      setIsModalOpen(true);
      return;
    }
    navigate(`/vote/${poll.shortCode}`);
  };

  const handleViewResults = async (shortCode) => {
    try {
      const response = await getPollResults(shortCode);
      const pollWithShortCode = {
        ...response.data,
        shortCode: shortCode
      };
      setSelectedPoll(pollWithShortCode);
      setIsResultModalOpen(true);
    } catch (error) {
      console.error('Failed to fetch poll results:', error);
      alert('투표 결과를 불러오는데 실패했습니다.');
    }
  };

  return (
    <Container>
      <Header>
        <Logo>
          OnPoll <TbHandClick style={{ fontSize: '1.2rem', marginLeft: '2px' }} />
        </Logo>
        <UserIcon onClick={() => navigate('/mypage')} style={{ cursor: 'pointer' }}>
          <BsFillPersonFill />
        </UserIcon>
      </Header>

      <TitleSection>
        <Title>전체 투표</Title>
        <SortDropdown>
          <option>최신순</option>
          <option>인기순</option>
        </SortDropdown>
      </TitleSection>

      <SearchBar>
        <input
          type="text"
          placeholder="검색어를 입력하세요"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyPress={handleSearch}
        />
        <FiSearch onClick={() => fetchPolls(keyword)} style={{ cursor: 'pointer' }} />
      </SearchBar>

      {polls.map(poll => (
        <PollCard key={poll.pollId}>
          <PollHeader>
            <PollTitle>{poll.title}</PollTitle>
            <StatusBadge $active={poll.status === 'ACTIVE'}>
              {poll.status === 'ACTIVE' ? '진행중' : '종료'}
            </StatusBadge>
          </PollHeader>
          <PollInfo>
            <div><BsFillPersonFill style={{ color: '#0080FF', marginRight: '5px' }} /> {poll.participantCount}명 참여</div>
            <div><BiCalendarAlt style={{ color: '#0080FF', marginRight: '5px' }} /> {new Date(poll.createdAt).toLocaleDateString()} ~ {new Date(poll.deadline).toLocaleDateString()}</div>
          </PollInfo>
          <PollContent>
            {poll.description}
          </PollContent>
          <ButtonGroup>
            <ActionButton onClick={() => handleParticipate(poll)}>참여 하기</ActionButton>
            <ActionButton $primary onClick={() => handleViewResults(poll.shortCode)}>결과 보기</ActionButton>
          </ButtonGroup>
        </PollCard>
      ))}

      <FloatingButtonWrapper>
        <FloatingButton onClick={() => navigate('/create-vote')}>
          <AiFillPlusCircle />
        </FloatingButton>
      </FloatingButtonWrapper>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        message="이미 참여한 투표입니다."
      />

      <ResultModal
        isOpen={isResultModalOpen}
        onClose={() => setIsResultModalOpen(false)}
        poll={selectedPoll}
      />
    </Container>
  );
}

export default MainPage;
