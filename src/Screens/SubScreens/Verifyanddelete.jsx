// import React, { useState, useEffect } from 'react';
// import { 
//   View, 
//   Text, 
//   TouchableOpacity, 
//   StyleSheet, 
//   Alert, 
//   StatusBar,
//   Dimensions 
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import Icon from 'react-native-vector-icons/Ionicons';
// import { font } from '../../Assets/fonts';

// const Verifyanddelete = ({ navigation, route }) => {
//   const [dimensions, setDimensions] = useState(Dimensions.get('window'));
  
//   // ✅ Get phone number from navigation params
//   const { phoneNumber = '+44 7700 900123' } = route.params || {};
  
//   const { width: screenWidth } = dimensions;
//   const isTablet = screenWidth >= 768;

//   useEffect(() => {
//     const subscription = Dimensions.addEventListener('change', ({ window }) => {
//       setDimensions(window);
//     });
//     return () => subscription?.remove();
//   }, []);
  
//   const handleGoBack = () => {
//     navigation.goBack();
//   };

//   const handleDelete = () => {
//     Alert.alert(
//       'Remove Phone Number',
//       'Are you sure you want to remove this phone number?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Remove',
//           style: 'destructive',
//           onPress: () => {
//             // Navigate back to TwoFactorAuthentication
//             navigation.navigate('TwoFactorAuthentication');
//           },
//         },
//       ]
//     );
//   };

//   const currentStyles = isTablet ? tabletStyles : styles;

//   return (
//     <SafeAreaView style={currentStyles.container}>
//       <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />

//       {/* Content */}
//       <View style={currentStyles.content}>
//         {/* Toggle Section */}
//         <View style={currentStyles.toggleSection}>
//           <Text style={currentStyles.toggleTitle}>Two-Factor Authentication</Text>
//           <View style={currentStyles.switchContainer}>
//             <View style={[currentStyles.customSwitch, currentStyles.switchOn]}>
//               <View style={[currentStyles.switchThumb, currentStyles.thumbOn]} />
//             </View>
//           </View>
//         </View>

//         {/* Verified Information Box */}
//         <View style={currentStyles.verifiedBox}>
//           <Text style={currentStyles.verifiedDescription}>
//             2FA via SMS is active. A 4-digit code will be sent to your phone for every login. This adds an extra layer of protection to your account.
//           </Text>
//         </View>

//         {/* Phone Number Display with Delete */}
//         <View style={currentStyles.phoneContainer}>
//           <View style={currentStyles.phoneInfoBox}>
//             <View style={currentStyles.phoneTextContainer}>
//               <Text style={currentStyles.phoneNumber}>{phoneNumber}</Text>
//               <Text style={currentStyles.phoneSubtext}>Codes are by text message</Text>
//               <Text style={currentStyles.verifiedText}>Verified</Text>
//             </View>
//             <TouchableOpacity onPress={handleDelete} style={currentStyles.deleteButton}>
//               <Icon name="trash-outline" size={isTablet ? 26 : 24} color="#E74C3C" />
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// };

