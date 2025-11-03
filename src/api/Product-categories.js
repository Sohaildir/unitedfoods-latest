import axios from 'axios';
import { BASE_URL } from '../constant/constant.js';

const GetAllCategories = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/Shop/GetAllCategories`);
    console.log('✅ Sohail data:', response.data);
    return response; // 👈 return response here
  } catch (error) {
    console.log('❌ Error in Fetching GetAllCategories API:', error);
    throw error; // 👈 rethrow so handleViewAll can catch it
  }
};

export { GetAllCategories };
