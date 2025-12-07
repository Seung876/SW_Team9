// src/pages/VotePage.jsx

import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate, useParams } from 'react-router-dom';
import { FiChevronLeft } from 'react-icons/fi';
import { BsFillPersonFill } from 'react-icons/bs';
import { BiCalendarAlt } from 'react-icons/bi';
import { getPollByShortCode, submitVote, checkVoteStatus } from '../api/polls';

/* ===== 공통 레이아웃 ===== */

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
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.05);

  @media (max-width: 393px) {
    width: 100%;
    padding: 16px;
  }
`;

/* ===== 헤더 ===== */
const Header = styled.header`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-bottom: 20px;
`;

const BackButton = styled.button`
  position: absolute;
  left: 0;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #333;
  cursor: pointer;
  padding: 4px;
`;

/* ===== 투표 상세 영역 ===== */

const PollDetail = styled.div`
  width: 100%;
  margin-bottom: 24px;
`;

const PollTitle = styled.h2`
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 10px;
  color: #333;
`;

const PollInfo = styled.div`
  display: flex;
  flex-direction: column;
  font-size: 12px;
  color: #666;
  gap: 4px;

  div {
    display: flex;
    align-items: center;
    gap: 4px;

    svg {
      color: #1e90ff;
      font-size: 14px;
    }
  }
`;

const QuestionBox = styled.div`
  width: 100%;
  border: 1px solid #e0e0e0;
  border-radius: 15px;
  padding: 20px;
  margin-top: 16px;
  margin-bottom: 24px;
  font-size: 14px;
  text-align: center;
  color: #333;
`;

/* ===== 선택지 영역 ===== */

const OptionsContainer = styled.div`
  width: 100%;
  background-color: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 15px;
  padding: 20px 24px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  margin-bottom: 20px;
`;

const OptionItem = styled.label`
  display: flex;
  align-items: center;
  padding: 10px 0;
  cursor: pointer;
  border-bottom: 1px solid #f1f1f1;

  &:last-child {
    border-bottom: none;
  }

  input {
    margin-right: 12px;
    accent-color: #1e90ff;
    width: 18px;
    height: 18px;
  }
`;

/* ===== 제출 버튼 ===== */

const SubmitButton = styled.button`
  width: 100%;
  padding: 15px;
  background-color: #1A96FE;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background-color: #0066cc;
  }
`;

function VotePage() {
  const navigate = useNavigate();
  const { shortCode } = useParams();

  const [selectedOption, setSelectedOption] = useState([]);
  const [poll, setPoll] = useState(null);
  const [loading, setLoading] = useState(true);

  /* ===== 옵션 체크/해제 (복수 선택) ===== */
  const toggleMultiSelect = (optionId) => {
    setSelectedOption((prev) => {
      if (prev.includes(optionId)) {
        return prev.filter((id) => id !== optionId);
      }
      return [...prev, optionId];
    });
  };

  /* ===== 초기 데이터 로딩 ===== */
  useEffect(() => {
    const fetchPollAndVoteStatus = async () => {
      try {
        setLoading(true);

        const response = await getPollByShortCode(shortCode);
        setPoll(response.data);

        // 이미 투표했는지 확인
        const voteStatus = await checkVoteStatus(shortCode);

        if (voteStatus.data?.hasVoted) {
          if (poll?.settings?.allowMultipleSelection) {
            setSelectedOption(voteStatus.data.votedOptionIds ?? []);
          } else {
            setSelectedOption([voteStatus.data.votedOptionId]);
          }
        }
      } catch (error) {
        alert('투표 정보를 불러올 수 없습니다.');
        navigate('/main');
      } finally {
        setLoading(false);
      }
    };

    fetchPollAndVoteStatus();
  }, [shortCode, navigate]);

  /* ===== 투표 제출 ===== */
  const handleVote = async () => {
    if (!poll.settings.allowMultipleSelection) {
      // 단일 선택
      if (selectedOption.length === 0) {
        alert('하나를 선택해주세요.');
        return;
      }
      await submitVote(shortCode, selectedOption);
    } else {
      // 복수 선택
      if (selectedOption.length === 0) {
        alert('한 개 이상 선택해주세요.');
        return;
      }
      await submitVote(shortCode, selectedOption);
    }

    // 참여한 투표 저장
    const participated = JSON.parse(localStorage.getItem('participatedPolls') || '[]');
    if (!participated.includes(shortCode)) {
      participated.push(shortCode);
      localStorage.setItem('participatedPolls', JSON.stringify(participated));
    }

    alert('투표가 완료되었습니다!');
    navigate('/main');
  };

  if (loading) return <Container>Loading...</Container>;
  if (!poll) return <Container>투표가 존재하지 않습니다.</Container>;

  return (
    <Container>
      <Header>
        <BackButton onClick={() => navigate(-1)}>
          <FiChevronLeft />
        </BackButton>
        <h1 style={{ fontSize: 18, fontWeight: 700 }}>투표하기</h1>
      </Header>

      <PollDetail>
        <PollTitle>{poll.title}</PollTitle>

        <PollInfo>
          <div><BsFillPersonFill /> {poll.participantCount}명 참여</div>
          <div>
            <BiCalendarAlt />
            {new Date(poll.createdAt).toLocaleDateString()} ~{' '}
            {new Date(poll.deadline).toLocaleDateString()}
          </div>
        </PollInfo>

        <QuestionBox>{poll.description}</QuestionBox>
      </PollDetail>

      {/* 옵션 렌더링 */}
      <OptionsContainer>
        {poll.options.map((opt) => (
          <OptionItem key={opt.optionId}>
            {poll.settings.allowMultipleSelection ? (
              /* ===== 체크박스 (복수 선택) ===== */
              <input
                type="checkbox"
                checked={selectedOption.includes(opt.optionId)}
                onChange={() => toggleMultiSelect(opt.optionId)}
              />
            ) : (
              /* ===== 라디오 (단일 선택) ===== */
              <input
                type="radio"
                name="vote"
                checked={selectedOption.includes(opt.optionId)}
                onChange={() => setSelectedOption([opt.optionId])}
              />
            )}

            <span>{opt.text}</span>
          </OptionItem>
        ))}
      </OptionsContainer>

      <SubmitButton onClick={handleVote}>투표 완료</SubmitButton>
    </Container>
  );
}

export default VotePage;
