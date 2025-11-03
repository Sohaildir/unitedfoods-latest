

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
  Alert,
} from 'react-native';
import { font } from '../Assets/fonts';  // ✅ Added font import
import LinearGradient from 'react-native-linear-gradient';
import UnitedFoodHeader from '../Assets/Images/unitedFoodHeader.svg';
import Envelope from '../Assets/Images/Envelope.svg';
import LockSimple from '../Assets/Images/LockSimple.svg';
import EyeClose from '../Assets/Images/EyeClosed.svg';
import Arrow from '../Assets/Images/Arrow.svg';
import { loginUser  } from '../api/UserProfile';

const SignIn = ({ navigation }) => {
  const [focusedInput, setFocusedInput] = useState(null);
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));
  const [showPassword, setShowPassword] = useState(false); // ✅ Added password visibility state

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  ////the following is only for responsive 


  const { width: deviceWidth, height: deviceHeight } = dimensions;
  const baseWidth = 375; // iPhone 6/7/8
  const baseHeight = 667;
  const scaleWidth = deviceWidth / baseWidth;
  const scaleHeight = deviceHeight / baseHeight;
  const scale = Math.min(scaleWidth, scaleHeight);

  // ✅ Determine device type
  const isTablet = deviceWidth >= 768;
  const isLargeTablet = deviceWidth >= 1024;
  const isSmallPhone = deviceWidth < 350;

  // ✅ Improved scaling functions with tablet adjustments
  const normalizeFontSize = (size) => {
    if (isLargeTablet) {
      return Math.round(size * scale * 0.75); // 25% smaller for large tablets
    } else if (isTablet) {
      return Math.round(size * scale * 0.85); // 15% smaller for regular tablets
    } else if (isSmallPhone) {
      return Math.round(size * scale * 1.1); // 10% bigger for small phones
    } else {
      return Math.round(size * scale); // Normal scaling for phones
    }
  };

  const normalizeSize = (size) => {
    if (isLargeTablet) {
      return Math.round(size * scale * 0.8);
    } else if (isTablet) {
      return Math.round(size * scale * 0.9);
    } else if (isSmallPhone) {
      return Math.round(size * scale * 1.05);
    } else {
      return Math.round(size * scale);
    }
  };
  /////////////////////////////end of responsive 


  // const isTablet = screenWidth >= 768;

  // Listen for orientation changes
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

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword); // ✅ Toggle visibility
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
    <View
      style={[
        currentStyles.root,
        {
          marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
        },
      ]}
    >
      <StatusBar barStyle="dark-content" translucent={false} />

      {/* Gradient Header with Logo */}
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
        <View style={currentStyles.welcomeContainer}>
          <Text style={currentStyles.welcomeTitle}>Welcome Back</Text>
          <Text style={currentStyles.welcomeDescription}>
            Sign in to your store account and keep shopping with exclusive offers
            and super-simple ordering.
          </Text>
        </View>

        {/* Email & Password Fields */}
        <View style={currentStyles.form}>
          <View style={getInputStyle('email')}>
            <Envelope width={isTablet ? 28 : 24} height={isTablet ? 28 : 24} />
            <TextInput
              style={currentStyles.input}
              placeholder="Email Address"
              placeholderTextColor="#999"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={setEmail}
              onFocus={() => handleFocus('email')}
              onBlur={handleBlur}
            />
          </View>

          {/* ✅ Password Field with Toggle */}
          <View style={getInputStyle('password')}>
            <LockSimple width={isTablet ? 28 : 24} height={isTablet ? 28 : 24} />
            <TextInput
              style={currentStyles.input}
              placeholder="Enter Password"
              placeholderTextColor="#999"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
              onFocus={() => handleFocus('password')}
              onBlur={handleBlur}
            />
            <TouchableOpacity onPress={togglePasswordVisibility}>
              <EyeClose width={isTablet ? 22 : 18} height={isTablet ? 22 : 18} />
            </TouchableOpacity>
          </View>

          <View style={currentStyles.forgotPasswordContainer}>
            <TouchableOpacity onPress={() => navigation.navigate('Resetpassword')}>
              <Text style={currentStyles.forgotPasswordText}>
                Forgot Password
              </Text>
            </TouchableOpacity>
          </View>

            <TouchableOpacity
            onPress={async () => {
              if (!email || !password) {
                Alert.alert('Missing Info', 'Please enter both email and password.');
                return;
              }

              try {
                const response = await loginUser(email, password);

                if (response.status === 200 && Array.isArray(response.data) && response.data.length > 0) {
                  const user = response.data[0];
                  
                  Alert.alert('Welcome', `Hello ${user.userName || 'User'}!`);
                  navigation.replace('BottomTabs');
                } else {
                  Alert.alert('Login Failed', 'Invalid email or password');
                }
                
              } catch (error) {
                console.error('Login error:', error);
                Alert.alert('Error', 'Unable to log in. Please try again.');
              }
            }}
  >
    <LinearGradient
      colors={['#455625', '#97BC51']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={currentStyles.signInButton}
    >
      <View style={currentStyles.signInButtonContent}>
        <Text style={currentStyles.signInText}>Sign In</Text>
        <Arrow width={isTablet ? 30 : 24} height={isTablet ? 30 : 24} />
      </View>
    </LinearGradient>
  </TouchableOpacity>


          {/* Footer */}
          <View style={currentStyles.footer}>
            <Text style={currentStyles.footerText}>Don't have an Account ? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={currentStyles.signInLink}>sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

// ==========================================
// MOBILE STYLES
// ==========================================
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
  welcomeContainer: {
    width: 299,
    height: 102,
    marginTop: 114,
    marginHorizontal: 'auto',
  },
  welcomeTitle: {
    fontFamily: font.semibold,
    fontWeight: '600',
    fontSize: 28,
    textAlign: 'center',
    color :"black"
  },
  welcomeDescription: {
    fontFamily: font.regular,
    fontWeight: '400',
    fontSize:14,
    textAlign: 'center',
    color:"#3D3D3D"
  },
  form: {
    paddingHorizontal: 20,
    paddingTop: 30,
    width: '90%',
    alignSelf: 'center',
    marginTop: -15,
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
    fontWeight: '400',
    color: '#3D3D3D',
  },
  forgotPasswordContainer: {
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    marginTop: -8,
  },
  forgotPasswordText: {
    fontFamily: font.regular,
    color: '#0285FF',
    fontWeight: '400',
    fontSize: 12,
  },
  signInButton: {
    height: 40,
    width: '100%',
    borderRadius: 13,
    paddingHorizontal: 16,
    justifyContent: 'center',
    marginTop: 5,
  },
  signInButtonContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  signInText: {
    marginLeft: -10,
    color: '#fff',
    fontSize: 18,
    fontFamily: font.semibold,
    fontWeight: '600',
    paddingHorizontal: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  footerText: {
    fontFamily: font.regular,
    color: 'black',
    fontSize: 14,
    fontWeight: '400',
  },
  signInLink: {
    fontFamily: font.regular,
    color: '#0285FF',
    fontSize: 14,
    fontWeight: '400',
  },
});

