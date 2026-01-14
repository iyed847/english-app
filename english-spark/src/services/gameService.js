const API_BASE_URL = 'http://localhost:9090/api';


export const gameService = {
  // Hangman API
  startHangman: async (userId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/games/hangman/start/${userId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to start game: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error starting game:', error);
      throw error;
    }
  },

  getCurrentHangmanGame: async (userId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/games/hangman/current/${userId}`);
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to get current game: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error getting current game:', error);
      throw error;
    }
  },

  makeHangmanGuess: async (gameId, userId, letter) => {
    try {
      const response = await fetch(`${API_BASE_URL}/games/hangman/guess/${gameId}/${userId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ letter: letter.toUpperCase() }),
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to make guess: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error making guess:', error);
      throw error;
    }
  },



  // Game stats
  getUserGameStats: async (userId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/games/stats/${userId}`);
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to get game stats: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error getting game stats:', error);
      throw error;
    }
  },

  getUserSessions: async (userId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/games/sessions/${userId}`);
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to get user sessions: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error getting user sessions:', error);
      throw error;
    }
  },

  // Crossword API
  getCrosswordPuzzle: async (difficulty) => {
    try {
      const response = await fetch(`${API_BASE_URL}/games/crossword/puzzle/${difficulty}`);
      
      if (!response.ok) {
        throw new Error(`Failed to get crossword puzzle: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error getting crossword puzzle:', error);
      throw error;
    }
  }
};