// // ==========================================
// // MOBILE STYLES
// // ==========================================
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F5F5F5',
//   },
//   header: {
//     backgroundColor: '#FFFFFF',
//     paddingVertical: 16,
//     paddingHorizontal: 20,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     borderBottomWidth: 1,
//     borderBottomColor: '#E8E8E8',
//   },
//   backButton: {
//     width: 40,
//     height: 40,
//     justifyContent: 'center',
//     alignItems: 'flex-start',
//   },
//   headerTitle: {
//     fontSize: 18,
//     fontFamily: font.medium,
//     fontWeight: '600',
//     color: '#000000',
//     flex: 1,
//     textAlign: 'center',
//     marginRight: 40,
//   },
//   headerRight: {
//     width: 40,
//   },
//   content: {
//     flex: 1,
//     paddingHorizontal: 20,
//     paddingTop: 24,
//   },
//   toggleSection: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 24,
//     paddingVertical: 4,
//   },
//   toggleTitle: {
//     fontSize: 16,
//     fontFamily: font.medium,
//     fontWeight: '500',
//     color: '#000000',
//     flex: 1,
//   },
//   switchContainer: {
//     marginLeft: 12,
//   },
//   customSwitch: {
//     width: 50,
//     height: 26,
//     borderRadius: 6,
//     padding: 2,
//     justifyContent: 'center',
//   },
//   switchOn: { 
//     backgroundColor: '#A7C257' 
//   },
//   switchThumb: { 
//     width: 18, 
//     height: 18, 
//     borderRadius: 3,
//     backgroundColor: '#FFFFFF',
//   },
//   thumbOn: { 
//     alignSelf: 'flex-end' 
//   },
//   verifiedBox: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 8,
//     padding: 16,
//     marginBottom: 16,
//   },
//   verifiedDescription: {
//     fontSize: 14,
//     fontFamily: font.regular,
//     fontWeight: '400',
//     color: '#000000',
//     lineHeight: 21,
//   },
//   phoneContainer: {
//     marginBottom: 24,
//   },
//   phoneInfoBox: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 8,
//     padding: 16,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   phoneTextContainer: {
//     flex: 1,
//   },
//   phoneNumber: {
//     fontSize: 16,
//     fontFamily: font.semibold,
//     fontWeight: '600',
//     color: '#000000',
//     marginBottom: 6,
//   },
//   phoneSubtext: {
//     fontSize: 13,
//     fontFamily: font.regular,
//     fontWeight: '400',
//     color: '#666666',
//     marginBottom: 6,
//   },
//   verifiedText: {
//     fontSize: 13,
//     fontFamily: font.medium,
//     fontWeight: '500',
//     color: '#4CAF50',
//   },
//   deleteButton: {
//     padding: 8,
//     marginLeft: 12,
//   },
// });

// // ==========================================
// // TABLET STYLES
// // ==========================================
// const tabletStyles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F5F5F5',
//   },
//   header: {
//     backgroundColor: '#FFFFFF',
//     paddingVertical: 24,
//     paddingHorizontal: 40,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     borderBottomWidth: 1,
//     borderBottomColor: '#E8E8E8',
//   },
//   backButton: {
//     width: 44,
//     height: 44,
//     justifyContent: 'center',
//     alignItems: 'flex-start',
//   },
//   headerTitle: {
//     fontSize: 26,
//     fontFamily: font.bold,
//     fontWeight: '700',
//     color: '#000000',
//     flex: 1,
//     textAlign: 'center',
//     marginRight: 44,
//   },
//   headerRight: {
//     width: 44,
//   },
//   content: {
//     flex: 1,
//     paddingHorizontal: 60,
//     paddingTop: 40,
//     maxWidth: 800,
//     alignSelf: 'center',
//     width: '100%',
//   },
//   toggleSection: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 30,
//     paddingVertical: 4,
//   },
//   toggleTitle: {
//     fontSize: 22,
//     fontFamily: font.semibold,
//     fontWeight: '600',
//     color: '#000000',
//     flex: 1,
//   },
//   switchContainer: {
//     marginLeft: 16,
//   },
//   customSwitch: {
//     width: 70,
//     height: 34,
//     borderRadius: 8,
//     padding: 3,
//     justifyContent: 'center',
//   },
//   switchOn: { 
//     backgroundColor: '#A7C257' 
//   },
//   switchThumb: { 
//     width: 24, 
//     height: 24, 
//     borderRadius: 3,
//     backgroundColor: '#FFFFFF',
//   },
//   thumbOn: { 
//     alignSelf: 'flex-end' 
//   },
//   verifiedBox: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 12,
//     padding: 24,
//     marginBottom: 24,
//   },
//   verifiedDescription: {
//     fontSize: 18,
//     fontFamily: font.regular,
//     fontWeight: '400',
//     color: '#000000',
//     lineHeight: 28,
//   },
//   phoneContainer: {
//     marginBottom: 36,
//   },
//   phoneInfoBox: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 12,
//     padding: 24,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   phoneTextContainer: {
//     flex: 1,
//   },
//   phoneNumber: {
//     fontSize: 20,
//     fontFamily: font.semibold,
//     fontWeight: '600',
//     color: '#000000',
//     marginBottom: 8,
//   },
//   phoneSubtext: {
//     fontSize: 16,
//     fontFamily: font.regular,
//     fontWeight: '400',
//     color: '#666666',
//     marginBottom: 8,
//   },
//   verifiedText: {
//     fontSize: 16,
//     fontFamily: font.medium,
//     fontWeight: '500',
//     color: '#4CAF50',
//   },
//   deleteButton: {
//     padding: 12,
//     marginLeft: 16,
//   },
// });

