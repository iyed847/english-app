
import api from '../lib/axios';

export const analysisService = {
  analyzeText: (text) => api.post('/api/analyze', { text }),
};