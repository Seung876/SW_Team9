import axiosInstance from './axiosInstance';

export const createPoll = async (pollData) => {
    try {
        const response = await axiosInstance.post('/api/v1/polls', pollData);
        return response.data;
    } catch (error) {
        console.error('Error creating poll:', error);
        throw error;
    }
};

export const getPolls = async (page = 0, size = 20, sort = 'latest', status = 'ACTIVE') => {
    try {
        const response = await axiosInstance.get('/api/v1/polls', {
            params: { page, size, sort, status }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching polls:', error);
        throw error;
    }
};

export const getPollByShortCode = async (shortCode) => {
    try {
        const response = await axiosInstance.get(`/api/v1/polls/${shortCode}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching poll details:', error);
        throw error;
    }
};

export const deletePoll = async (shortCode, creatorToken) => {
    try {
        const response = await axiosInstance.delete(`/api/v1/polls/${shortCode}`, {
            headers: { 'X-Creator-Token': creatorToken }
        });
        return response.data;
    } catch (error) {
        console.error('Error deleting poll:', error);
        throw error;
    }
};

export const updatePoll = async (shortCode, pollData, creatorToken) => {
    try {
        console.log('updatePoll API called with:', { shortCode, pollData, creatorToken });

        const response = await axiosInstance.put(`/api/v1/polls/${shortCode}`, pollData, {
            headers: {
                'X-Creator-Token': creatorToken
            }
        });

        console.log('updatePoll API response:', response.data);
        return response.data;
    } catch (error) {
        console.error('updatePoll API error:', error);
        console.error('Error response:', error.response?.data);
        console.error('Error status:', error.response?.status);
        throw error;
    }
};

export const closePoll = async (shortCode, creatorToken) => {
    try {
        const response = await axiosInstance.post(`/api/v1/polls/${shortCode}/close`, {}, {
            headers: { 'X-Creator-Token': creatorToken }
        });
        return response.data;
    } catch (error) {
        console.error('Error closing poll:', error);
        throw error;
    }
};

export const addOption = async (shortCode, optionText) => {
    try {
        const response = await axiosInstance.post(`/api/v1/polls/${shortCode}/options`, { text: optionText });
        return response.data;
    } catch (error) {
        console.error('Error adding option:', error);
        throw error;
    }
};

export const searchPolls = async (keyword, page = 0, size = 20) => {
    try {
        const response = await axiosInstance.get('/api/v1/polls/search', {
            params: { keyword, page, size }
        });
        return response.data;
    } catch (error) {
        console.error('Error searching polls:', error);
        throw error;
    }
};

export const submitVote = async (shortCode, optionIds) => {
    try {
        console.log('submitVote called with:', { shortCode, optionIds });
        const payload = { optionIds: optionIds };
        console.log('Sending payload:', payload);

        const response = await axiosInstance.post(`/api/v1/polls/${shortCode}/votes`, payload);
        console.log('Vote submitted successfully:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error submitting vote:', error);
        console.error('Error response:', error.response?.data);
        console.error('Error status:', error.response?.status);
        throw error;
    }
};

export const getPollResults = async (shortCode) => {
    try {
        const response = await axiosInstance.get(`/api/v1/polls/${shortCode}/results`);
        return response.data;
    } catch (error) {
        console.error('Error fetching poll results:', error);
        throw error;
    }
};

export const checkVoteStatus = async (shortCode) => {
    try {
        const response = await axiosInstance.get(`/api/v1/polls/${shortCode}/vote-status`);
        return response.data;
    } catch (error) {
        console.error('Error checking vote status:', error);
        throw error;
    }
};
