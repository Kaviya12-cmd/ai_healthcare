const axios = require('axios');

class Mem0Service {
    constructor() {
        this.apiKey = process.env.MEM0_API_KEY;
        this.baseUrl = 'https://api.mem0.ai/v1';
    }

    async addMemory(userId, messages) {
        try {
            const response = await axios.post(`${this.baseUrl}/memories/`, {
                messages: messages,
                user_id: userId,
                version: "v2"
            }, {
                headers: {
                    'Authorization': `Token ${this.apiKey}`,
                    'Content-Type': 'application/json'
                }
            });
            return response.data;
        } catch (error) {
            console.error('Mem0 Add Memory Error:', error.response ? error.response.data : error.message);
            return null;
        }
    }

    async getMemories(userId) {
        try {
            const response = await axios.get(`${this.baseUrl}/memories/`, {
                params: {
                    user_id: userId,
                    version: "v2"
                },
                headers: {
                    'Authorization': `Token ${this.apiKey}`,
                    'Content-Type': 'application/json'
                }
            });
            return response.data;
        } catch (error) {
            console.error('Mem0 Get Memories Error:', error.response ? error.response.data : error.message);
            return [];
        }
    }

    async searchMemories(userId, query) {
        try {
            const response = await axios.post(`${this.baseUrl}/search/`, {
                query: query,
                user_id: userId,
                version: "v2"
            }, {
                headers: {
                    'Authorization': `Token ${this.apiKey}`,
                    'Content-Type': 'application/json'
                }
            });
            return response.data;
        } catch (error) {
            console.error('Mem0 Search Memories Error:', error.response ? error.response.data : error.message);
            return [];
        }
    }
}

module.exports = new Mem0Service();
