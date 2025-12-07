// src/pages/MyPage.jsx

import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import {
  FiChevronLeft,
  FiClock,
  FiRotateCw,
  FiTrash2,
  FiEdit2,
} from 'react-icons/fi';
import { TbHandClick } from 'react-icons/tb';
import { BsFillPersonFill } from 'react-icons/bs';
import { BiCalendarAlt } from 'react-icons/bi';
import { getCreatedPolls, getParticipatedPolls } from '../api/myPage';
import { deletePoll, closePoll } from '../api/polls';

/* ───────── 기본 레이아웃 ───────── */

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

/* ───────── 헤더 (뒤로가기 + 로고 + 유저 아이콘) ───────── */

const Header = styled.header`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-bottom: 12px;
  padding-top: 4px;
`;

const BackButton = styled.button`
  position: absolute;
  left: 0;
  background: none;
  border: none;
  color: #333;
  font-size: 24px;
  cursor: pointer;
  display: flex;
  align-items: center;

  &:hover {
    opacity: 0.8;
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1a96fe;
  font-family: 'GangBold', sans-serif;
  font-size: 28px;
  cursor: pointer;

  svg {
    margin-left: 4px;
    font-size: 22px;
    transform: rotate(-10deg);
  }
`;

const UserIcon = styled.button`
  position: absolute;
  right: 0;
  background: none;
  border: none;
  color: #1a96fe;
  font-size: 22px;
  cursor: pointer;
  display: flex;
  align-items: center;

  &:hover {
    opacity: 0.8;
  }
`;

/* ───────── 탭 영역 ───────── */

const TabContainer = styled.div`
  width: 100%;
  display: flex;
  margin-bottom: 16px;
  border-bottom: 1px solid #e0e0e0;
`;

const Tab = styled.button`
  flex: 1;
  padding: 10px 0;
  background: none;
  border: none;
  font-size: 14px;
  font-weight: ${({ $active }) => ($active ? '600' : '400')};
  color: ${({ $active }) => ($active ? '#1a96fe' : '#999')};
  border-bottom: 2px solid ${({ $active }) => ($active ? '#1a96fe' : 'transparent')};
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
`;

/* ───────── 카드 리스트 ───────── */

const PollList = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const PollItem = styled.div`
  width: 100%;
  background-color: #ffffff;
  border: 1px solid #ebebeb;
  border-radius: 14px;
  padding: 14px 16px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const PollInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const PollTitle = styled.h3`
  font-size: 16px;
  font-weight: 700;
  color: #333;
  margin-bottom: 6px;
`;

const PollMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  color: #666;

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

const ActionButtons = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: flex-end;
`;

const ActionButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  height: 32px;
  padding: 0 12px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  gap: 4px;
  min-width: 60px;

  svg {
    font-size: 14px;
  }

  ${({ variant }) =>
    variant === 'primary' &&
    `
    background-color: #ffffff;
    border: 1px solid #1e90ff;
    color: #1e90ff;
    &:hover { background-color: #f0f8ff; }
  `}

  ${({ variant }) =>
    variant === 'secondary' &&
    `
    background-color: #1e90ff;
    border: none;
    color: #ffffff;
    &:hover { background-color: #187bcd; }
  `}

  ${({ variant }) =>
    variant === 'danger' &&
    `
    background-color: #1e90ff;
    border: none;
    color: #ffffff;
    &:hover { background-color: #187bcd; }
  `}
`;

/* ───────── 모달 ───────── */

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  width: 320px;
  text-align: center;
`;

const ModalTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
`;

const ModalMessage = styled.p`
  font-size: 14px;
  color: #666;
  margin-bottom: 24px;
`;

const ModalButtons = styled.div`
  display: flex;
  gap: 12px;
`;

const CancelButton = styled.button`
  flex: 1;
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background: white;
  color: #333;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    background: #f5f5f5;
  }
`;

const DeleteButton = styled.button`
  flex: 1;
  padding: 12px;
  border: none;
  border-radius: 8px;
  background: #ff4444;
  color: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    background: #dd3333;
  }
