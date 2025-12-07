import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate, useParams } from 'react-router-dom';
import { FiChevronLeft } from 'react-icons/fi';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { getPollResults } from '../api/polls';

const Container = styled.div`
  width: 393px;
  min-height: 100vh;
  margin: 0 auto;
  background-color: #ffffff;
  font-family: 'Pretendard', sans-serif;
  display: flex;
  flex-direction: column;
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
  margin-bottom: 30px;
  position: relative;
`;

const BackButton = styled.button`
  position: absolute;
  left: 0;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #333;
  display: flex;
  align-items: center;
`;

const Title = styled.h1`
  font-size: 1.2rem;
  font-weight: 700;
  color: #333;
`;

const PollTitle = styled.h2`
  font-size: 1.4rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 20px;
`;

const DescriptionBox = styled.div`
  width: 100%;
  background-color: white;
  border: 1px solid #e0e0e0;
  border-radius: 15px;
  padding: 20px;
  margin-bottom: 30px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.03);
`;

const DescriptionText = styled.p`
  font-size: 0.95rem;
  color: #555;
  line-height: 1.5;
  margin: 0;
`;

const ResultSection = styled.div`
  width: 100%;
  margin-bottom: 40px;
`;

const ResultItem = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 15px;
  width: 100%;
`;

const ItemLabel = styled.div`
  width: 60px;
  font-size: 0.95rem;
  font-weight: 600;
  color: #333;
`;

const BarContainer = styled.div`
  flex: 1;
  height: 30px;
  background-color: #F8F9FA;
  border-radius: 5px;
  margin: 0 15px;
  position: relative;
  overflow: hidden;
`;

const BarFill = styled.div`
  height: 100%;
  background-color: ${props => props.color};
  width: ${props => props.percentage}%;
  border-radius: 5px;
`;

const Percentage = styled.div`
  width: 40px;
  text-align: right;
  font-size: 0.9rem;
  color: #333;
  font-weight: 500;
`;

const ChartSection = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 30px;
`;

const ParticipantCount = styled.div`
  text-align: center;
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
  margin-top: 20px;

  span {
    color: #1E90FF;
  }
`;

const COLORS = ['#4A90E2', '#F5A623', '#7ED321', '#BD10E0', '#50E3C2'];

function ResultPage() {
  const navigate = useNavigate();
  const { shortCode } = useParams();
  const [pollData, setPollData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      if (!shortCode) return;
      try {
        setLoading(true);
        const response = await getPollResults(shortCode);
        console.log('Poll results:', response.data);

        // Transform API data to match component structure
        const transformedData = {
          title: response.data.title,
          description: response.data.description,
          totalParticipants: response.data.totalParticipants || response.data.participantCount || 0,
          options: response.data.options.map((opt, index) => ({
            name: opt.text,
            votes: opt.voteCount || 0,
            color: COLORS[index % COLORS.length]
          }))
        };

        setPollData(transformedData);
      } catch (error) {
        console.error('Failed to fetch poll results:', error);
        alert('투표 결과를 불러오는데 실패했습니다.');
        navigate(-1);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [shortCode, navigate]);

  if (loading) {
    return (
      <Container>
        <Header>
          <BackButton onClick={() => navigate(-1)}>
            <FiChevronLeft />
          </BackButton>
          <Title>투표 결과</Title>
        </Header>
        <div style={{ textAlign: 'center', marginTop: '50px' }}>로딩 중...</div>
      </Container>
    );
  }

  if (!pollData) {
    return (
      <Container>
        <Header>
          <BackButton onClick={() => navigate(-1)}>
            <FiChevronLeft />
          </BackButton>
          <Title>투표 결과</Title>
        </Header>
        <div style={{ textAlign: 'center', marginTop: '50px' }}>투표를 찾을 수 없습니다.</div>
      </Container>
    );
  }

  const dataForChart = pollData.options.map(opt => ({
    name: opt.name,
    value: opt.votes
  }));

  const totalVotes = pollData.options.reduce((sum, opt) => sum + opt.votes, 0);

  return (
    <Container>
      <Header>
        <BackButton onClick={() => navigate(-1)}>
          <FiChevronLeft />
        </BackButton>
        <Title>투표 결과</Title>
      </Header>

      <PollTitle>{pollData.title}</PollTitle>

      <DescriptionBox>
        <DescriptionText>
          {pollData.description}
        </DescriptionText>
      </DescriptionBox>

      <ResultSection>
        {pollData.options.map((option, index) => (
          <ResultItem key={index}>
            <ItemLabel>{option.name}</ItemLabel>
            <BarContainer>
              <BarFill
                color={option.color}
                percentage={totalVotes > 0 ? (option.votes / totalVotes) * 100 : 0}
              />
            </BarContainer>
            <Percentage>{totalVotes > 0 ? Math.round((option.votes / totalVotes) * 100) : 0}%</Percentage>
          </ResultItem>
        ))}
      </ResultSection>

      <ChartSection>
        <PieChart width={300} height={300}>
          <Pie
            data={dataForChart}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {dataForChart.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={pollData.options[index].color} />
            ))}
          </Pie>
          <Tooltip />
          <Legend layout="vertical" verticalAlign="middle" align="right" />
        </PieChart>
      </ChartSection>

      <ParticipantCount>
        총 참여자 : <span>{pollData.totalParticipants}명</span>
      </ParticipantCount>

    </Container>
  );
}

export default ResultPage;
