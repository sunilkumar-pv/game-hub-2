import axios from 'axios';

export interface FetchResponse<T> {
    count: number;
    results: T[];
}

export default axios.create({
  baseURL: 'https://api.rawg.io/api',
  params: {
    key: '098dcc1bcada4065a4583628b8051466',
  },
});

// Created Free account on RAWG API and got the API key from the link below

// https://rawg.io/@sunildeepa/apikey
// sunildeepa
// Honnavara@11
// sunilkumarpv90@gmail.com
// Find the screenshot of the Account info and API key in desktop 
