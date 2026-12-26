import axios from 'axios';
export const api=axios.create({baseURL:'https://ecommerce.routemisr.com/api/v1',timeout:18000});
export const auth=(token:string)=>({headers:{token}});
export const statusOf=(error:unknown)=>axios.isAxiosError(error)?error.response?.status:undefined;
export function errorMessage(error:unknown):string {
 if(axios.isAxiosError(error)){
  const message=error.response?.data?.message;
  if(typeof message==='string')return message;
  if(!error.response)return 'Connection failed. Check your internet and try again.';
  return 'Request failed ('+error.response.status+'). Please try again.';
 }
 return error instanceof Error?error.message:'Something went wrong. Please try again.';
}
