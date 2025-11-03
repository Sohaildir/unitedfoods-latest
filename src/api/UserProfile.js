
// import axios from 'axios';
// import { BASE_URL, UserProfile } from '../constant/constant';

// export const registerNewUser = async (userData) => {
//   const url = `${BASE_URL}/${UserProfile}/AppRegisterNewUser`;
//   console.log('🌐 [API CALL] POST:', url);
//   console.log('📦 [API PAYLOAD]:', userData);

//   try {
//     const response = await axios.post(url, userData, {
//       headers: { 'Content-Type': 'application/json' },
//       timeout: 100000,
//     });

//     console.log('✅ [API SUCCESS] Status:', response.status);
//     console.log('✅ [API SUCCESS] Data:', response.data);

//     // ✅ Return the full axios response object (not just data)
//     return response;
//   } catch (error) {
//     if (error.response) {
//       console.error('❌ [API ERROR RESPONSE]');
//       console.error('Status:', error.response.status);
//       console.error('Data:', JSON.stringify(error.response.data, null, 2));
//     } else if (error.request) {
//       console.error('❌ [API NO RESPONSE] No response received from server');
//     } else {
//       console.error('❌ [API SETUP ERROR] Something went wrong:', error.message);
//     }
//     throw error;
//   }
// };



import axios from 'axios';
import { BASE_URL, UserProfile } from '../constant/constant';

// ✅ Registration API
export const registerNewUser = async (userData) => {
  const url = `${BASE_URL}/${UserProfile}/AppRegisterNewUser`;
  console.log('🌐 [API CALL] POST:', url);
  console.log('📦 [API PAYLOAD]:', userData);

  try {
    const response = await axios.post(url, userData, {
      headers: { 'Content-Type': 'application/json' },
      timeout: 100000,
    });

    console.log('✅ [API SUCCESS] Status:', response.status);
    console.log('✅ [API SUCCESS] Data:', response.data);
    return response;
  } catch (error) {
    if (error.response) {
      console.error('❌ [API ERROR RESPONSE]');
      console.error('Status:', error.response.status);
      console.error('Data:', JSON.stringify(error.response.data, null, 2));
    } else if (error.request) {
      console.error('❌ [API NO RESPONSE] No response received from server');
    } else {
      console.error('❌ [API SETUP ERROR] Something went wrong:', error.message);
    }
    throw error;
  }
};

// ✅ Login API
export const loginUser = async (email, password) => {
  const url = `${BASE_URL}/UserProfile/UserLogin`;
  console.log('🌐 [LOGIN API CALL] GET:', url);

  try {
    const response = await axios.get(url, {
      params: {
        userEmail: email,
        password: password,
      },
      timeout: 10000,
    });

    console.log('✅ [LOGIN SUCCESS] Status:', response.status);
    console.log('✅ [LOGIN SUCCESS] Data:', response.data);
    return response;
  } catch (error) {
    if (error.response) {
      console.error('❌ [LOGIN ERROR RESPONSE]');
      console.error('Status:', error.response.status);
      console.error('Data:', JSON.stringify(error.response.data, null, 2));
    } else if (error.request) {
      console.error('❌ [LOGIN NO RESPONSE] No response received from server');
    } else {
      console.error('❌ [LOGIN SETUP ERROR] Something went wrong:', error.message);
    }
    throw error;
  }
};


