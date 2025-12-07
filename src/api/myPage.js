import axiosInstance from './axiosInstance';

// Fetch polls created by the user
export const getCreatedPolls = async (data) => {
    try {
        // Using POST as per Swagger documentation
        const response = await axiosInstance.post('/api/v1/my/created-polls', data);
        return response.data;
    } catch (error) {
        console.error('Error fetching created polls:', error);
        throw error;
    }
};

// Fetch polls participated by the user
export const getParticipatedPolls = async (data) => {
    try {
        // Using POST as per Swagger documentation
        const response = await axiosInstance.post('/api/v1/my/participated-polls', data);
        return response.data;
    } catch (error) {
        console.error('Error fetching participated polls:', error);
        throw error;
    }
};
