import axios from 'axios';
export const api = axios.create({baseURL:'https://dummyjson.com',timeout:12000});
export function errorMessage(error:unknown):string {
 if(axios.isAxiosError(error)) return error.response ? `Server error (${error.response.status}). Please try again.` : 'Unable to connect. Check your internet and try again.';
 return 'Something went wrong. Please try again.';
}
