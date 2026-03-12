import React from 'react';
import styled from 'styled-components';
import YogaGuide from '../components/Yoga/YogaGuide';

const PageContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: #f7fafc;
`;

const Content = styled.main`
  flex: 1;
  padding: 2rem;
  margin-left: 250px; // Accommodate fixed sidebar
  
  @media (max-width: 768px) {
    margin-left: 0;
    padding: 1rem;
    padding-bottom: 5rem; // Bottom nav spacing
  }
`;

const YogaPage = () => {
  return (
    <YogaGuide />
  );
};

export default YogaPage;
