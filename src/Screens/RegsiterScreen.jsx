

// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   StatusBar,
//   Platform,
//   Dimensions,
//   ScrollView,
//   Animated,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import UnitedFoodHeader from '../Assets/Images/unitedFoodHeader.svg';
// import StoreFront from '../Assets/Images/Storefront.svg';
// import Tag from '../Assets/Images/Tag.svg';
// import MapPinLine from '../Assets/Images/MapPinLine.svg';
// import Envelope from '../Assets/Images/Envelope.svg';
// import Mobile from '../Assets/Images/mobile.svg';
// import LockSimple from '../Assets/Images/LockSimple.svg';
// import EyeClose from '../Assets/Images/EyeClosed.svg';
// import Arrow from '../Assets/Images/Arrow.svg';
// import CaretUp from '../Assets/Images/CaretUp.svg';
// import { font } from '../Assets/fonts';
// import { registerNewUser } from '../api/UserProfile';

// const RegisterScreen = ({ navigation }) => {
//   const [focusedInput, setFocusedInput] = useState(null);
//   const [dimensions, setDimensions] = useState(Dimensions.get('window'));
//   const [loading, setLoading] = useState(false);
//   const [successMessage, setSuccessMessage] = useState('');
//   const fadeAnim = new Animated.Value(0);

//   // Form states
//   const [shopName, setShopName] = useState('');
//   const [shopType, setShopType] = useState('');
//   const [shopAddress, setShopAddress] = useState('');
//   const [email, setEmail] = useState('');
//   const [phone, setPhone] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   // Validation errors
//   const [errors, setErrors] = useState({});

//   const { width: screenWidth } = dimensions;
//   const isTablet = screenWidth >= 768;

//   useEffect(() => {
//     const subscription = Dimensions.addEventListener('change', ({ window }) => {
//       setDimensions(window);
//     });
//     return () => subscription?.remove();
//   }, []);

//   const handleFocus = (inputName) => setFocusedInput(inputName);
//   const handleBlur = () => setFocusedInput(null);

//   const getInputStyle = (inputName) => {
//     const base = isTablet ? tabletStyles : styles;
//     return [
//       base.inputWrapper,
//       focusedInput === inputName && base.inputWrapperFocused,
//       errors[inputName] && { borderColor: 'red', borderWidth: 1.5 },
//     ];
//   };

//   const currentStyles = isTablet ? tabletStyles : styles;