// ==========================================
// TABLET STYLES
// ==========================================
const tabletStyles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 50,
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
  welcomeContainer: {
    width: '80%',
    maxWidth: 600,
    marginTop: 60,
    marginHorizontal: 'auto',
    alignSelf: 'center',
  },
  welcomeTitle: {
    fontFamily: font.semibold,
    fontWeight: '700',
    fontSize: 40,
    textAlign: 'center',
    color: '#333',
    marginBottom: 15,
  },
  welcomeDescription: {
    fontFamily: font.regular,
    fontWeight: '400',
    textAlign: 'center',
    fontSize: 18,
    lineHeight: 26,
    color: '#666',
  },
  form: {
    paddingHorizontal: 40,
    paddingTop: 40,
    width: '80%',
    maxWidth: 600,
    alignSelf: 'center',
    marginTop: 20,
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
    fontWeight: '400',
    color: '#333',
  },
  forgotPasswordContainer: {
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    marginTop: -8,
    marginBottom: 5,
  },
  forgotPasswordText: {
    fontFamily: font.medium,
    color: '#0285FF',
    fontWeight: '500',
    fontSize: 16,
  },
  signInButton: {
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
  signInButtonContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  signInText: {
    marginLeft: -10,
    color: '#fff',
    fontSize: 26,
    fontFamily: font.semibold,
    fontWeight: 'bold',
    paddingHorizontal: 25,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
  },
  footerText: {
    fontFamily: font.regular,
    color: '#666',
    fontSize: 18,
    fontWeight: '400',
  },
  signInLink: {
    fontFamily: font.semibold,
    color: '#0285FF',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default SignIn;






