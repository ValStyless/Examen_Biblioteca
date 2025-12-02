import axios from "axios";

export const bibliotecaApi = axios.create({
    baseURL: 'http://192.168.1.45:3001/api/dsm44',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }
});