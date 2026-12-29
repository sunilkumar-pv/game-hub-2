import { AxiosRequestConfig, CanceledError } from "axios";
import { useState, useEffect } from "react";
import apiClient from "../services/api-client";
 
 
interface FetchResponse<T> {
    count: number;
    results: T[];
}

const useData = <T>(endpoint: string, requestConfig?: AxiosRequestConfig, deps?: any[]) => {
  const [data, setData] = useState<T[]>([]);   
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
    
  useEffect(() => {
    const controller = new AbortController();

    setIsLoading(true);
    apiClient.get<FetchResponse<T>>(endpoint, { signal: controller.signal, ...requestConfig })
      .then(response => {
        setData(response.data.results);
        setIsLoading(false);
      })
      .catch(error => { 
        if(error instanceof CanceledError) return; // Ignore the error if it's due to request cancellation
        setError(error.message || 'Failed to fetch games');
        setIsLoading(false);
      });

      return () => controller.abort(); // Cleanup function to abort the request if the component unmounts
   }, deps ? [...deps] : []);

   return { data, error, isLoading };
};

export default useData;