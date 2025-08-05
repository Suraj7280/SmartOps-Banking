import React, { useState } from 'react';
import DashboardView from './components/DashboardView';
import UserInfoView from './components/UserInfoView';
import casesData from './data/cases.json';
import userDetails from './data/userDetails.json';
import { fetchGenAIInsights } from './services/genaiService';

function App() {
  const [selectedCaseId, setSelectedCaseId] = useState(null);
  const [userData, setUserData] = useState(null);

  const handleCaseClick = async (caseId) => {
    setSelectedCaseId(caseId);
    const baseDetails = userDetails[caseId];
    const caseData = casesData.find((item) => item.id === caseId);

    try {
      const aiInsights = await fetchGenAIInsights(caseData);
      const updatedSections = baseDetails.sections.map((section) => {
        if (section.title.includes('SmartOps')) {
          return { ...section, items: aiInsights };
        }
        return section;
      });
      setUserData({ ...baseDetails, sections: updatedSections });
    } catch {
      setUserData(baseDetails);
    }
  };

  const handleBack = () => {
    setSelectedCaseId(null);
    setUserData(null);
  };

  return (
    <div>
      <header style={styles.header}>📊 SmartOps Case Dashboard</header>
      <div className="container" style={styles.container}>
        {!selectedCaseId ? (
          <DashboardView cases={casesData} onCaseClick={handleCaseClick} />
        ) : (
          <UserInfoView caseId={selectedCaseId} userDetails={userData} onBack={handleBack} />
        )}
      </div>
    </div>
  );
}

const styles = {
  header: {
    padding: '24px',
    background: '#1a237e',
    color: 'white',
    textAlign: 'center',
    fontSize: '26px',
    fontWeight: 'bold',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
  },
  container: {
    padding: '30px 20px',
    maxWidth: '1200px',
    margin: 'auto',
  },
};

export default App;
