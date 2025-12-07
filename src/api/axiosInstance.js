import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: 'https://dev.z0.co.kr',
    headers: {
        'Content-Type': 'application/json',
    },
});

export default axiosInstance;
