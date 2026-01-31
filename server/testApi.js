const axios = require('axios');

const testApi = async () => {
    try {
        // 1. Login
        console.log('Logging in...');
        const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'admin@example.com',
            password: 'adminpassword123'
        });

        const token = loginRes.data.token;
        console.log('Login successful, token received.');

        // 2. Get Messages
        console.log('Fetching messages...');
        const msgRes = await axios.get('http://localhost:5000/api/messages', {
            headers: { Authorization: `Bearer ${token}` }
        });

        console.log('Messages fetched successfully:');
        console.log(JSON.stringify(msgRes.data, null, 2));

    } catch (error) {
        if (error.response) {
            console.error('API Error:', error.response.status, error.response.data);
        } else {
            console.error('Network/Script Error:', error.message);
        }
    }
};

testApi();
