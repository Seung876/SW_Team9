import React from 'react';
import styled from 'styled-components';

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
  background-color: white;
  padding: 40px;
  border-radius: 20px;
  width: 90%;
  max-width: 400px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
`;

const Message = styled.p`
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 30px;
  font-family: 'Pretendard', sans-serif;
`;

const ConfirmButton = styled.button`
  background-color: #1E90FF;
  color: white;
  border: none;
  border-radius: 10px;
  padding: 12px 40px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  font-family: 'Pretendard', sans-serif;

  &:hover {
    background-color: #187bcd;
  }
`;

function Modal({ isOpen, message, onClose }) {
  if (!isOpen) return null;

  return (
    <Overlay onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <Message>{message}</Message>
        <ConfirmButton onClick={onClose}>확인</ConfirmButton>
      </ModalContainer>
    </Overlay>
  );
}

export default Modal;