// export default Verifyanddelete;

/////////////////////the following is working fine /////////////////////

// import React, { useState, useEffect } from 'react';
// import { 
//   View, 
//   Text, 
//   TouchableOpacity, 
//   StyleSheet, 
//   Alert, 
//   StatusBar,
//   Dimensions 
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import Icon from 'react-native-vector-icons/Ionicons';
// import { font } from '../../Assets/fonts';

// const Verifyanddelete = ({ navigation, route }) => {
//   const [dimensions, setDimensions] = useState(Dimensions.get('window'));
  
//   const { phoneNumber = '+44 7700 900123' } = route.params || {};
  
//   const { width: screenWidth } = dimensions;
//   const isTablet = screenWidth >= 768;

//   useEffect(() => {
//     const subscription = Dimensions.addEventListener('change', ({ window }) => {
//       setDimensions(window);
//     });
//     return () => subscription?.remove();
//   }, []);
  
//   const handleGoBack = () => {
//     navigation.goBack();
//   };

//   // ✅ UPDATED: Delete functionality that actually works
//   const handleDelete = () => {
//     Alert.alert(
//       'Remove Phone Number',
//       'Are you sure you want to remove this phone number?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Remove',
//           style: 'destructive',
//           onPress: () => {
//             // ✅ Navigate back with reset parameters
//             navigation.navigate('TwoFactorAuthentication', {
//               verified: false,
//               phoneNumber: '',
//               resetState: true,
//             });
//           },
//         },
//       ]
//     );
//   };

//   const currentStyles = isTablet ? tabletStyles : styles;

//   return (
//     <SafeAreaView style={currentStyles.container}>
//       <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />

//       {/* Content */}
//       <View style={currentStyles.content}>
//         {/* Toggle Section */}
//         <View style={currentStyles.toggleSection}>
//           <Text style={currentStyles.toggleTitle}>Two-Factor Authentication</Text>
//           <View style={currentStyles.switchContainer}>
//             <View style={[currentStyles.customSwitch, currentStyles.switchOn]}>
//               <View style={[currentStyles.switchThumb, currentStyles.thumbOn]} />
//             </View>
//           </View>
//         </View>

//         {/* Verified Information Box */}
//         <View style={currentStyles.verifiedBox}>
//           <Text style={currentStyles.verifiedDescription}>
//             2FA via SMS is active. A 4-digit code will be sent to your phone for every login. This adds an extra layer of protection to your account.
//           </Text>
//         </View>

//         {/* Phone Number Display with Delete */}
//         <View style={currentStyles.phoneContainer}>
//           <View style={currentStyles.phoneInfoBox}>
//             <View style={currentStyles.phoneTextContainer}>
//               <Text style={currentStyles.phoneNumber}>{phoneNumber}</Text>
//               <Text style={currentStyles.phoneSubtext}>Codes are by text message</Text>
//               <Text style={currentStyles.verifiedText}>Verified</Text>
//             </View>
//             <TouchableOpacity onPress={handleDelete} style={currentStyles.deleteButton}>
//               <Icon name="trash-outline" size={isTablet ? 26 : 24} color="#E74C3C" />
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// };

