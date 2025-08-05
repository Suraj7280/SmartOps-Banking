import React, { useState } from 'react';

const DashboardView = ({ cases, onCaseClick }) => {
  const [selectedStage, setSelectedStage] = useState('');
  const [searchText, setSearchText] = useState('');
  const [riskRange, setRiskRange] = useState('');

  const filterCases = () => {
    return cases.filter((item) => {
      const matchStage = selectedStage ? item.stage === selectedStage : true;
      const matchSearch =
        item.id.toLowerCase().includes(searchText.toLowerCase()) ||
        item.note.toLowerCase().includes(searchText.toLowerCase());

      const matchRisk = (() => {
        if (!riskRange) return true;
        const [min, max] = riskRange.split('-').map(Number);
        return item.riskScore >= min && item.riskScore <= max;
      })();

      return matchStage && matchSearch && matchRisk;
    });
  };

  return (
    <>
      <div className="filters" style={styles.filters}>
        <select
          style={styles.input}
          value={selectedStage}
          onChange={(e) => setSelectedStage(e.target.value)}
        >
          <option value="">All Stages</option>
          <option value="Underwriting">Underwriting</option>
          <option value="Disbursement">Disbursement</option>
          <option value="Repayment">Repayment</option>
        </select>

        <input
          type="text"
          placeholder="Risk Score Range (e.g., 40-70)"
          style={styles.input}
          value={riskRange}
          onChange={(e) => setRiskRange(e.target.value)}
        />

        <input
          type="text"
          placeholder="Search by ID or Note"
          style={styles.input}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      <div className="case-list" style={styles.caseList}>
        {filterCases().length === 0 ? (
          <div style={styles.noResults}>No matching cases found.</div>
        ) : (
          filterCases().map((item) => (
            <div
              key={item.id}
              className="case-item"
              style={styles.caseItem}
              onClick={() => onCaseClick(item.id)}
            >
              <div>
                <strong>{item.id}</strong> • <span style={{ color: '#007bff' }}>{item.status}</span>
                <div style={{ fontSize: '14px', color: '#555' }}>{item.note}</div>
              </div>
              <div style={styles.meta}>
                <div>Risk Score: <strong>{item.riskScore}</strong></div>
                <div style={{ fontSize: '14px', color: '#888' }}>Stage: {item.stage}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
};

const styles = {
  filters: {
    display: 'flex',
    gap: '15px',
    marginBottom: '25px',
    flexWrap: 'wrap'
  },
  input: {
    padding: '10px 16px',
    border: '1px solid #d0d7de',
    borderRadius: '8px',
    fontSize: '15px',
    background: '#f9f9f9',
    minWidth: '220px'
  },
  caseList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px'
  },
  caseItem: {
    background: '#ffffff',
    padding: '16px 20px',
    borderRadius: '12px',
    boxShadow: '0 3px 10px rgba(0,0,0,0.07)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    fontSize: '16px',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    borderLeft: '5px solid #4e73df'
  },
  meta: {
    textAlign: 'right',
    lineHeight: '1.5'
  },
  noResults: {
    padding: '20px',
    textAlign: 'center',
    fontStyle: 'italic',
    color: '#999'
  }
};

export default DashboardView;