`;

/* ───────── 컴포넌트 ───────── */

function MyPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('created'); // 'created' | 'participated'
  const [createdPolls, setCreatedPolls] = useState([]);
  const [participatedPolls, setParticipatedPolls] = useState([]);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [pollToDelete, setPollToDelete] = useState(null);
  const [loading, setLoading] = useState(true);

  // 마이페이지 데이터 조회
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const pollTokens = JSON.parse(localStorage.getItem('pollTokens') || '{}');
        const participatedShortCodes = JSON.parse(
          localStorage.getItem('participatedPolls') || '[]'
        );

        const createdBody = {
          creatorTokens: Object.values(pollTokens),
          shortCodes: [],
        };

        const participatedBody = {
          creatorTokens: [],
          shortCodes: participatedShortCodes,
        };

        const [createdData, participatedData] = await Promise.all([
          getCreatedPolls(createdBody),
          getParticipatedPolls(participatedBody),
        ]);

        const createdPollsList = createdData.data?.polls || [];
        const participatedPollsList = participatedData.data?.polls || [];

        // 참여한 투표 중, 서버에서 더 이상 안 나오는 shortCode는 localStorage에서 정리
        const validParticipatedShortCodes = participatedPollsList.map(
          (poll) => poll.shortCode
        );
        const cleanedParticipatedPolls = participatedShortCodes.filter((sc) =>
          validParticipatedShortCodes.includes(sc)
        );

        if (cleanedParticipatedPolls.length !== participatedShortCodes.length) {
          localStorage.setItem(
            'participatedPolls',
            JSON.stringify(cleanedParticipatedPolls)
          );
        }

        setCreatedPolls(Array.isArray(createdPollsList) ? createdPollsList : []);
        setParticipatedPolls(
          Array.isArray(participatedPollsList) ? participatedPollsList : []
        );
      } catch (error) {
        console.error('Failed to fetch my page data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // 내가 만든 투표 종료
  const handleClose = async (poll) => {
    if (!window.confirm('투표를 종료하시겠습니까?')) return;

    try {
      const tokens = JSON.parse(localStorage.getItem('pollTokens') || '{}');
      const token = tokens[poll.pollId];

      if (!poll.shortCode) {
        alert('투표 정보를 찾을 수 없습니다.');
        return;
      }
      if (!token) {
        alert('권한이 없습니다.');
        return;
      }

      await closePoll(poll.shortCode, token);
      alert('투표가 종료되었습니다.');
      window.location.reload();
    } catch (error) {
      console.error('Failed to close poll:', error);
      alert('투표 종료에 실패했습니다.');
    }
  };

  // 내가 만든 투표 삭제 (API + 모달)
  const handleDelete = (poll) => {
    setPollToDelete(poll);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!pollToDelete) return;

    try {
      const tokens = JSON.parse(localStorage.getItem('pollTokens') || '{}');
      const token = tokens[pollToDelete.pollId];

      if (!pollToDelete.shortCode) {
        alert('투표 정보를 찾을 수 없습니다.');
        return;
      }
      if (!token) {
        alert('권한이 없습니다.');
        return;
      }

      await deletePoll(pollToDelete.shortCode, token);
      alert('투표가 삭제되었습니다.');
      setDeleteModalOpen(false);
      setPollToDelete(null);
      window.location.reload();
    } catch (error) {
      console.error('Failed to delete poll:', error);
      alert('투표 삭제에 실패했습니다.');
    }
  };

  // 참여한 투표를 "내 목록에서만" 제거
  const handleRemoveParticipatedPoll = (poll) => {
    if (!window.confirm('내 참여 목록에서 이 투표를 제거하시겠습니까?')) return;

    // localStorage에서 제거
    const participatedShortCodes = JSON.parse(
      localStorage.getItem('participatedPolls') || '[]'
    );
    const updatedShortCodes = participatedShortCodes.filter(
      (sc) => sc !== poll.shortCode
    );
    localStorage.setItem(
      'participatedPolls',
      JSON.stringify(updatedShortCodes)
    );

    // 상태에서도 제거
    setParticipatedPolls((prev) =>
      prev.filter((p) => p.shortCode !== poll.shortCode)
    );
  };

  const handleViewResults = (poll) => {
    navigate(`/result/${poll.shortCode}`);
  };

  return (
    <Container>
      {/* 헤더 */}
      <Header>
        <BackButton onClick={() => navigate(-1)}>
          <FiChevronLeft />
        </BackButton>

        <Logo onClick={() => navigate('/main')}>
          OnPoll <TbHandClick />
        </Logo>

        <UserIcon onClick={() => navigate('/mypage')}>
          <BsFillPersonFill />
        </UserIcon>
      </Header>

      {/* 탭 */}
      <TabContainer>
        <Tab
          $active={activeTab === 'created'}
          onClick={() => setActiveTab('created')}
        >
          내가 만든 투표
        </Tab>
        <Tab
          $active={activeTab === 'participated'}
          onClick={() => setActiveTab('participated')}
        >
          참여한 투표
        </Tab>
      </TabContainer>

      {/* 리스트 */}
      {loading ? (
        <div style={{ marginTop: 40, fontSize: 14, color: '#999' }}>
          불러오는 중...
        </div>
      ) : (
        <PollList>
          {activeTab === 'created'
            ? createdPolls.map((poll) => (
              <PollItem key={poll.pollId}>
                <PollInfo>
                  <PollTitle>{poll.title}</PollTitle>
                  <PollMeta>
                    <div>
                      <BsFillPersonFill /> {poll.participantCount || 0}명
                    </div>
                    <div>
                      <BiCalendarAlt />{' '}
                      {new Date(poll.createdAt).toLocaleDateString()} ~{' '}
                      {new Date(poll.deadline).toLocaleDateString()}
                    </div>
                  </PollMeta>
                </PollInfo>
                <ActionButtons>
                  {poll.status === 'ACTIVE' ? (
                    <>
                      <ActionButton
                        variant="primary"
                        onClick={() => handleClose(poll)}
                      >
                        <FiClock /> 종료
                      </ActionButton>
                      <ActionButton
                        variant="secondary"
                        onClick={() => {
                          const tokens = JSON.parse(
                            localStorage.getItem('pollTokens') || '{}'
                          );
                          const token = tokens[poll.pollId];
                          navigate('/edit-vote', {
                            state: { poll, creatorToken: token },
                          });
                        }}
                      >
                        <FiEdit2 /> 수정
                      </ActionButton>
                    </>
                  ) : (
                    <>
                      <ActionButton
                        variant="primary"
                        onClick={() => handleViewResults(poll)}
                      >
                        <FiRotateCw /> 결과
                      </ActionButton>
                      <ActionButton
                        variant="danger"
                        onClick={() => handleDelete(poll)}
                      >
                        <FiTrash2 /> 삭제
                      </ActionButton>
                    </>
                  )}
                </ActionButtons>
              </PollItem>
            ))
            : participatedPolls.map((poll) => (
              <PollItem key={poll.pollId}>
                <PollInfo>
                  <PollTitle>{poll.title}</PollTitle>
                  <PollMeta>
                    <div>
                      <BsFillPersonFill /> {poll.participantCount || 0}명
                    </div>
                    <div>
                      <BiCalendarAlt />{' '}
                      {new Date(poll.createdAt).toLocaleDateString()} ~{' '}
                      {new Date(poll.deadline).toLocaleDateString()}
                    </div>
                  </PollMeta>
                </PollInfo>
                <ActionButtons>
                  <ActionButton
                    variant="primary"
                    onClick={() => handleViewResults(poll)}
                  >
                    <FiRotateCw /> 결과
                  </ActionButton>
                  <ActionButton
                    variant="danger"
                    onClick={() => handleRemoveParticipatedPoll(poll)}
                  >
                    <FiTrash2 /> 삭제
                  </ActionButton>
                </ActionButtons>
              </PollItem>
            ))}
        </PollList>
      )}

      {/* 삭제 모달 (내가 만든 투표용) */}
      {deleteModalOpen && (
        <ModalOverlay onClick={() => setDeleteModalOpen(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalTitle>투표를 삭제하시겠습니까?</ModalTitle>
            <ModalMessage>삭제된 투표는 복구할 수 없습니다.</ModalMessage>
            <ModalButtons>
              <CancelButton onClick={() => setDeleteModalOpen(false)}>
                취소
              </CancelButton>
              <DeleteButton onClick={confirmDelete}>삭제</DeleteButton>
            </ModalButtons>
          </ModalContent>
        </ModalOverlay>
      )}
    </Container>
  );
}

export default MyPage;
