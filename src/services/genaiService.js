import axios from 'axios';

export const fetchGenAIInsights = async (caseData) => {
  try {
    console.log('📤 Sending case data to backend:', caseData);
    const response = await axios.post('http://localhost:5000/api/insights', { caseData });
console.log('📥 Received response:', response);
    if (response.data && response.data.insights) {
      console.log('✅ GenAI Insights fetched:', response.data.insights);
      return response.data.insights;
    } else {
      console.warn('⚠️ No insights found in response:', response.data);
      return [];
    }

  } catch (error) {
    console.error('❌ Failed to fetch GenAI insights:', error.message);
    return [];
  }
};
