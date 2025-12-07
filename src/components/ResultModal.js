import React from 'react';
import styled from 'styled-components';
import { FiCheck, FiUser } from 'react-icons/fi';

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContainer = styled.div`
  width: 90%;
  max-width: 380px;
  background-color: white;
  border-radius: 20px;
  padding: 25px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
  position: relative;
`;

const OptionItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px;
  border: 1px solid ${props => props.isWinner ? '#1E90FF' : '#E0E0E0'};
  border-radius: 10px;
  margin-bottom: 10px;
  background-color: ${props => props.isWinner ? '#1E90FF' : 'white'};
  color: ${props => props.isWinner ? 'white' : '#333'};
  font-weight: ${props => props.isWinner ? '600' : '400'};
`;

const OptionText = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const VoteCount = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 0.9rem;
  color: ${props => props.isWinner ? 'white' : '#666'};
`;

const VoteAgainButton = styled.button`
  width: 100%;
  padding: 15px;
  margin-top: 10px;
  background-color: white;
  border: 1px solid #E0E0E0;
  border-radius: 10px;
  color: #1E90FF;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    background-color: #F8F9FA;
  }
`;

const ParticipantCount = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 15px;
  font-size: 0.8rem;
  color: #666;
`;

function ResultModal({ isOpen, onClose, poll }) {
  if (!isOpen || !poll) return null;

  // Calculate total votes and find max vote count for winner highlighting
  const totalVotes = poll.options.reduce((acc, option) => acc + (option.voteCount || 0), 0);
  const maxVotes = Math.max(...poll.options.map(o => o.voteCount || 0));

  return (
    <Overlay onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <h3 style={{ marginBottom: '20px', textAlign: 'center' }}>{poll.title}</h3>
        {poll.options.map((option) => {
          const isWinner = (option.voteCount || 0) === maxVotes && (option.voteCount || 0) > 0;
          return (
            <OptionItem key={option.optionId} isWinner={isWinner}>
              <OptionText>
                {isWinner && <FiCheck />}
                {option.text}
              </OptionText>
              <VoteCount isWinner={isWinner}>
                <FiUser /> {option.voteCount || 0}
              </VoteCount>
            </OptionItem>
          );
        })}

        <ParticipantCount>
          <FiUser /> {poll.participantCount || totalVotes}명 참여
        </ParticipantCount>
      </ModalContainer>
    </Overlay>
  );
}

export default ResultModal;
