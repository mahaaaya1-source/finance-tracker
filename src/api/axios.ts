import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://finance-tracker-2f8df-default-rtdb.firebaseio.com/',
});