// // ==========================================
// // MOBILE STYLES
// // ==========================================
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F5F5F5',
//   },
//   header: {
//     backgroundColor: '#FFFFFF',
//     paddingVertical: 16,
//     paddingHorizontal: 20,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     borderBottomWidth: 1,
//     borderBottomColor: '#E8E8E8',
//   },
//   backButton: {
//     width: 40,
//     height: 40,
//     justifyContent: 'center',
//     alignItems: 'flex-start',
//   },
//   headerTitle: {
//     fontSize: 18,
//     fontFamily: font.medium,
//     fontWeight: '600',
//     color: '#000000',
//     flex: 1,
//     textAlign: 'center',
//     marginRight: 40,
//   },
//   headerRight: {
//     width: 40,
//   },
//   content: {
//     flex: 1,
//     paddingHorizontal: 20,
//     paddingTop: 24,
//   },
//   toggleSection: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 24,
//     paddingVertical: 4,
//   },
//   toggleTitle: {
//     fontSize: 16,
//     fontFamily: font.medium,
//     fontWeight: '500',
//     color: '#000000',
//     flex: 1,
//   },
//   switchContainer: {
//     marginLeft: 12,
//   },
//   customSwitch: {
//     width: 50,
//     height: 26,
//     borderRadius: 6,
//     padding: 2,
//     justifyContent: 'center',
//   },
//   switchOn: { 
//     backgroundColor: '#A7C257' 
//   },
//   switchThumb: { 
//     width: 18, 
//     height: 18, 
//     borderRadius: 3,
//     backgroundColor: '#FFFFFF',
//   },
//   thumbOn: { 
//     alignSelf: 'flex-end' 
//   },
//   verifiedBox: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 8,
//     padding: 16,
//     marginBottom: 16,
//   },
//   verifiedDescription: {
//     fontSize: 14,
//     fontFamily: font.regular,
//     fontWeight: '400',
//     color: '#000000',
//     lineHeight: 21,
//   },
//   phoneContainer: {
//     marginBottom: 24,
//   },
//   phoneInfoBox: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 8,
//     padding: 16,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   phoneTextContainer: {
//     flex: 1,
//   },
//   phoneNumber: {
//     fontSize: 16,
//     fontFamily: font.semibold,
//     fontWeight: '600',
//     color: '#000000',
//     marginBottom: 6,
//   },
//   phoneSubtext: {
//     fontSize: 13,
//     fontFamily: font.regular,
//     fontWeight: '400',
//     color: '#666666',
//     marginBottom: 6,
//   },
//   verifiedText: {
//     fontSize: 13,
//     fontFamily: font.medium,
//     fontWeight: '500',
//     color: '#4CAF50',
//   },
//   deleteButton: {
//     padding: 8,
//     marginLeft: 12,
//   },
// });

// // ==========================================
// // TABLET STYLES
// // ==========================================
// const tabletStyles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F5F5F5',
//   },
//   header: {
//     backgroundColor: '#FFFFFF',
//     paddingVertical: 24,
//     paddingHorizontal: 40,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     borderBottomWidth: 1,
//     borderBottomColor: '#E8E8E8',
//   },
//   backButton: {
//     width: 44,
//     height: 44,
//     justifyContent: 'center',
//     alignItems: 'flex-start',
//   },
//   headerTitle: {
//     fontSize: 26,
//     fontFamily: font.bold,
//     fontWeight: '700',
//     color: '#000000',
//     flex: 1,
//     textAlign: 'center',
//     marginRight: 44,
//   },
//   headerRight: {
//     width: 44,
//   },
//   content: {
//     flex: 1,
//     paddingHorizontal: 60,
//     paddingTop: 40,
//     maxWidth: 800,
//     alignSelf: 'center',
//     width: '100%',
//   },
//   toggleSection: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 30,
//     paddingVertical: 4,
//   },
//   toggleTitle: {
//     fontSize: 22,
//     fontFamily: font.semibold,
//     fontWeight: '600',
//     color: '#000000',
//     flex: 1,
//   },
//   switchContainer: {
//     marginLeft: 16,
//   },
//   customSwitch: {
//     width: 70,
//     height: 34,
//     borderRadius: 8,
//     padding: 3,
//     justifyContent: 'center',
//   },
//   switchOn: { 
//     backgroundColor: '#A7C257' 
//   },
//   switchThumb: { 
//     width: 24, 
//     height: 24, 
//     borderRadius: 3,
//     backgroundColor: '#FFFFFF',
//   },
//   thumbOn: { 
//     alignSelf: 'flex-end' 
//   },
//   verifiedBox: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 12,
//     padding: 24,
//     marginBottom: 24,
//   },
//   verifiedDescription: {
//     fontSize: 18,
//     fontFamily: font.regular,
//     fontWeight: '400',
//     color: '#000000',
//     lineHeight: 28,
//   },
//   phoneContainer: {
//     marginBottom: 36,
//   },
//   phoneInfoBox: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 12,
//     padding: 24,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   phoneTextContainer: {
//     flex: 1,
//   },
//   phoneNumber: {
//     fontSize: 20,
//     fontFamily: font.semibold,
//     fontWeight: '600',
//     color: '#000000',
//     marginBottom: 8,
//   },
//   phoneSubtext: {
//     fontSize: 16,
//     fontFamily: font.regular,
//     fontWeight: '400',
//     color: '#666666',
//     marginBottom: 8,
//   },
//   verifiedText: {
//     fontSize: 16,
//     fontFamily: font.medium,
//     fontWeight: '500',
//     color: '#4CAF50',
//   },
//   deleteButton: {
//     padding: 12,
//     marginLeft: 16,
//   },
// });

