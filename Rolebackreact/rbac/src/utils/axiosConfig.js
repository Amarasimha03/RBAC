import axios from 'axios';

const instance = axios.create({
    baseURL: 'http://localhost:8080',
});

// Add an interceptor to include the Basic Auth header in every request
instance.interceptors.request.use(
    (config) => {
        const auth = localStorage.getItem('auth');
        // Only add Authorization header if it's not already set
        if (auth && !config.headers.Authorization) {
            config.headers.Authorization = `Basic ${auth}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default instance;
