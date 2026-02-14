import axios from "axios";


const instance = axios.create({
    baseURL: 'http://twitter-clone-backend.test/api',
});

export default instance;