// export default Verifyanddelete;









// import React, { useState, useEffect } from 'react';
// import { 
//   View, 
//   Text, 
//   TouchableOpacity, 
//   StyleSheet, 
//   Alert, 
//   StatusBar,
//   Dimensions 
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import Icon from 'react-native-vector-icons/Ionicons';
// import LinearGradient from 'react-native-linear-gradient';
// import { font } from '../../Assets/fonts';

// const Verifyanddelete = ({ navigation, route }) => {
//   const [dimensions, setDimensions] = useState(Dimensions.get('window'));
//   const [isEnabled, setIsEnabled] = useState(true); // ✅ Added toggle state
  
//   const { phoneNumber = '+44 7700 900123' } = route.params || {};
  
//   const { width: screenWidth } = dimensions;
//   const isTablet = screenWidth >= 768;

//   useEffect(() => {
//     const subscription = Dimensions.addEventListener('change', ({ window }) => {
//       setDimensions(window);
//     });
//     return () => subscription?.remove();
//   }, []);
  
//   const handleGoBack = () => {
//     navigation.goBack();
//   };

//   // ✅ Toggle handler
//   const handleToggle = () => {
//     if (isEnabled) {
//       Alert.alert(
//         'Disable 2FA',
//         'Are you sure you want to disable Two-Factor Authentication?',
//         [
//           { text: 'Cancel', style: 'cancel' },
//           {
//             text: 'Disable',
//             style: 'destructive',
//             onPress: () => {
//               setIsEnabled(false);
//               // Navigate back with reset
//               navigation.navigate('TwoFactorAuthentication', {
//                 verified: false,
//                 phoneNumber: '',
//                 resetState: true,
//               });
//             },
//           },
//         ]
//       );
//     } else {
//       setIsEnabled(true);
//     }
//   };

//   // ✅ Delete functionality
//   const handleDelete = () => {
//     Alert.alert(
//       'Remove Phone Number',
//       'Are you sure you want to remove this phone number?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Remove',
//           style: 'destructive',
//           onPress: () => {
//             navigation.navigate('TwoFactorAuthentication', {
//               verified: false,
//               phoneNumber: '',
//               resetState: true,
//             });
//           },
//         },
//       ]
//     );
//   };

//   const currentStyles = isTablet ? tabletStyles : styles;

//   // ✅ Custom Switch Component
//   const CustomSwitch = ({ value, onValueChange }) => (
//     <TouchableOpacity
//       style={[currentStyles.customSwitch, value ? currentStyles.switchOn : currentStyles.switchOff]}
//       onPress={onValueChange}
//       activeOpacity={0.8}
//     >
//       <LinearGradient
//         colors={['#CACACA', '#FBFBFB']}
//         start={{ x: 0.5, y: 0 }}
//         end={{ x: 0.5, y: 1 }}
//         style={[currentStyles.switchThumb, value ? currentStyles.thumbOn : currentStyles.thumbOff]}
//       />
//     </TouchableOpacity>
//   );

