import React from 'react';

const UserInfoView = ({ caseId, userDetails, onBack }) => {
  if (!userDetails) return <div>Loading...</div>;

  return (
    <div style={styles.container}>
      <button onClick={onBack} style={styles.backBtn}>← Back</button>
      <h2 style={styles.title}>📁 Case ID: {caseId}</h2>

      {/* Sections like Basic Info, GenAI Insights */}
      {userDetails.sections.map((section, index) => (
        <div key={index} style={styles.section}>
          <h3 style={styles.sectionTitle}>{section.title}</h3>
          <ul style={styles.list}>
            {section.items.map((item, idx) => (
              <li key={idx} style={styles.item}>🟢 {item}</li>
            ))}
          </ul>
        </div>
      ))}

      {/* Flex container for cards */}
      <div style={styles.cardRow}>
        {/* KYC Validator Card */}
        <div style={styles.card}>
          <h3>🧪 KYC Validator</h3>
          <p>PAN vs Aadhaar Name: ✅ Match</p>
          <p>Aadhaar vs Address Proof: ❌ Mismatch</p>
          <p>Bank IFSC vs Account Name: ✅ Verified</p>
          <p><strong>Next Step:</strong> Request re-validation link 🔗</p>
        </div>

        {/* PAN Card Review */}
        <div style={styles.card}>
          <h3>📁 PAN Card Review</h3>
          <p><strong>Status:</strong> ⚠️ Blurry Scan</p>
          <p><strong>AI Confidence:</strong> 70%</p>
          <p><strong>Extracted Name:</strong> Ramesh K</p>
          <p><strong>Form Name:</strong> Ramesh Kumar</p>
          <p><strong>Match Score:</strong> 82%</p>
          <div>
            <button style={styles.button}>📤 Request Re-upload</button>
          </div>
        </div>

        {/* Insight Panel */}
        <div style={styles.card}>
          <h3>🧠 Insight Panel</h3>
          <ul>
            <li>⚠️ Debt-to-income ratio exceeds 55%</li>
            <li>⚠️ Salary Slip lacks seal/logo</li>
            <li>⚠️ Aadhaar address mismatch</li>
          </ul>
          <p><strong>Suggested Action:</strong> Request updated salary slip</p>
          <p><strong>Escalation Triggered:</strong> No address validation</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    fontFamily: 'Segoe UI, sans-serif',
  },
  title: {
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '20px',
    color: '#1a237e',
  },
  backBtn: {
    marginBottom: '16px',
    padding: '8px 16px',
    fontSize: '14px',
    backgroundColor: '#e3f2fd',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  section: {
    marginBottom: '24px',
    background: '#f1f1f1',
    padding: '18px',
    borderRadius: '10px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
  },
  sectionTitle: {
    marginBottom: '10px',
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#0d47a1',
  },
  list: {
    listStyleType: 'none',
    paddingLeft: 0,
  },
  item: {
    marginBottom: '8px',
    fontSize: '15px',
  },
  cardRow: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    background: '#ffffff',
    borderRadius: '10px',
    padding: '18px',
    flex: '1 1 300px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
    minWidth: '280px',
  },
  button: {
    marginTop: '10px',
    padding: '8px 12px',
    fontSize: '14px',
    border: 'none',
    borderRadius: '6px',
    backgroundColor: '#ffeb3b',
    cursor: 'pointer',
  },
};

export default UserInfoView;
