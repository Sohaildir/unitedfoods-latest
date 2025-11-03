import axios from 'axios';
import { BASE_URL } from '../constant/constant.js';

const GetNewArrivalProducts = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/Shop/GetNewArrivalProducts`);
    console.log('✅ New Arrival Products:', response.data);
    return response; // return the full response so caller can access .data
  } catch (error) {
    console.log('❌ Error in Fetching GetNewArrivalProducts API:', error);
    throw error; // rethrow so parent can handle it
  }
};

export { GetNewArrivalProducts };