//   return (
//     <SafeAreaView style={currentStyles.container}>
//       <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />

//       {/* Content */}
//       <View style={currentStyles.content}>
//         {/* ✅ UPDATED: Toggle Section with functional button */}
//         <View style={currentStyles.toggleSection}>
//           <Text style={currentStyles.toggleTitle}>Two-Factor Authentication</Text>
//           <CustomSwitch value={isEnabled} onValueChange={handleToggle} />
//         </View>

//         {/* Verified Information Box */}
//         <View style={currentStyles.verifiedBox}>
//           <Text style={currentStyles.verifiedDescription}>
//             2FA via SMS is active. A 4-digit code will be sent to your phone for every login. This adds an extra layer of protection to your account.
//           </Text>
//         </View>

//         {/* Phone Number Display with Delete */}
//         <View style={currentStyles.phoneContainer}>
//           <View style={currentStyles.phoneInfoBox}>
//             <View style={currentStyles.phoneTextContainer}>
//               <Text style={currentStyles.phoneNumber}>{phoneNumber}</Text>
//               <Text style={currentStyles.phoneSubtext}>Codes are by text message</Text>
//               <Text style={currentStyles.verifiedText}>Verified</Text>
//             </View>
//             <TouchableOpacity onPress={handleDelete} style={currentStyles.deleteButton}>
//               <Icon name="trash-outline" size={isTablet ? 26 : 24} color="#E74C3C" />
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// };

// // ==========================================
// // MOBILE STYLES
// // ==========================================
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F5F5F5',
//   },
//   content: {
//     flex: 1,
//     paddingHorizontal: 20,
//     paddingTop: 24,
//   },
//   toggleSection: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 24,
//     paddingVertical: 4,
//   },
//   toggleTitle: {
//     fontSize: 16,
//     fontFamily: font.medium,
//     fontWeight: '500',
//     color: '#000000',
//     flex: 1,
//   },
//   customSwitch: {
//     width: 50,
//     height: 26,
//     borderRadius: 6,
//     padding: 2,
//     justifyContent: 'center',
//   },
//   switchOn: { 
//     backgroundColor: '#A7C257' 
//   },
//   switchOff: { 
//     backgroundColor: '#E3E3E3' 
//   },
//   switchThumb: { 
//     width: 18, 
//     height: 18, 
//     borderRadius: 3 
//   },
//   thumbOn: { 
//     alignSelf: 'flex-end' 
//   },
//   thumbOff: { 
//     alignSelf: 'flex-start' 
//   },
//   verifiedBox: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 8,
//     padding: 16,
//     marginBottom: 16,
//   },
//   verifiedDescription: {
//     fontSize: 14,
//     fontFamily: font.regular,
//     fontWeight: '400',
//     color: '#000000',
//     lineHeight: 21,
//   },
//   phoneContainer: {
//     marginBottom: 24,
//   },
//   phoneInfoBox: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 8,
//     padding: 16,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   phoneTextContainer: {
//     flex: 1,
//   },
//   phoneNumber: {
//     fontSize: 16,
//     fontFamily: font.semibold,
//     fontWeight: '600',
//     color: '#000000',
//     marginBottom: 6,
//   },
//   phoneSubtext: {
//     fontSize: 13,
//     fontFamily: font.regular,
//     fontWeight: '400',
//     color: '#666666',
//     marginBottom: 6,
//   },
//   verifiedText: {
//     fontSize: 13,
//     fontFamily: font.medium,
//     fontWeight: '500',
//     color: '#4CAF50',
//   },
//   deleteButton: {
//     padding: 8,
//     marginLeft: 12,
//   },
// });

