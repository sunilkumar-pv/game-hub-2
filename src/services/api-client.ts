import axios, { AxiosRequestConfig } from 'axios';

export interface FetchResponse<T> {
    count: number;
    next: string | null;
    results: T[];
}

const axiosInstance = axios.create({
  baseURL: 'https://api.rawg.io/api',
  params: {
    key: '098dcc1bcada4065a4583628b8051466',
  },
});

class APICleint<T> {
  endpoint: string;

  constructor(endpoint: string){
    this.endpoint = endpoint;
  }

  getAll(config?: AxiosRequestConfig){
    return axiosInstance
    .get<FetchResponse<T>>(this.endpoint, config)
    .then(res => res.data);
  }
}

export default APICleint;

// Created Free account on RAWG API and got the API key from the link below

// https://rawg.io/@sunildeepa/apikey
// sunildeepa
// Honnavara@11
// sunilkumarpv90@gmail.com
// Find the screenshot of the Account info and API key in desktop 
