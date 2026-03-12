import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FaLock, FaCheckCircle, FaFire, FaTrophy } from 'react-icons/fa';

const DashboardContainer = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  background: white;
  padding: 1.5rem;
  border-radius: 20px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.05);

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
`;

const StatsGroup = styled.div`
  display: flex;
  gap: 2rem;
`;

const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  
  .value {
    font-size: 1.5rem;
    font-weight: 800;
    color: #4a5568;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  .label {
    font-size: 0.8rem;
    color: #718096;
    text-transform: uppercase;
    letter-spacing: 1px;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.5rem;
`;

const DayCard = styled(motion.div)`
  background: white;
  border-radius: 20px;
  padding: 1.5rem;
  box-shadow: 0 4px 15px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  position: relative;
  cursor: pointer;
  border: 2px solid ${props => props.isActive ? '#667eea' : 'transparent'};

  &:hover {
    transform: ${props => props.isLocked ? 'none' : 'translateY(-5px)'};
  }
`;

const DayNumber = styled.div`
  font-size: 0.8rem;
  font-weight: 700;
  color: #a0aec0;
  margin-bottom: 0.5rem;
`;

const AsanaImage = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 1rem;
`;

const AsanaName = styled.div`
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 0.25rem;
`;

const DifficultyBadge = styled.span`
  font-size: 0.7rem;
  padding: 2px 8px;
  border-radius: 10px;
  background: ${props => props.diff === 'Easy' ? '#c6f6d5' : props.diff === 'Moderate' ? '#feebc8' : '#fed7d7'};
  color: ${props => props.diff === 'Easy' ? '#22543d' : props.diff === 'Moderate' ? '#744210' : '#822727'};
`;

const StatusIcon = styled.div`
  position: absolute;
  top: 10px;
  right: 10px;
  font-size: 1.2rem;
  color: #48bb78;
`;

const BadgeList = styled.div`
    display: flex;
    gap: 0.5rem;
    margin-top: 1rem;
`;

const BadgeIcon = styled.div`
    width: 40px;
    height: 40px;
    background: #f7fafc;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ecc94b;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    position: relative;

    &:hover::after {
        content: '${props => props.name}';
        position: absolute;
        bottom: -30px;
        background: #2d3748;
        color: white;
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 0.7rem;
        white-space: nowrap;
        z-index: 10;
    }
`;

const YogaDashboard = ({ onSelectAsana, currentDay }) => {
  const [asanas, setAsanas] = useState([]);
  const [stats, setStats] = useState({ streak: 0, totalCompleted: 0, badges: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      const [asanaRes, statsRes] = await Promise.all([
        axios.get('/api/yoga/30days', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('/api/yoga/stats', { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setAsanas(asanaRes.data);
      setStats(statsRes.data);
    } catch (err) {
      console.error("Error fetching yoga data", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return null;

  return (
    <DashboardContainer>
      <Header>
        <div>
          <h1 style={{ color: '#2d3748', marginBottom: '0.25rem' }}>30-Day Yoga Challenge</h1>
          <p style={{ color: '#718096' }}>Progress through daily asanas to build your practice.</p>
        </div>
        <StatsGroup>
          <StatItem>
            <div className="value"><FaFire style={{ color: '#f56565' }} /> {stats.streak}</div>
            <div className="label">Streak</div>
          </StatItem>
          <StatItem>
            <div className="value"><FaCheckCircle style={{ color: '#48bb78' }} /> {stats.totalCompleted}</div>
            <div className="label">Total</div>
          </StatItem>
          <StatItem>
            <BadgeList>
              {stats.badges.map(badge => (
                <BadgeIcon key={badge.id} name={badge.name}>
                  <FaTrophy />
                </BadgeIcon>
              ))}
            </BadgeList>
          </StatItem>
        </StatsGroup>
      </Header>

      <Grid>
        {asanas.map(asana => (
          <DayCard
            key={asana.asanaId}
            isActive={asana.dayNumber === currentDay}
            onClick={() => onSelectAsana(asana)}
            whileHover={{ scale: 1.02 }}
          >
            <StatusIcon>
              {asana.isCompleted ? <FaCheckCircle /> : null}
            </StatusIcon>
            <DayNumber>DAY {asana.dayNumber}</DayNumber>
            <AsanaImage
              src={asana.imageUrl || "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80"}
              alt={asana.name}
            />
            <AsanaName>{asana.name}</AsanaName>
            <DifficultyBadge diff={asana.difficulty}>{asana.difficulty}</DifficultyBadge>
          </DayCard>
        ))}
      </Grid>
    </DashboardContainer>
  );
};

export default YogaDashboard;
