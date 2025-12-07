// src/pages/CreateVotePage.jsx

import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiChevronLeft, FiCalendar } from 'react-icons/fi';
import { TbHandClick } from 'react-icons/tb';
import { BsFillPersonFill } from 'react-icons/bs';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { createPoll, updatePoll } from '../api/polls';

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

const Header = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
  position: relative;
  padding-top: 10px;
`;

const BackButton = styled.button`
  position: absolute;
  left: 0;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #333;
  cursor: pointer;
  padding: 5px;
  display: flex;
  align-items: center;

  &:hover {
    opacity: 0.7;
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1A96FE;
  font-family: 'GangBold', sans-serif;
  font-size: 30px;
  cursor: pointer;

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

const Section = styled.div`
  width: 100%;
  margin-bottom: 30px;
`;

const SectionTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 10px;
`;

const TitleInput = styled.input`
  width: 100%;
  padding: 15px;
  border: 1px solid #E0E0E0;
  border-radius: 10px;
  font-size: 1rem;
  font-family: 'Pretendard', sans-serif;

  &:focus {
    outline: none;
    border-color: #0080FF;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  height: 120px;
  padding: 15px;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  font-size: 1rem;
  font-family: 'Pretendard', sans-serif;
  resize: none;
  outline: none;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);

  &:focus {
    border-color: #1E90FF;
  }
`;

const Description = styled.p`
  font-size: 0.8rem;
  color: #666;
  margin-bottom: 10px;
`;

const DateInputGroup = styled.div`
  display: flex;
  gap: 10px;
`;

const TimeSelect = styled.select`
  flex: 1;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  padding: 10px;
  font-size: 0.9rem;
  color: #333;
  background-color: white;
  outline: none;
  font-family: 'Pretendard', sans-serif;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 10px center;
  background-size: 1em;
  padding-right: 30px;

  &:focus {
    border-color: #1E90FF;
  }
`;

const StyledDatePickerWrapper = styled.div`
  flex: 1;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: white;
  position: relative;

  .react-datepicker-wrapper {
    width: 100%;
  }

  .react-datepicker__input-container input {
    width: 100%;
    border: none;
    font-size: 0.9rem;
    color: #333;
    outline: none;
    font-family: 'Pretendard', sans-serif;
  }

  svg {
    color: #1E90FF;
    position: absolute;
    right: 10px;
    pointer-events: none;
  }
`;

const OptionList = styled.div`
  width: 100%;
  border: 1px solid #e0e0e0;
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
`;

const OptionInput = styled.input`
  width: 100%;
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  margin-bottom: 10px;
  outline: none;
  background-color: ${props => (props.disabled ? '#f9f9f9' : 'white')};

  &:focus {
    border-color: #1E90FF;
  }
`;

const AddOptionButton = styled.button`
  width: 100%;
  padding: 12px;
  background-color: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  color: #1E90FF;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 10px;

  &:hover {
    background-color: #f0f8ff;
  }
`;

const SettingsList = styled.div`
  width: 100%;
`;

const SettingItem = styled.label`
  display: flex;
  align-items: center;
  margin-bottom: 15px;
  cursor: pointer;
  font-size: 1rem;
  color: #333;

  input {
    margin-right: 10px;
    width: 20px;
    height: 20px;
    accent-color: #1E90FF;
    border-radius: 50%;
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  background-color: #1E90FF;
  color: white;
  border: none;
  border-radius: 10px;
  padding: 16px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 10px rgba(30, 144, 255, 0.3);
  margin-top: 20px;

  &:hover {
    background-color: #187bcd;
  }
`;

// 문자열 "true"/"false"가 올 수도 있으니 확실하게 boolean으로 변환
const parseBool = value => {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') return value.toLowerCase() === 'true';
  return false;
};

function CreateVotePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const isEdit = location.pathname === '/edit-vote';
  const pollData = location.state?.poll;
  const creatorToken = location.state?.creatorToken;

  // 마감일/시간
  const [startDate, setStartDate] = useState(() => {
    if (isEdit && pollData?.deadline) {
      return new Date(pollData.deadline);
    }
    return new Date();
  });

  const [timeValue, setTimeValue] = useState(() => {
    if (isEdit && pollData?.deadline) {
      const d = new Date(pollData.deadline);
      const h = d.getHours().toString().padStart(2, '0');
      const m = d.getMinutes().toString().padStart(2, '0');
      return `${h}:${m}`;
    }
    return '00:00';
  });

  // 옵션
  const [options, setOptions] = useState(
    isEdit && pollData?.options
      ? pollData.options.map(opt => opt.text)
      : ['', '', '']
  );

  const [title, setTitle] = useState(
    isEdit && pollData?.title ? pollData.title : ''
  );

  const [description, setDescription] = useState(
    isEdit && pollData?.description ? pollData.description : ''
  );

  const [settings, setSettings] = useState(() => {
    if (isEdit && pollData?.settings) {
      const s = pollData.settings;
      return {
        allowMultipleSelection: parseBool(s.allowMultipleSelection),
        allowOptionAddition: parseBool(s.allowOptionAddition),
      };
    }
    return {
      allowMultipleSelection: false,
      allowOptionAddition: false,
    };
  });

  useEffect(() => {
    console.log('CreateVotePage - isEdit:', isEdit);
    console.log('CreateVotePage - pollData:', pollData);
    console.log('CreateVotePage - pollData.settings:', pollData?.settings);
    console.log('CreateVotePage - current settings state:', settings);
  }, [isEdit, pollData, settings]);

  const handleAddOption = () => {
    setOptions(prev => [...prev, '']);
  };

  const handleOptionChange = (index, value) => {
    setOptions(prev => {
      const newOptions = [...prev];
      newOptions[index] = value;
      return newOptions;
    });
  };

  const handleSettingChange = key => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // 날짜 + 시간 → ISO 문자열
  const buildDeadlineISO = () => {
    const [hStr, mStr] = timeValue.split(':');
    const hours = parseInt(hStr || '0', 10);
    const minutes = parseInt(mStr || '0', 10);

    const d = new Date(startDate);
    d.setHours(hours);
    d.setMinutes(minutes);
    d.setSeconds(0);
    d.setMilliseconds(0);

    return d.toISOString();
  };

  const handleSubmit = async () => {
    const deadlineISO = buildDeadlineISO();

    if (isEdit) {
      try {
        if (!pollData?.shortCode || !creatorToken) {
          alert('투표 정보를 찾을 수 없습니다.');
          return;
        }

        const updateData = {
          title,
          description,
          deadline: deadlineISO,
          options: options
            .filter(opt => opt && opt.trim() !== '')
            .map(text => ({ text: text.trim() })),
          settings: {
            allowMultipleSelection: settings.allowMultipleSelection,
            allowOptionAddition: settings.allowOptionAddition,
          },
        };

        await updatePoll(pollData.shortCode, updateData, creatorToken);
        alert('투표가 수정되었습니다.');
        navigate(`/vote/${pollData.shortCode}`);
      } catch (error) {
        console.error('Failed to update poll:', error);
        alert('투표 수정에 실패했습니다.');
      }
    } else {
      try {
        const newPollData = {
          title,
          description,
          deadline: deadlineISO,
          options: options
            .filter(opt => opt && opt.trim() !== '')
            .map(text => ({ text: text.trim() })),
          settings: {
            allowMultipleSelection: settings.allowMultipleSelection,
            allowOptionAddition: settings.allowOptionAddition,
          },
        };

        const response = await createPoll(newPollData);

        if (response.data && response.data.creatorToken) {
          const tokens = JSON.parse(localStorage.getItem('pollTokens') || '{}');
          tokens[response.data.pollId] = response.data.creatorToken;
          localStorage.setItem('pollTokens', JSON.stringify(tokens));
        }

        navigate('/link', { state: { pollData: response.data } });
      } catch (error) {
        console.error('Failed to create poll:', error);
        alert('투표 생성에 실패했습니다.');
      }
    }
  };

  return (
    <Container>
      <Header>
        <BackButton onClick={() => navigate(-1)}>
          <FiChevronLeft />
        </BackButton>
        <Logo onClick={() => navigate('/main')}>
          OnPoll <TbHandClick style={{ fontSize: '1.2rem', marginLeft: '2px' }} />
        </Logo>
        <UserIcon onClick={() => navigate('/mypage')}>
          <BsFillPersonFill />
        </UserIcon>
      </Header>

      <Section>
        <SectionTitle>투표 제목</SectionTitle>
        <TitleInput
          placeholder="투표 제목을 입력하세요"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
      </Section>

      <Section>
        <SectionTitle>투표 설명</SectionTitle>
        <TextArea
          placeholder="간단한 설명을 입력해주세요"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
      </Section>

      <Section>
        <SectionTitle>투표 마감일</SectionTitle>
        <Description>
          설정된 시점에 투표가 자동으로 비활성화되며, 투표 화면에 게시가 중단됩니다.
        </Description>
        <DateInputGroup>
          <StyledDatePickerWrapper>
            <DatePicker
              selected={startDate}
              onChange={date => date && setStartDate(date)}
              dateFormat="yyyy. MM. dd"
            />
            <FiCalendar />
          </StyledDatePickerWrapper>
          <TimeSelect
            value={timeValue}
            onChange={e => setTimeValue(e.target.value)}
          >
            {Array.from({ length: 24 }, (_, i) => {
              const hour = i.toString().padStart(2, '0');
              return (
                <option key={i} value={`${hour}:00`}>{`${hour} : 00`}</option>
              );
            })}
          </TimeSelect>
        </DateInputGroup>
      </Section>

      <Section>
        <SectionTitle>투표 항목</SectionTitle>
        <OptionList>
          {options.map((option, index) => (
            <OptionInput
              key={index}
              placeholder="항목 입력"
              value={option}
              onChange={e => handleOptionChange(index, e.target.value)}
            />
          ))}

          {/* ✅ 생성 모드에서만 '항목 추가' 버튼 보이게 */}
          {!isEdit && (
            <AddOptionButton onClick={handleAddOption}>
              항목 추가
            </AddOptionButton>
          )}
        </OptionList>
      </Section>

      <Section>
        <SectionTitle>추가 설정</SectionTitle>
        <SettingsList>
          <SettingItem>
            <input
              type="checkbox"
              checked={settings.allowMultipleSelection}
              onChange={() => handleSettingChange('allowMultipleSelection')}
            />
            복수선택
          </SettingItem>
        </SettingsList>
      </Section>

      <SubmitButton onClick={handleSubmit}>
        {isEdit ? '수정완료' : '투표생성 완료'}
      </SubmitButton>
    </Container>
  );
}

export default CreateVotePage;