//   const validateForm = () => {
//     const newErrors = {};
//     if (!shopName) newErrors.shopName = 'Shop Name is required';
//     if (!shopType) newErrors.shopType = 'Shop Type is required';
//     if (!shopAddress) newErrors.shopAddress = 'Shop Address is required';
//     if (!email) newErrors.email = 'Email is required';
//     if (!phone) newErrors.phone = 'Phone number is required';
//     if (!password) newErrors.password = 'Password is required';
//     if (!confirmPassword) newErrors.confirmPassword = 'Please confirm password';
//     if (password && confirmPassword && password !== confirmPassword)
//       newErrors.confirmPassword = 'Passwords do not match';
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleRegister = async () => {
//     setErrors({});
//     setSuccessMessage('');
//     if (!validateForm()) return;

//     const userData = {
//       userProfileId: 0,
//       userEmail: email,
//       userName: shopName,
//       userPassword: password,
//       userPhone: phone,
//       createdDate: new Date().toISOString(),
//       isDeleted: false,
//       returnStatus: 0,
//       shopName,
//       shopType,
//       userAddress: shopAddress,
//     };

//     console.log('📦 Sending user data to API:', userData);
//     setLoading(true);

//     try {
//       const response = await registerNewUser(userData);
//       console.log('✅ Registration success:', response);

//       if (
//         response?.status === 200 ||
//         response?.statusText === 'OK' ||
//         response?.data?.returnStatus === 1
//       ) {
//         // ✅ Show success message
//         setSuccessMessage('🎉 User registered successfully!');
//         Animated.timing(fadeAnim, {
//           toValue: 1,
//           duration: 500,
//           useNativeDriver: true,
//         }).start();

//         // Clear form after success
//         setShopName('');
//         setShopType('');
//         setShopAddress('');
//         setEmail('');
//         setPhone('');
//         setPassword('');
//         setConfirmPassword('');

//         // Navigate to SignIn after short delay
//         setTimeout(() => {
//           Animated.timing(fadeAnim, {
//             toValue: 0,
//             duration: 500,
//             useNativeDriver: true,
//           }).start();
//           navigation.navigate('SignIn');
//         }, 2000);
//       } else {
//         setErrors({ general: '⚠️ Registration failed. Please try again.' });
//       }
//     } catch (error) {
//       console.log('❌ Registration failed:', error);
//       setErrors({
//         general:
//           error.response?.data?.message ||
//           'Server error. Please check your connection.',
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View
//       style={[
//         currentStyles.root,
//         { marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
//       ]}
//     >
//       <StatusBar barStyle={'dark-content'} />
//       <LinearGradient
//         colors={['#B4D947', '#A7C257', '#A7C257', '#B4D947']}
//         start={{ x: 0, y: 0 }}
//         end={{ x: 1, y: 0 }}
//         style={currentStyles.header}
//       >
//         <View style={currentStyles.logoContainer}>
//           <UnitedFoodHeader width={isTablet ? 240 : 180} height={isTablet ? 50 : 37} />
//         </View>
//       </LinearGradient>

//       <ScrollView
//         contentContainerStyle={currentStyles.scrollContent}
//         showsVerticalScrollIndicator={false}
//       >
//         <View style={currentStyles.introContainer}>
//           <Text style={currentStyles.introTitle}>Let's Set You Up</Text>
//           <Text style={currentStyles.introDescription}>
//             Create your store account and enjoy exclusive offers, simple ordering, and
//             fast delivery for your shop.
//           </Text>
//         </View>

//         <View style={currentStyles.form}>
//           {/* Each input with inline error below */}

//           <View style={getInputStyle('shopName')}>
//             <StoreFront width={20} height={20} />
//             <TextInput
//               style={currentStyles.input}
//               placeholder="Shop Name"
//               value={shopName}
//               onChangeText={setShopName}
//               onFocus={() => handleFocus('shopName')}
//               onBlur={handleBlur}
//             />
//           </View>
//           {errors.shopName && <Text style={styles.errorText}>{errors.shopName}</Text>}

//           <View style={getInputStyle('shopType')}>
//             <Tag width={20} height={20} />
//             <TextInput
//               style={currentStyles.input}
//               placeholder="Shop Type"
//               value={shopType}
//               onChangeText={setShopType}
//               onFocus={() => handleFocus('shopType')}
//               onBlur={handleBlur}
//             />
//             <CaretUp width={18} height={18} />
//           </View>
//           {errors.shopType && <Text style={styles.errorText}>{errors.shopType}</Text>}

//           <View style={getInputStyle('shopAddress')}>
//             <MapPinLine width={20} height={20} />
//             <TextInput
//               style={currentStyles.input}
//               placeholder="Shop Address"
//               value={shopAddress}
//               onChangeText={setShopAddress}
//               onFocus={() => handleFocus('shopAddress')}
//               onBlur={handleBlur}
//             />
//           </View>
//           {errors.shopAddress && <Text style={styles.errorText}>{errors.shopAddress}</Text>}

//           <View style={getInputStyle('email')}>
//             <Envelope width={20} height={20} />
//             <TextInput
//               style={currentStyles.input}
//               placeholder="Email Address"
//               keyboardType="email-address"
//               value={email}
//               onChangeText={setEmail}
//               onFocus={() => handleFocus('email')}
//               onBlur={handleBlur}
//             />
//           </View>
//           {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

//           <View style={getInputStyle('phone')}>
//             <Mobile width={20} height={20} />
//             <TextInput
//               style={currentStyles.input}
//               placeholder="Phone Number"
//               keyboardType="phone-pad"
//               value={phone}
//               onChangeText={setPhone}
//               onFocus={() => handleFocus('phone')}
//               onBlur={handleBlur}
//             />
//           </View>
//           {errors.phone && <Text style={styles.errorText}>{errors.phone}</Text>}

//           <View style={getInputStyle('password')}>
//             <LockSimple width={20} height={20} />
//             <TextInput
//               style={currentStyles.input}
//               placeholder="Choose Password"
//               secureTextEntry={!showPassword}
//               value={password}
//               onChangeText={setPassword}
//               onFocus={() => handleFocus('password')}
//               onBlur={handleBlur}
//             />
//             <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
//               <EyeClose width={18} height={18} />
//             </TouchableOpacity>
//           </View>
//           {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

//           <View style={getInputStyle('confirmPassword')}>
//             <LockSimple width={20} height={20} />
//             <TextInput
//               style={currentStyles.input}
//               placeholder="Confirm Password"
//               secureTextEntry={!showConfirmPassword}
//               value={confirmPassword}
//               onChangeText={setConfirmPassword}
//               onFocus={() => handleFocus('confirmPassword')}
//               onBlur={handleBlur}
//             />
//             <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
//               <EyeClose width={18} height={18} />
//             </TouchableOpacity>
//           </View>
//           {errors.confirmPassword && (
//             <Text style={styles.errorText}>{errors.confirmPassword}</Text>
//           )}

//           {/* General error */}
//           {errors.general && <Text style={styles.errorTextCenter}>{errors.general}</Text>}

//           {/* Success message */}
//           {successMessage ? (
//             <Animated.View style={{ opacity: fadeAnim }}>
//               <Text style={styles.successText}>{successMessage}</Text>
//             </Animated.View>
//           ) : null}

       
// <TouchableOpacity
//   onPress={async () => {
//     console.log('🚀 Register button pressed');
//     console.log('🧾 Form data:', {
//       shopName,
//       shopType,
//       shopAddress,
//       email,
//       phone,
//       password,
//       confirmPassword,
//     });

//     if (!shopName || !shopType || !shopAddress || !email || !phone || !password || !confirmPassword) {
//       alert('Please fill in all fields');
//       console.log('⚠️ Missing fields');
//       return;
//     }

//     if (password !== confirmPassword) {
//       alert('Passwords do not match');
//       console.log('⚠️ Password mismatch');
//       return;
//     }

//     const userData = {
//       userProfileId: 0,
//       userEmail: email,
//       userName: shopName,
//       userPassword: password,
//       userPhone: phone,
//       createdDate: new Date().toISOString(),
//       isDeleted: false,
//       returnStatus: 0,
//       shopName: shopName,
//       shopType: shopType,
//       userAddress: shopAddress,
//     };
    
//     console.log('📦 Sending user data to API:', userData);

//     setLoading(true);
//     try {
//       const response = await registerNewUser(userData);
//       console.log('✅ Registration success:', response);
      
//       // ✅ Show success message
//       alert('User registered successfully!');
      
//       // ✅ Navigate to SignIn screen
//       navigation.navigate('SignIn');
      
//     } catch (error) {
//       console.log('❌ Registration failed - caught in screen:', {
//         message: error.message,
//         status: error.response?.status,
//         data: error.response?.data,
//         url: error.config?.url,
//         payload: userData,
//       });
    
//       alert(
//         `Registration failed.\nStatus: ${error.response?.status || 'N/A'}\n` +
//         `Message: ${error.response?.data || error.message}`
//       );
//     } finally {
//       setLoading(false);
//     }
//   }}
//   disabled={loading}
// >
//   <LinearGradient
//     colors={['#455625', '#97BC51']}
//     start={{ x: 0, y: 0 }}
//     end={{ x: 1, y: 0 }}
//     style={currentStyles.registerButton}
//   >
 

// <Text style={currentStyles.registerText} >Register</Text> 
//   </LinearGradient>
// </TouchableOpacity>

//           <View style={currentStyles.footer}>
//             <Text style={currentStyles.footerText}>Already a member? </Text>
//             <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
//               <Text style={currentStyles.signInLink}>Sign In</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// // ✅ Error and Success message styles
// const styles = StyleSheet.create({

//   errorText: {

//     color: 'red',

//     fontSize: 12,

//     marginTop: -8,

//     marginBottom: 8,

//     marginLeft: 5,

//   },

//   errorTextCenter: {

//     color: 'red',

//     fontSize: 13,

//     textAlign: 'center',

//     marginBottom: 10,

//   },

//   successText: {

//     color: 'green',

//     fontSize: 14,

//     textAlign: 'center',

//     marginVertical: 10,

//     fontWeight: '600',

//   },

//   root: {

//     flex: 1,

//     backgroundColor: '#FFFFFF',

//   },

//   scrollContent: {

//     flexGrow: 1,

//   },

//   header: {

//     height: 100,

//     borderBottomLeftRadius: 50,

//     borderBottomRightRadius: 50,

//     justifyContent: 'center',

//     alignItems: 'center',

//     overflow: 'hidden',

//   },

//   logoContainer: {

//     justifyContent: 'center',

//     alignItems: 'center',

//     marginBottom: 20,

//   },

//   introContainer: {

//     width: '90%',

//     alignSelf: 'center',

//     height: 102,

//     marginTop: 20,

//   },

//   introTextWrapper: {

//     width: '100%',

//   },

//   introTitle: {

//     textAlign: 'center',

//     fontFamily: font.semibold,

//     fontSize: 25,

//     fontWeight:600,

//     color: '#000',

//   },

//   introDescription: {

//     width: '85%',

//     marginHorizontal: 'auto',

//     textAlign: 'center',

//     fontWeight:400,

//     marginTop: 10,

//     fontFamily: font.regular,

//     fontSize: 14,

//     color: '#3D3D3D',

//   },

//   form: {

//     paddingHorizontal: 20,

//     paddingTop: 20,

//     width: '90%',

//     alignSelf: 'center',

//   },

//   inputWrapper: {

//     flexDirection: 'row',

//     alignItems: 'center',

//     borderColor: '#ccc',

//     borderWidth: 1,

//     borderRadius: 15,

//     marginBottom: 12,

//     gap: 6,

//     paddingHorizontal: 10,

//     backgroundColor: '#E8E8E8',

//   },

//   inputWrapperFocused: {

//     borderColor: '#648F00',

//     borderWidth: 1,

//   },

//   input: {

//     flex: 1,

//     height: 40,

//     fontSize: 14,

//     fontFamily: font.regular,

//     color: '#616161',

//     fontWeight:400

//   },

//   registerButton: {

//     height: 40,

//     width: '100%',

//     borderRadius: 13,

//     paddingHorizontal: 16,

//     justifyContent: 'center',

//   },

//   registerButtonContent: {

//     flexDirection: 'row',

//     justifyContent: 'space-between',

//     alignItems: 'center',

//   },

//   registerText: {

//     color: '#fff',

//     fontSize: 20,

//     fontWeight:600,

//     fontFamily: font.semibold,

//     paddingHorizontal: 20,

//   },

//   footer: {

//     flexDirection: 'row',

//     justifyContent: 'center',

//     marginTop: 20,

//   },

//   footerText: {

//     color: 'black',

//     fontSize: 14,

//     fontFamily: font.regular,

//     fontWeight:400

//   },

//   signInLink: {

//     color: '#0285FF',

//     fontSize: 14,

//     fontFamily: font.regular,

//     fontWeight:400,

//   },

// });



// // ==========================================

// // TABLET STYLES

// // ==========================================

// const tabletStyles = StyleSheet.create({

//   root: {

//     flex: 1,

//     backgroundColor: '#FFFFFF',

//   },

//   scrollContent: {

//     flexGrow: 1,

//     justifyContent: 'center',

//     paddingVertical: 40,

//   },

//   header: {

//     height: 140,

//     borderBottomLeftRadius: 60,

//     borderBottomRightRadius: 60,

//     justifyContent: 'center',

//     alignItems: 'center',

//     overflow: 'hidden',

//   },

//   logoContainer: {

//     justifyContent: 'center',

//     alignItems: 'center',

//     marginBottom: 25,

//   },

//   introContainer: {

//     width: '80%',

//     maxWidth: 600,

//     alignSelf: 'center',

//     marginTop: 30,

//     marginBottom: 20,

//   },

//   introTextWrapper: {

//     width: '100%',

//   },

//   introTitle: {

//     textAlign: 'center',

//     fontFamily: font.semibold,

//     fontSize: 36,

//     color: '#333',

//   },

//   introDescription: {

//     width: '90%',

//     marginHorizontal: 'auto',

//     textAlign: 'center',

//     marginTop: 15,

//     fontFamily: font.regular,

//     fontSize: 18,

//     lineHeight: 26,

//     color: '#666',

//   },

//   form: {

//     paddingHorizontal: 40,

//     paddingTop: 30,

//     width: '80%',

//     maxWidth: 600,

//     alignSelf: 'center',

//   },

//   inputWrapper: {

//     flexDirection: 'row',

//     alignItems: 'center',

//     borderColor: '#ccc',

//     borderWidth: 1.5,

//     borderRadius: 20,

//     marginBottom: 18,

//     gap: 10,

//     paddingHorizontal: 18,

//     backgroundColor: '#E8E8E8',

//     height: 60,

//   },

//   inputWrapperFocused: {

//     borderColor: '#648F00',

//     borderWidth: 2,

//     backgroundColor: '#F5F5F5',

//   },

//   input: {

//     flex: 1,

//     height: 60,

//     fontSize: 18,

//     fontFamily: font.regular,

//     color: '#333',

//   },

//   registerButton: {

//     height: 60,

//     width: '100%',

//     borderRadius: 18,

//     paddingHorizontal: 25,

//     justifyContent: 'center',

//     marginTop: 10,

//     ...Platform.select({

//       ios: {

//         shadowColor: '#000',

//         shadowOffset: { width: 0, height: 3 },

//         shadowOpacity: 0.2,

//         shadowRadius: 5,

//       },

//       android: {

//         elevation: 5,

//       },

//     }),

//   },

//   registerButtonContent: {

//     flexDirection: 'row',

//     justifyContent: 'space-between',

//     alignItems: 'center',

//   },

//   registerText: {

//     color: '#fff',

//     fontSize: 26,

//     fontFamily: font.semibold,

//     paddingHorizontal: 25,

//   },

//   footer: {

//     flexDirection: 'row',

//     justifyContent: 'center',

//     marginTop: 30,

//   },

//   footerText: {

//     color: 'black',

//     fontSize: 18,

//     fontFamily: font.regular,

//   },

//   signInLink: {

//     color: '#0285FF',

//     fontSize: 18,

//     fontFamily: font.semibold,

//   },

// });



// export default RegisterScreen;


import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Platform,
  Dimensions,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage'; // ✅ Add this import
import { font } from '../Assets/fonts';
import LinearGradient from 'react-native-linear-gradient';
import Arrow from '../Assets/Images/Arrow.svg';
import UnitedFoodHeader from '../Assets/Images/unitedFoodHeader.svg';
import StoreFront from '../Assets/Images/Storefront.svg';
import Tag from '../Assets/Images/Tag.svg';
import MapPinLine from '../Assets/Images/MapPinLine.svg';
import Envelope from '../Assets/Images/Envelope.svg';
import Mobile from '../Assets/Images/mobile.svg';
import LockSimple from '../Assets/Images/LockSimple.svg';
import CaretUp from '../Assets/Images/CaretUp.svg';
import EyeClose from '../Assets/Images/EyeClosed.svg';
import { registerNewUser } from '../api/UserProfile';

const RegisterScreen = ({ navigation }) => {
  const [focusedInput, setFocusedInput] = useState(null);
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));
  const [loading, setLoading] = useState(false);

  const [shopName, setShopName] = useState('');
  const [shopType, setShopType] = useState('');
  const [shopAddress, setShopAddress] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { width: screenWidth } = dimensions;
  const isTablet = screenWidth >= 768;

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(window);
    });
    return () => subscription?.remove();
  }, []);

  const handleFocus = (inputName) => {
    setFocusedInput(inputName);
  };

  const handleBlur = () => {
    setFocusedInput(null);
  };

  const getInputStyle = (inputName) => {
    const baseStyles = isTablet ? tabletStyles : styles;
    return [
      baseStyles.inputWrapper,
      focusedInput === inputName && baseStyles.inputWrapperFocused
    ];
  };

  const currentStyles = isTablet ? tabletStyles : styles;

  return (
    <>
      <View
        style={[
          currentStyles.root,
          {
            marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
          },
        ]}
      >
        <StatusBar barStyle={'dark-content'} />
        
        <LinearGradient
          colors={['#B4D947', '#A7C257', '#A7C257', '#B4D947']}
          locations={[0, 0.1, 0.9, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={currentStyles.header}
        >
          <View style={currentStyles.logoContainer}>
            <UnitedFoodHeader width={isTablet ? 240 : 180} height={isTablet ? 50 : 37} />
          </View>
        </LinearGradient>

        <ScrollView 
          contentContainerStyle={currentStyles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={currentStyles.introContainer}>
            <View style={currentStyles.introTextWrapper}>
              <Text style={currentStyles.introTitle}>Let's Set You Up</Text>
              <Text style={currentStyles.introDescription}>
                Create your store account and enjoy exclusive offers, super-simple
                ordering, and fast delivery for your shop.
              </Text>
            </View>
          </View>

          <View style={currentStyles.form}>
            <View style={getInputStyle('shopName')}>
              <StoreFront width={isTablet ? 26 : 20} height={isTablet ? 26 : 20} />
              <TextInput
                style={currentStyles.input}
                placeholder="Shop Name"
                placeholderTextColor="#999"
                value={shopName}
                onChangeText={setShopName}
                onFocus={() => handleFocus('shopName')}
                onBlur={handleBlur}
              />
            </View>

            <View style={getInputStyle('shopType')}>
              <Tag width={isTablet ? 28 : 24} height={isTablet ? 28 : 24} />
              <TextInput
                style={currentStyles.input}
                placeholder="Shop Type"
                placeholderTextColor="#999"
                value={shopType}
                onChangeText={setShopType}
                onFocus={() => handleFocus('shopType')}
                onBlur={handleBlur}
              />
              <CaretUp width={isTablet ? 22 : 18} height={isTablet ? 22 : 18} />
            </View>

            <View style={getInputStyle('shopAddress')}>
              <MapPinLine width={isTablet ? 28 : 24} height={isTablet ? 28 : 24} />
              <TextInput
                style={currentStyles.input}
                placeholder="Shop Address"
                placeholderTextColor="#999"
                value={shopAddress}
                onChangeText={setShopAddress}
                onFocus={() => handleFocus('shopAddress')}
                onBlur={handleBlur}
              />
            </View>

            <View style={getInputStyle('email')}>
              <Envelope width={isTablet ? 28 : 24} height={isTablet ? 28 : 24} />
              <TextInput
                style={currentStyles.input}
                placeholder="Email Address"
                placeholderTextColor="#999"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
                onFocus={() => handleFocus('email')}
                onBlur={handleBlur}
              />
            </View>

            <View style={getInputStyle('phone')}>
              <Mobile width={isTablet ? 26 : 20} height={isTablet ? 28 : 22} />
              <TextInput
                style={currentStyles.input}
                placeholder="Phone Number"
                placeholderTextColor="#999"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
                onFocus={() => handleFocus('phone')}
                onBlur={handleBlur}
              />
            </View>

            <View style={getInputStyle('password')}>
              <LockSimple width={isTablet ? 28 : 24} height={isTablet ? 28 : 24} />
              <TextInput
                style={currentStyles.input}
                placeholder="Choose Password"
                placeholderTextColor="#999"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
                onFocus={() => handleFocus('password')}
                onBlur={handleBlur}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <EyeClose width={isTablet ? 22 : 18} height={isTablet ? 22 : 18} />
              </TouchableOpacity>
            </View>

            <View style={getInputStyle('confirmPassword')}>
              <LockSimple width={isTablet ? 28 : 24} height={isTablet ? 28 : 24} />
              <TextInput
                style={currentStyles.input}
                placeholder="Confirm Password"
                placeholderTextColor="#999"
                secureTextEntry={!showConfirmPassword}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                onFocus={() => handleFocus('confirmPassword')}
                onBlur={handleBlur}
              />
              <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                <EyeClose width={isTablet ? 22 : 18} height={isTablet ? 22 : 18} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={async () => {
                console.log('🚀 Register button pressed');

                if (!shopName || !shopType || !shopAddress || !email || !phone || !password || !confirmPassword) {
                  alert('Please fill in all fields');
                  return;
                }

                if (password !== confirmPassword) {
                  alert('Passwords do not match');
                  return;
                }

                const userData = {
                  userProfileId: 0,
                  userEmail: email,
                  userName: shopName,
                  userPassword: password,
                  userPhone: phone,
                  createdDate: new Date().toISOString(),
                  isDeleted: false,
                  returnStatus: 0,
                  shopName: shopName,
                  shopType: shopType,
                  userAddress: shopAddress,
                };
                
                console.log('📦 Sending user data to API:', userData);

                setLoading(true);
                try {
                  const response = await registerNewUser(userData);
                  console.log('✅ Registration success:', response);
                  
                  // ✅ Save email and password to AsyncStorage
                  await AsyncStorage.setItem('userEmail', email);
                  await AsyncStorage.setItem('userPassword', password);
                  console.log('💾 Saved credentials to AsyncStorage');
                  
                  alert('User registered successfully!');
                  navigation.navigate('SignIn');
                  
                } catch (error) {
                  console.log('❌ Registration failed:', error);
                  alert(
                    `Registration failed.\nStatus: ${error.response?.status || 'N/A'}\n` +
                    `Message: ${error.response?.data || error.message}`
                  );
                } finally {
                  setLoading(false);
                }
              }}
              disabled={loading}
            >
              <LinearGradient
                colors={['#455625', '#97BC51']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={currentStyles.registerButton}
              >
                <View style={currentStyles.registerButtonContent}>
                  <Text style={currentStyles.registerText}>
                    Register
                  </Text>
                  {!loading && <Arrow width={isTablet ? 30 : 24} height={isTablet ? 30 : 24} />}
                </View>
              </LinearGradient>
            </TouchableOpacity>

            <View style={currentStyles.footer}>
              <Text style={currentStyles.footerText}>Already a member? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
                <Text style={currentStyles.signInLink}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </View>
    </>
  );
};

// Keep all your existing styles exactly as they are
const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    height: 100,
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  introContainer: {
    width: '90%',
    alignSelf: 'center',
    height: 102,
    marginTop: 20,
  },
  introTextWrapper: {
    width: '100%',
  },
  introTitle: {
    textAlign: 'center',
    fontFamily: font.semibold,
    fontSize: 25,
    fontWeight: '600',
    color: '#000',
  },
  introDescription: {
    width: '85%',
    alignSelf: 'center',
    textAlign: 'center',
    fontWeight: '400',
    marginTop: 10,
    fontFamily: font.regular,
    fontSize: 14,
    color: '#3D3D3D',
  },
  form: {
    paddingHorizontal: 20,
    paddingTop: 20,
    width: '90%',
    alignSelf: 'center',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 15,
    marginBottom: 12,
    gap: 6,
    paddingHorizontal: 10,
    backgroundColor: '#E8E8E8',
  },
  inputWrapperFocused: {
    borderColor: '#648F00',
    borderWidth: 1,
  },
  input: {
    flex: 1,
    height: 40,
    fontSize: 14,
    fontFamily: font.regular,
    color: '#616161',
    fontWeight: '400'
  },
  registerButton: {
    height: 40,
    width: '100%',
    borderRadius: 13,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  registerButtonContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  registerText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    fontFamily: font.semibold,
    paddingHorizontal: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  footerText: {
    color: 'black',
    fontSize: 14,
    fontFamily: font.regular,
    fontWeight: '400'
  },
  signInLink: {
    color: '#0285FF',
    fontSize: 14,
    fontFamily: font.regular,
    fontWeight: '400',
  },
});

const tabletStyles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 40,
  },
  header: {
    height: 140,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },
  introContainer: {
    width: '80%',
    maxWidth: 600,
    alignSelf: 'center',
    marginTop: 30,
    marginBottom: 20,
  },
  introTextWrapper: {
    width: '100%',
  },
  introTitle: {
    textAlign: 'center',
    fontFamily: font.semibold,
    fontSize: 36,
    color: '#333',
  },
  introDescription: {
    width: '90%',
    alignSelf: 'center',
    textAlign: 'center',
    marginTop: 15,
    fontFamily: font.regular,
    fontSize: 18,
    lineHeight: 26,
    color: '#666',
  },
  form: {
    paddingHorizontal: 40,
    paddingTop: 30,
    width: '80%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ccc',
    borderWidth: 1.5,
    borderRadius: 20,
    marginBottom: 18,
    gap: 10,
    paddingHorizontal: 18,
    backgroundColor: '#E8E8E8',
    height: 60,
  },
  inputWrapperFocused: {
    borderColor: '#648F00',
    borderWidth: 2,
    backgroundColor: '#F5F5F5',
  },
  input: {
    flex: 1,
    height: 60,
    fontSize: 18,
    fontFamily: font.regular,
    color: '#333',
  },
  registerButton: {
    height: 60,
    width: '100%',
    borderRadius: 18,
    paddingHorizontal: 25,
    justifyContent: 'center',
    marginTop: 10,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  registerButtonContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  registerText: {
    color: '#fff',
    fontSize: 26,
    fontFamily: font.semibold,
    paddingHorizontal: 25,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
  },
  footerText: {
    color: 'black',
    fontSize: 18,
    fontFamily: font.regular,
  },
  signInLink: {
    color: '#0285FF',
    fontSize: 18,
    fontFamily: font.semibold,
  },
});

export default RegisterScreen;