// // ==========================================
// // TABLET STYLES
// // ==========================================
// const tabletStyles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F5F5F5',
//   },
//   content: {
//     flex: 1,
//     paddingHorizontal: 60,
//     paddingTop: 40,
//     maxWidth: 800,
//     alignSelf: 'center',
//     width: '100%',
//   },
//   toggleSection: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 30,
//     paddingVertical: 4,
//   },
//   toggleTitle: {
//     fontSize: 22,
//     fontFamily: font.semibold,
//     fontWeight: '600',
//     color: '#000000',
//     flex: 1,
//   },
//   customSwitch: {
//     width: 70,
//     height: 34,
//     borderRadius: 8,
//     padding: 3,
//     justifyContent: 'center',
//   },
//   switchOn: { 
//     backgroundColor: '#A7C257' 
//   },
//   switchOff: { 
//     backgroundColor: '#E3E3E3' 
//   },
//   switchThumb: { 
//     width: 24, 
//     height: 24, 
//     borderRadius: 3 
//   },
//   thumbOn: { 
//     alignSelf: 'flex-end' 
//   },
//   thumbOff: { 
//     alignSelf: 'flex-start' 
//   },
//   verifiedBox: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 12,
//     padding: 24,
//     marginBottom: 24,
//   },
//   verifiedDescription: {
//     fontSize: 18,
//     fontFamily: font.regular,
//     fontWeight: '400',
//     color: '#000000',
//     lineHeight: 28,
//   },
//   phoneContainer: {
//     marginBottom: 36,
//   },
//   phoneInfoBox: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 12,
//     padding: 24,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   phoneTextContainer: {
//     flex: 1,
//   },
//   phoneNumber: {
//     fontSize: 20,
//     fontFamily: font.semibold,
//     fontWeight: '600',
//     color: '#000000',
//     marginBottom: 8,
//   },
//   phoneSubtext: {
//     fontSize: 16,
//     fontFamily: font.regular,
//     fontWeight: '400',
//     color: '#666666',
//     marginBottom: 8,
//   },
//   verifiedText: {
//     fontSize: 16,
//     fontFamily: font.medium,
//     fontWeight: '500',
//     color: '#4CAF50',
//   },
//   deleteButton: {
//     padding: 12,
//     marginLeft: 16,
//   },
// });

// export default Verifyanddelete;





import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  StatusBar,
  Dimensions 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { font } from '../../Assets/fonts';

