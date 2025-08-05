const { OpenAI } = require('openai');

// Use Groq base URL
const openai = new OpenAI({
  
  apiKey: " ",
  baseURL: 'https://api.groq.com/openai/v1',
});

exports.generateInsights = async (req, res) => {
  try {
    const { caseData } = req.body;

    const prompt = `Generate 3 smart insights in bullet points for the following loan case:\nCase ID: ${caseData.id}\nRisk Score: ${caseData.riskScore}\nStage: ${caseData.stage}\nNote: ${caseData.note}\nStatus: ${caseData.status}`;

    const completion = await openai.chat.completions.create({
      model: 'llama3-70b-8192', // Groq-supported model
      messages: [{ role: 'user', content: prompt }],
    });

    const response = completion.choices[0].message.content.trim();
    const insights = response
      .split('\n')
      .filter((line) => line.trim() !== '')
      .map((line) => line.replace(/^[-•*]\s*/, ''));

      console.log('Incoming caseData:', caseData);
console.log('Generated insights:', insights);
    res.json({ insights });
  } catch (err) {
    console.error('Error generating insights:', err.message);
    res.status(500).json({ error: 'Failed to generate insights' });
  }
};

