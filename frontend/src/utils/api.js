const API_URL = 'http://localhost:8000';

export const submitCheckIn = async (data) => {
  const response = await fetch(`${API_URL}/api/checkin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return response.json();
};

export const getInsights = async () => {
  const response = await fetch(`${API_URL}/api/insights`);
  return response.json();
};