const Verifyanddelete = ({ navigation, route }) => {
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));
  const [isEnabled, setIsEnabled] = useState(true);
  const [showPhoneNumber, setShowPhoneNumber] = useState(true); // ✅ State to control phone number visibility
  
  const { phoneNumber = '+44 7700 900123' } = route.params || {};
  
  const { width: screenWidth } = dimensions;
  const isTablet = screenWidth >= 768;

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(window);
    });
    return () => subscription?.remove();
  }, []);
  
  const handleGoBack = () => {
    navigation.goBack();
  };

  // ✅ Toggle handler - Just toggle on/off, no navigation
  const handleToggle = () => {
    setIsEnabled(!isEnabled);
  };

  // ✅ Delete functionality - Just hide the phone number
  const handleDelete = () => {
    setShowPhoneNumber(false);
  };

  const currentStyles = isTablet ? tabletStyles : styles;

  // ✅ Custom Switch Component
  const CustomSwitch = ({ value, onValueChange }) => (
    <TouchableOpacity
      style={[currentStyles.customSwitch, value ? currentStyles.switchOn : currentStyles.switchOff]}
      onPress={onValueChange}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={['#CACACA', '#FBFBFB']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={[currentStyles.switchThumb, value ? currentStyles.thumbOn : currentStyles.thumbOff]}
      />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={currentStyles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />

      {/* Content */}
      <View style={currentStyles.content}>
        {/* ✅ Toggle Section with direct action */}
        <View style={currentStyles.toggleSection}>
          <Text style={currentStyles.toggleTitle}>Two-Factor Authentication</Text>
          <CustomSwitch value={isEnabled} onValueChange={handleToggle} />
        </View>

        {/* Verified Information Box */}
        <View style={currentStyles.verifiedBox}>
          <Text style={currentStyles.verifiedDescription}>
            2FA via SMS is active. A 4-digit code will be sent to your phone for every login. This adds an extra layer of protection to your account.
          </Text>
        </View>

        {/* Phone Number Display with Delete */}
        {showPhoneNumber && (
          <View style={currentStyles.phoneContainer}>
            <View style={currentStyles.phoneInfoBox}>
              <View style={currentStyles.phoneTextContainer}>
                <Text style={currentStyles.phoneNumber}>{phoneNumber}</Text>
                <Text style={currentStyles.phoneSubtext}>Codes are by text message</Text>
                <Text style={currentStyles.verifiedText}>Verified</Text>
              </View>
              <TouchableOpacity onPress={handleDelete} style={currentStyles.deleteButton}>
                <Icon name="trash-outline" size={isTablet ? 26 : 24} color="#E74C3C" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

// ==========================================
// MOBILE STYLES
// ==========================================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  toggleSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
    paddingVertical: 4,
  },
  toggleTitle: {
    fontSize: 16,
    fontFamily: font.medium,
    fontWeight: '500',
    color: '#000000',
    flex: 1,
  },
  customSwitch: {
    width: 50,
    height: 26,
    borderRadius: 6,
    padding: 2,
    justifyContent: 'center',
  },
  switchOn: { 
    backgroundColor: '#A7C257' 
  },
  switchOff: { 
    backgroundColor: '#E3E3E3' 
  },
  switchThumb: { 
    width: 18, 
    height: 18, 
    borderRadius: 3 
  },
  thumbOn: { 
    alignSelf: 'flex-end' 
  },
  thumbOff: { 
    alignSelf: 'flex-start' 
  },
  verifiedBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  verifiedDescription: {
    fontSize: 14,
    fontFamily: font.regular,
    fontWeight: '400',
    color: '#000000',
    lineHeight: 21,
  },
  phoneContainer: {
    marginBottom: 24,
  },
  phoneInfoBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  phoneTextContainer: {
    flex: 1,
  },
  phoneNumber: {
    fontSize: 16,
    fontFamily: font.semibold,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 6,
  },
  phoneSubtext: {
    fontSize: 13,
    fontFamily: font.regular,
    fontWeight: '400',
    color: '#666666',
    marginBottom: 6,
  },
  verifiedText: {
    fontSize: 13,
    fontFamily: font.medium,
    fontWeight: '500',
    color: '#4CAF50',
  },
  deleteButton: {
    padding: 8,
    marginLeft: 12,
  },
});

// ==========================================
// TABLET STYLES
// ==========================================
const tabletStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
    paddingHorizontal: 60,
    paddingTop: 40,
    maxWidth: 800,
    alignSelf: 'center',
    width: '100%',
  },
  toggleSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 30,
    paddingVertical: 4,
  },
  toggleTitle: {
    fontSize: 22,
    fontFamily: font.semibold,
    fontWeight: '600',
    color: '#000000',
    flex: 1,
  },
  customSwitch: {
    width: 70,
    height: 34,
    borderRadius: 8,
    padding: 3,
    justifyContent: 'center',
  },
  switchOn: { 
    backgroundColor: '#A7C257' 
  },
  switchOff: { 
    backgroundColor: '#E3E3E3' 
  },
  switchThumb: { 
    width: 24, 
    height: 24, 
    borderRadius: 3 
  },
  thumbOn: { 
    alignSelf: 'flex-end' 
  },
  thumbOff: { 
    alignSelf: 'flex-start' 
  },
  verifiedBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
  },
  verifiedDescription: {
    fontSize: 18,
    fontFamily: font.regular,
    fontWeight: '400',
    color: '#000000',
    lineHeight: 28,
  },
  phoneContainer: {
    marginBottom: 36,
  },
  phoneInfoBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  phoneTextContainer: {
    flex: 1,
  },
  phoneNumber: {
    fontSize: 20,
    fontFamily: font.semibold,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 8,
  },
  phoneSubtext: {
    fontSize: 16,
    fontFamily: font.regular,
    fontWeight: '400',
    color: '#666666',
    marginBottom: 8,
  },
  verifiedText: {
    fontSize: 16,
    fontFamily: font.medium,
    fontWeight: '500',
    color: '#4CAF50',
  },
  deleteButton: {
    padding: 12,
    marginLeft: 16,
  },
});

export default Verifyanddelete;