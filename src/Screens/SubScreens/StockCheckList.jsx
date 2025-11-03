


// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   TextInput,
//   FlatList,
//   Image,
//   Dimensions,
// } from 'react-native';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import LinearGradient from 'react-native-linear-gradient';
// import { useCart } from '../../Context/CartContext';
// import { font } from '../../Assets/fonts';  // ✅ Added font import
// import PlusIcon from '../../Assets/Images/PlusIcon.svg';
// import Delete from '../../Assets/Images/Delete.svg';
// import Minusicon from '../../Assets/Images/minusicon.svg';

// const StockCheckList = ({navigation}) => {
//   const [searchText, setSearchText] = useState('');
//   const [selectedItems, setSelectedItems] = useState(new Set());
//   const [dimensions, setDimensions] = useState(Dimensions.get('window'));

//   const { width: screenWidth } = dimensions;
//   const isTablet = screenWidth >= 768;

//   useEffect(() => {
//     const subscription = Dimensions.addEventListener('change', ({ window }) => {
//       setDimensions(window);
//     });
//     return () => subscription?.remove();
//   }, []);
  
//   const { addToCart, incrementItem, decrementItem, removeItem, getItemQuantity } = useCart();

//   const products = [
//     {
//       id: '1',
//       name: 'Willow Butter Case',
//       tags: ['Spice Bazaar', 'East End'],
//       price: '£9.49',
//       packSize: '48 x 4.5"',
//       image: 'https://images.unsplash.com/photo-1589985269047-0dbf5a7da5d2?w=100&h=100&fit=crop',
//     },
//     {
//       id: '2',
//       name: 'Cheese 70 30 Majestic Single',
//       tags: ['Spice Bazaar', 'East End'],
//       price: '£9.49',
//       packSize: '48 x 4.5"',
//       image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=100&h=100&fit=crop',
//     },
//     {
//       id: '3',
//       name: 'Premium Organic Honey',
//       tags: ['Natural Foods', 'Organic'],
//       price: '£12.99',
//       packSize: '24 x 8oz',
//       image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=100&h=100&fit=crop',
//     },
//     {
//       id: '4',
//       name: 'Artisan Sourdough Bread',
//       tags: ['Bakery', 'Fresh'],
//       price: '£4.99',
//       packSize: '12 loaves',
//       image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=100&h=100&fit=crop',
//     },
//     {
//       id: '5',
//       name: 'Sea Salt Crackers',
//       tags: ['Snacks', 'Premium'],
//       price: '£3.49',
//       packSize: '36 x 150g',
//       image: 'https://images.unsplash.com/photo-1595475038665-8a6d7efea2cd?w=100&h=100&fit=crop',
//     },
//   ];

//   const filteredProducts = products.filter(product =>
//     product.name.toLowerCase().includes(searchText.toLowerCase()),
//   );

//   const handleAddToCart = (product) => {
//     addToCart(product);
//   };

//   const handleIncrement = (productId) => {
//     incrementItem(productId);
//   };

//   const handleDecrement = (productId) => {
//     decrementItem(productId);
//   };

//   const handleRemove = (productId) => {
//     removeItem(productId);
//   };

//   const toggleSelection = itemId => {
//     const newSelection = new Set(selectedItems);
//     const currentQuantity = getItemQuantity(itemId);
    
//     if (newSelection.has(itemId)) {
//       newSelection.delete(itemId);
//       if (currentQuantity > 0) {
//         handleRemove(itemId);
//       }
//     } else {
//       newSelection.add(itemId);
//       if (currentQuantity === 0) {
//         const product = products.find(p => p.id === itemId);
//         handleAddToCart(product);
//       }
//     }
//     setSelectedItems(newSelection);
//   };

//   const updateQuantity = (itemId, change) => {
//     const currentQuantity = getItemQuantity(itemId);
//     const newQuantity = currentQuantity + change;
    
//     if (newQuantity <= 0) {
//       const newSelection = new Set(selectedItems);
//       newSelection.delete(itemId);
//       setSelectedItems(newSelection);
//       handleRemove(itemId);
//     } else if (change > 0) {
//       handleIncrement(itemId);
//     } else {
//       handleDecrement(itemId);
//     }
//   };

//   const currentStyles = isTablet ? tabletStyles : styles;

//   const renderProductItem = ({ item }) => {
//     const isSelected = selectedItems.has(item.id);
//     const quantity = getItemQuantity(item.id);

//     return (
//       <View style={currentStyles.productItem}>
//         <TouchableOpacity
//           style={currentStyles.mainRow}
//           onPress={() => toggleSelection(item.id)}
//           activeOpacity={0.7}
//         >
//           <View style={currentStyles.productLeft}>
//             <View style={currentStyles.checkbox}>
//               {isSelected ? (
//                 <View style={currentStyles.checkboxSelected}>
//                   <Ionicons name="checkmark" size={isTablet ? 20 : 15} color="#fff" />
//                 </View>
//               ) : (
//                 <View style={currentStyles.checkboxUnselected} />
//               )}
//             </View>
//             <View style={currentStyles.productInfo}>
//               <Text style={currentStyles.productName}>{item.name}</Text>
//               <View style={currentStyles.tagsContainer}>
//                 {item.tags.map((tag, index) => (
//                   <View key={index} style={currentStyles.tag}>
//                     <Text style={currentStyles.tagText}>{tag}</Text>
//                   </View>
//                 ))}
//               </View>
//             </View>
//           </View>
//         </TouchableOpacity>

//         {isSelected && (
//           <View style={currentStyles.expandedSection}>
//             <View style={currentStyles.expandedContent}>
//               <TouchableOpacity
//                 onPress={() => navigation.navigate('SingleProduct', { product: item })}
//               >
//                 <Image source={{ uri: item.image }} style={currentStyles.productImage} />
//               </TouchableOpacity>
//               <View style={currentStyles.expandedInfo}>
//                 <Text style={currentStyles.packSizeText}>
//             Pack Size:{' '}
//             <Text style={{ fontWeight: '700', color:"black" }}>{item.packSize}</Text>
//           </Text>

//                 <Text style={currentStyles.expandedPrice}>{item.price}</Text>
//               </View>
//               <View style={currentStyles.counterContainer}>
//                 {quantity === 1 ? (
//                   <TouchableOpacity
//                     style={currentStyles.deleteButton}
//                     onPress={() => updateQuantity(item.id, -1)}
//                   >
//                     <Delete width={isTablet ? 24 : 20} height={isTablet ? 24 : 20} />
//                   </TouchableOpacity>
//                 ) : (
//                   <TouchableOpacity
//                     style={currentStyles.counterButton}
//                     onPress={() => updateQuantity(item.id, -1)}
//                   >
//                     <Minusicon width={isTablet ? 24 : 15} height={isTablet ? 24 : 15} />
//                   </TouchableOpacity>
//                 )}
//                 <Text style={currentStyles.counterText}>{quantity}</Text>
//                 <TouchableOpacity
//                   style={currentStyles.counterButtonAdd}
//                   onPress={() => updateQuantity(item.id, 1)}
//                 >
//                   <PlusIcon width={isTablet ? 24 :15} height={isTablet ? 24 :15} />
//                 </TouchableOpacity>
//               </View>
//             </View>
//           </View>
//         )}
//       </View>
//     );
//   };

//   return (
//     <View style={currentStyles.container}>
//       <View style={currentStyles.searchContainer}>
//         <View style={currentStyles.searchBar}>
//           <TextInput
//             style={currentStyles.searchInput}
//             placeholder="Search Brand"
//             value={searchText}
//             onChangeText={setSearchText}
//             placeholderTextColor="#717171"
//           />
//           <Ionicons name="search-outline" size={isTablet ? 26 : 18} color="#999" />
//         </View>
//       </View>

//       <FlatList
//         data={filteredProducts}
//         renderItem={renderProductItem}
//         keyExtractor={item => item.id}
//         style={currentStyles.productList}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={{ 
//           paddingBottom: 100, 
//           paddingHorizontal: isTablet ? 40 : 12 
//         }}
//       />

//       <View style={currentStyles.cartButtonContainer}>
//         <TouchableOpacity 
//           onPress={() => {
//             console.log('Navigating to Cart...');
//             navigation.navigate('BottomTabs', { screen: 'Cart' });
//           }}
//           activeOpacity={0.8}
//           style={{ borderRadius: 8 }}
//         >
//           <LinearGradient
//             colors={['#455625', '#97BC51']}
//             start={{ x: 0, y: 0 }}
//             end={{ x: 1, y: 0 }}
//             style={currentStyles.cartButton}
//           >
//             <Text style={currentStyles.cartButtonText}>View Cart</Text>
//           </LinearGradient>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// // ==========================================
// // MOBILE STYLES
// // ==========================================
// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#fff' },
//   searchContainer: {
//     paddingHorizontal: 30,
//     paddingTop: 15,
//     paddingBottom: 12,
//     backgroundColor: '#FFFFFF',
//   },
//   searchBar: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     paddingHorizontal: 12,
//     paddingVertical: 4,
//     borderWidth: 1,
//     borderColor: '#e8e8e8',
//   },
//   searchInput: { 
//     flex: 1, 
//     fontSize: 12, 
//     fontWeight:400,
//     fontFamily: font.regular,  // ✅ Added
//     color: '#333', 
//     paddingVertical: 0 
//   },
//   productList: { flex: 1, backgroundColor: '#fff' },
//   productItem: {
//     backgroundColor: '#FAFAFA',
//     borderRadius: 12,
//     marginBottom: 12,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 1,
//   },
//   mainRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 16,
//     paddingVertical: 8,
//   },
//   productLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
//   checkbox: { marginRight: 14 },
//   checkboxSelected: {
//     width: 20,
//     height: 20,
//     borderRadius: 10,
//     backgroundColor: '#A7C257',
//     borderWidth: 2,
//     borderColor: '#d0d0d0',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   checkboxUnselected: {
//     width: 25,
//     height: 25,
//     borderRadius: 10,
//     backgroundColor: '#C3C3C3',
//     borderWidth: 2,
//     borderColor: '#d0d0d0',
//   },
//   productInfo: { flex: 1 },
//   productName: {
//     paddingLeft: 25,
//     fontSize: 16,
//     fontFamily: font.medium,  // ✅ Added
//     fontWeight: '500',
//     color: '#000',
//     marginBottom: 8,
//     lineHeight: 20,
//   },
//   tagsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingLeft: 35 },
//   tag: {
//     backgroundColor: '#f5f5f5',
//     paddingHorizontal: 10,
//     paddingVertical: 4,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: 'black',
//   },
//   tagText: { 
//     fontSize: 10, 
//     fontFamily: font.medium,  // ✅ Added
//     color: 'black', 
//     fontWeight: '500' 
//   },
//   expandedSection: {
//     paddingHorizontal: 16,
//     paddingBottom: 12,
//     paddingTop: 12,
//   },
//   expandedContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },
//   productImage: {
//     width: 60,
//     height: 60,
//     borderRadius: 8,
//     backgroundColor: '#f0f0f0',
//   },
//   expandedInfo: { flex: 1, marginHorizontal: 12 },
//   packSizeText: { 
//     fontSize: 12, 
//     fontFamily: font.regular,  // ✅ Added
//     color: '#666', 
//     fontWeight: '400', 
//     marginBottom: 2 
//   },
//   expandedPrice: { 
//     fontSize: 18, 
//     fontFamily: font.semibold,  // ✅ Added
//     fontWeight: '600', 
//     color: '#000' 
//   },
//   counterContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#D9D9D9',
//     borderRadius: 8,
//     paddingHorizontal: 4,
//     paddingVertical: 2,
//   },
//   counterButton: {
//     backgroundColor: '#A7C257',
//     width: 28,
//     height: 28,
//     borderRadius: 6,
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#e0e0e0',
//   },
//   deleteButton: {
//     backgroundColor: '#D9D9D9',
//     width: 28,
//     height: 28,
//     borderRadius: 6,
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#e0e0e0',
//   },
//   counterButtonText: { 
//     fontSize: 16, 
//     fontFamily: font.semibold,  // ✅ Added
//     fontWeight: '600', 
//     color: '#333' 
//   },
//   counterButtonAdd: {
//     backgroundColor: '#A7C257',
//     width: 28,
//     height: 28,
//     borderRadius: 6,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   counterButtonTextAdd: { 
//     fontSize: 16, 
//     fontFamily: font.semibold,  // ✅ Added
//     fontWeight: '600', 
//     color: '#fff' 
//   },
//   counterText: {
//     fontSize: 16,
//     fontFamily: font.semibold,  // ✅ Added
//     fontWeight: '600',
//     color: '#333',
//     marginHorizontal: 12,
//     minWidth: 20,
//     textAlign: 'center',
//   },
//   cartButtonContainer: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     paddingHorizontal: 16,
//     paddingTop: 12,
//     paddingBottom: 22,
//     borderTopWidth: 1,
//     borderTopColor: '#f0f0f0',
//   },
//   cartButton: {
//     paddingVertical: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//     justifyContent: 'center',
//     elevation: 2,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//   },
//   cartButtonText: { 
//     color: '#fff', 
//     fontSize: 18, 
//     fontFamily: font.semibold,  // ✅ Added
//     fontWeight: '600' 
//   },
// });

// // ==========================================
// // TABLET STYLES
// // ==========================================
// const tabletStyles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#fff' },
//   searchContainer: {
//     paddingHorizontal: 60,
//     paddingTop: 25,
//     paddingBottom: 40,
//     backgroundColor: '#FFFFFF',
//   },
//   searchBar: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     borderRadius: 14,
//     paddingHorizontal: 18,
//     paddingVertical: 15,
//     borderWidth: 1,
//     borderColor: '#e8e8e8',
//   },
//   searchInput: { 
//     flex: 1, 
//     fontSize: 22, 
//     fontFamily: font.regular,  // ✅ Added
//     color: '#333', 
//     paddingVertical: 0 
//   },
//   productList: { flex: 1, backgroundColor: '#fff' },
//   productItem: {
//     backgroundColor: '#FAFAFA',
//     borderRadius: 16,
//     marginBottom: 20,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.12,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   mainRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 24,
//     paddingVertical: 16,
//   },
//   productLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
//   checkbox: { marginRight: 20 },
//   checkboxSelected: {
//     width: 32,
//     height: 32,
//     borderRadius: 16,
//     backgroundColor: '#A7C257',
//     borderWidth: 2,
//     borderColor: '#d0d0d0',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   checkboxUnselected: {
//     width: 32,
//     height: 32,
//     borderRadius: 16,
//     backgroundColor: '#C3C3C3',
//     borderWidth: 2,
//     borderColor: '#d0d0d0',
//   },
//   productInfo: { flex: 1 },
//   productName: {
//     paddingLeft: 35,
//     fontSize: 22,
//     fontFamily: font.semibold,  // ✅ Added
//     fontWeight: '600',
//     color: '#000',
//     marginBottom: 12,
//     lineHeight: 28,
//   },
//   tagsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, paddingLeft: 45 },
//   tag: {
//     backgroundColor: '#f5f5f5',
//     paddingHorizontal: 14,
//     paddingVertical: 6,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: 'black',
//   },
//   tagText: { 
//     fontSize: 14, 
//     fontFamily: font.medium,  // ✅ Added
//     color: 'black', 
//     fontWeight: '500' 
//   },
//   expandedSection: {
//     paddingHorizontal: 24,
//     paddingBottom: 20,
//     paddingTop: 16,
//   },
//   expandedContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },
//   productImage: {
//     width: 100,
//     height: 100,
//     borderRadius: 12,
//     backgroundColor: '#f0f0f0',
//   },
//   expandedInfo: { flex: 1, marginHorizontal: 20 },
//   packSizeText: { 
//     fontSize: 16, 
//     fontFamily: font.medium,  // ✅ Added
//     color: '#666', 
//     fontWeight: '500', 
//     marginBottom: 6 
//   },
//   expandedPrice: { 
//     fontSize: 26, 
//     fontFamily: font.bold,  // ✅ Added
//     fontWeight: '700', 
//     color: '#000' 
//   },
//   counterContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#D9D9D9',
//     borderRadius: 10,
//     paddingHorizontal: 6,
//     paddingVertical: 4,
//   },
//   counterButton: {
//     backgroundColor: '#A7C257',
//     width: 40,
//     height: 40,
//     borderRadius: 8,
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#e0e0e0',
//   },
//   deleteButton: {
//     backgroundColor: '#D9D9D9',
//     width: 40,
//     height: 40,
//     borderRadius: 8,
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#e0e0e0',
//   },
//   counterButtonText: { 
//     fontSize: 20, 
//     fontFamily: font.semibold,  // ✅ Added
//     fontWeight: '600', 
//     color: '#333' 
//   },
//   counterButtonAdd: {
//     backgroundColor: '#A7C257',
//     width: 40,
//     height: 40,
//     borderRadius: 8,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   counterButtonTextAdd: { 
//     fontSize: 20, 
//     fontFamily: font.semibold,  // ✅ Added
//     fontWeight: '600', 
//     color: '#fff' 
//   },
//   counterText: {
//     fontSize: 22,
//     fontFamily: font.bold,  // ✅ Added
//     fontWeight: '700',
//     color: '#333',
//     marginHorizontal: 16,
//     minWidth: 30,
//     textAlign: 'center',
//   },
//   cartButtonContainer: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     paddingHorizontal: 40,
//     paddingTop: 20,
//     paddingBottom: 30,
//     borderTopWidth: 1,
//     borderTopColor: '#f0f0f0',
//     backgroundColor: '#fff',
//   },
//   cartButton: {
//     paddingVertical: 18,
//     borderRadius: 12,
//     alignItems: 'center',
//     justifyContent: 'center',
//     elevation: 3,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 3 },
//     shadowOpacity: 0.15,
//     shadowRadius: 6,
//   },
//   cartButtonText: { 
//     color: '#fff', 
//     fontSize: 22, 
//     fontFamily: font.semibold,  // ✅ Added
//     fontWeight: '600' 
//   },
// });

// export default StockCheckList;





import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  FlatList,
  Image,
  Dimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { useCart } from '../../Context/CartContext';
import { font } from '../../Assets/fonts';  // ✅ Added font import
import PlusIcon from '../../Assets/Images/PlusIcon.svg';
import Delete from '../../Assets/Images/Delete.svg';
import Minusicon from '../../Assets/Images/minusicon.svg';

const StockCheckList = ({navigation}) => {
  const [searchText, setSearchText] = useState('');
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));

  const { width: screenWidth } = dimensions;
  const isTablet = screenWidth >= 768;

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(window);
    });
    return () => subscription?.remove();
  }, []);
  
  const { addToCart, incrementItem, decrementItem, removeItem, getItemQuantity } = useCart();

  const products = [
    {
      id: '1',
      name: 'Willow Butter Case',
      tags: ['Spice Bazaar', 'East End'],
      price: '£9.49',
      packSize: '48 x 4.5"',
      image: 'https://images.unsplash.com/photo-1589985269047-0dbf5a7da5d2?w=100&h=100&fit=crop',
    },
    {
      id: '2',
      name: 'Cheese 70 30 Majestic Single',
      tags: ['Spice Bazaar', 'East End'],
      price: '£9.49',
      packSize: '48 x 4.5"',
      image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=100&h=100&fit=crop',
    },
    {
      id: '3',
      name: 'Premium Organic Honey',
      tags: ['Natural Foods', 'Organic'],
      price: '£12.99',
      packSize: '24 x 8oz',
      image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=100&h=100&fit=crop',
    },
    {
      id: '4',
      name: 'Artisan Sourdough Bread',
      tags: ['Bakery', 'Fresh'],
      price: '£4.99',
      packSize: '12 loaves',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=100&h=100&fit=crop',
    },
    {
      id: '5',
      name: 'Sea Salt Crackers',
      tags: ['Snacks', 'Premium'],
      price: '£3.49',
      packSize: '36 x 150g',
      image: 'https://images.unsplash.com/photo-1595475038665-8a6d7efea2cd?w=100&h=100&fit=crop',
    },
  ];

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchText.toLowerCase()),
  );

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const handleIncrement = (productId) => {
    incrementItem(productId);
  };

  const handleDecrement = (productId) => {
    decrementItem(productId);
  };

  const handleRemove = (productId) => {
    decrementItem(productId);
  };

  const toggleSelection = itemId => {
    const newSelection = new Set(selectedItems);
    const currentQuantity = getItemQuantity(itemId);
    
    if (newSelection.has(itemId)) {
      newSelection.delete(itemId);
      if (currentQuantity > 0) {
        handleRemove(itemId);
      }
    } else {
      newSelection.add(itemId);
      if (currentQuantity === 0) {
        const product = products.find(p => p.id === itemId);
        handleAddToCart(product);
      }
    }
    setSelectedItems(newSelection);
  };

  const updateQuantity = (itemId, change) => {
    const currentQuantity = getItemQuantity(itemId);
    const newQuantity = currentQuantity + change;
    
    if (newQuantity <= 0) {
      const newSelection = new Set(selectedItems);
      newSelection.delete(itemId);
      setSelectedItems(newSelection);
      handleRemove(itemId);
    } else if (change > 0) {
      handleIncrement(itemId);
    } else {
      handleDecrement(itemId);
    }
  };

  const currentStyles = isTablet ? tabletStyles : styles;

  const renderProductItem = ({ item }) => {
    const isSelected = selectedItems.has(item.id);
    const quantity = getItemQuantity(item.id);

    return (
      <View style={currentStyles.productItem}>
        <TouchableOpacity
          style={currentStyles.mainRow}
          onPress={() => toggleSelection(item.id)}
          activeOpacity={0.7}
        >
          <View style={currentStyles.productLeft}>
            <View style={currentStyles.checkbox}>
              {isSelected ? (
                <View style={currentStyles.checkboxSelected}>
                  <Ionicons name="checkmark" size={isTablet ? 20 : 15} color="#fff" />
                </View>
              ) : (
                <View style={currentStyles.checkboxUnselected} />
              )}
            </View>
            <View style={currentStyles.productInfo}>
              <Text style={currentStyles.productName}>{item.name}</Text>
              <View style={currentStyles.tagsContainer}>
                {item.tags.map((tag, index) => (
                  <View key={index} style={currentStyles.tag}>
                    <Text style={currentStyles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </TouchableOpacity>

        {isSelected && (
          <View style={currentStyles.expandedSection}>
            <View style={currentStyles.expandedContent}>
              <TouchableOpacity
                onPress={() => navigation.navigate('SingleProduct', { product: item })}
              >
                <Image source={{ uri: item.image }} style={currentStyles.productImage} />
              </TouchableOpacity>
              <View style={currentStyles.expandedInfo}>
                <Text style={currentStyles.packSizeText}>
            Pack Size:{' '}
            <Text style={{ fontWeight: '700', color:"black" }}>{item.packSize}</Text>
          </Text>

                <Text style={currentStyles.expandedPrice}>{item.price}</Text>
              </View>
              <View style={currentStyles.counterContainer}>
                {quantity === 1 ? (
                  <TouchableOpacity
                    style={currentStyles.deleteButton}
                    onPress={() => updateQuantity(item.id, -1)}
                  >
                    <Delete width={isTablet ? 24 : 20} height={isTablet ? 24 : 20} />
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    style={currentStyles.counterButton}
                    onPress={() => updateQuantity(item.id, -1)}
                  >
                    <Minusicon width={isTablet ? 25 : 15} height={isTablet ? 25 : 15} />
                  </TouchableOpacity>
                )}
                <Text style={currentStyles.counterText}>{quantity}</Text>
                <TouchableOpacity
                  style={currentStyles.counterButtonAdd}
                  onPress={() => updateQuantity(item.id, 1)}
                >
                  <PlusIcon width={isTablet ? 25 :15} height={isTablet ? 25 :15} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={currentStyles.container}>
      <View style={currentStyles.searchContainer}>
        <View style={currentStyles.searchBar}>
          <TextInput
            style={currentStyles.searchInput}
            placeholder="Search Brand"
            value={searchText}
            onChangeText={setSearchText}
            placeholderTextColor="#717171"
          />
          <Ionicons name="search-outline" size={isTablet ? 26 : 18} color="#999" />
        </View>
      </View>

      <FlatList
        data={filteredProducts}
        renderItem={renderProductItem}
        keyExtractor={item => item.id}
        style={currentStyles.productList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ 
          paddingBottom: 100, 
          paddingHorizontal: isTablet ? 40 : 12 
        }}
      />

      <View style={currentStyles.cartButtonContainer}>
        <TouchableOpacity 
          onPress={() => {
            console.log('Navigating to Cart...');
            navigation.navigate('BottomTabs', { screen: 'Cart' });
          }}
          activeOpacity={0.8}
          style={{ borderRadius: 8 }}
        >
          <LinearGradient
            colors={['#455625', '#97BC51']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={currentStyles.cartButton}
          >
            <Text style={currentStyles.cartButtonText}>View Cart</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ==========================================
// MOBILE STYLES
// ==========================================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  searchContainer: {
    paddingHorizontal: 30,
    paddingTop: 15,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#e8e8e8',
  },
  searchInput: { 
    flex: 1, 
    fontSize: 12, 
    fontWeight:400,
    fontFamily: font.regular,  // ✅ Added
    color: '#333', 
    paddingVertical: 0 
  },
  productList: { flex: 1, backgroundColor: '#fff' },
  productItem: {
    backgroundColor: '#FAFAFA',
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  mainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  productLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  checkbox: { marginRight: 14 },
  checkboxSelected: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#A7C257',
    borderWidth: 2,
    borderColor: '#d0d0d0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxUnselected: {
    width: 25,
    height: 25,
    borderRadius: 10,
    backgroundColor: '#C3C3C3',
    borderWidth: 2,
    borderColor: '#d0d0d0',
  },
  productInfo: { flex: 1 },
  productName: {
    paddingLeft: 25,
    fontSize: 16,
    fontFamily: font.medium,  // ✅ Added
    fontWeight: '500',
    color: '#000',
    marginBottom: 8,
    lineHeight: 20,
  },
  tagsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingLeft: 35 },
  tag: {
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'black',
  },
  tagText: { 
    fontSize: 10, 
    fontFamily: font.medium,  // ✅ Added
    color: 'black', 
    fontWeight: '500' 
  },
  expandedSection: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    paddingTop: 12,
  },
  expandedContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
  expandedInfo: { flex: 1, marginHorizontal: 12 },
  packSizeText: { 
    fontSize: 12, 
    fontFamily: font.regular,  // ✅ Added
    color: '#666', 
    fontWeight: '400', 
    marginBottom: 2 
  },
  expandedPrice: { 
    fontSize: 18, 
    fontFamily: font.semibold,  // ✅ Added
    fontWeight: '600', 
    color: '#000' 
  },
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D9D9D9',
    borderRadius: 8,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  counterButton: {
    backgroundColor: '#A7C257',
    width: 28,
    height: 28,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  deleteButton: {
    backgroundColor: '#D9D9D9',
    width: 28,
    height: 28,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  counterButtonText: { 
    fontSize: 16, 
    fontFamily: font.semibold,  // ✅ Added
    fontWeight: '600', 
    color: '#333' 
  },
  counterButtonAdd: {
    backgroundColor: '#A7C257',
    width: 28,
    height: 28,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterButtonTextAdd: { 
    fontSize: 16, 
    fontFamily: font.semibold,  // ✅ Added
    fontWeight: '600', 
    color: '#fff' 
  },
  counterText: {
    fontSize: 16,
    fontFamily: font.semibold,  // ✅ Added
    fontWeight: '600',
    color: '#333',
    marginHorizontal: 12,
    minWidth: 20,
    textAlign: 'center',
  },
  cartButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 22,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  cartButton: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cartButtonText: { 
    color: '#fff', 
    fontSize: 18, 
    fontFamily: font.semibold,  // ✅ Added
    fontWeight: '600' 
  },
});

// ==========================================
// TABLET STYLES
// ==========================================
const tabletStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  searchContainer: {
    paddingHorizontal: 60,
    paddingTop: 25,
    paddingBottom: 40,
    backgroundColor: '#FFFFFF',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 15,
    borderWidth: 1,
    borderColor: '#e8e8e8',
  },
  searchInput: { 
    flex: 1, 
    fontSize: 22, 
    fontFamily: font.regular,  // ✅ Added
    color: '#333', 
    paddingVertical: 0 
  },
  productList: { flex: 1, backgroundColor: '#fff' },
  productItem: {
    backgroundColor: '#FAFAFA',
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 2,
  },
  mainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  productLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  checkbox: { marginRight: 20 },
  checkboxSelected: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#A7C257',
    borderWidth: 2,
    borderColor: '#d0d0d0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxUnselected: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#C3C3C3',
    borderWidth: 2,
    borderColor: '#d0d0d0',
  },
  productInfo: { flex: 1 },
  productName: {
    paddingLeft: 35,
    fontSize: 22,
    fontFamily: font.semibold,  // ✅ Added
    fontWeight: '600',
    color: '#000',
    marginBottom: 12,
    lineHeight: 28,
  },
  tagsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, paddingLeft: 45 },
  tag: {
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'black',
  },
  tagText: { 
    fontSize: 14, 
    fontFamily: font.medium,  // ✅ Added
    color: 'black', 
    fontWeight: '500' 
  },
  expandedSection: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    paddingTop: 16,
  },
  expandedContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  productImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
  },
  expandedInfo: { flex: 1, marginHorizontal: 20 },
  packSizeText: { 
    fontSize: 16, 
    fontFamily: font.medium,  // ✅ Added
    color: '#666', 
    fontWeight: '500', 
    marginBottom: 6 
  },
  expandedPrice: { 
    fontSize: 26, 
    fontFamily: font.bold,  // ✅ Added
    fontWeight: '700', 
    color: '#000' 
  },
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D9D9D9',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  counterButton: {
    backgroundColor: '#A7C257',
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  deleteButton: {
    backgroundColor: '#D9D9D9',
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  counterButtonText: { 
    fontSize: 20, 
    fontFamily: font.semibold,  // ✅ Added
    fontWeight: '600', 
    color: '#333' 
  },
  counterButtonAdd: {
    backgroundColor: '#A7C257',
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterButtonTextAdd: { 
    fontSize: 20, 
    fontFamily: font.semibold,  // ✅ Added
    fontWeight: '600', 
    color: '#fff' 
  },
  counterText: {
    fontSize: 22,
    fontFamily: font.bold,  // ✅ Added
    fontWeight: '700',
    color: '#333',
    marginHorizontal: 16,
    minWidth: 30,
    textAlign: 'center',
  },
  cartButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 40,
    paddingTop: 20,
    paddingBottom: 30,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    backgroundColor: '#fff',
  },
  cartButton: {
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  cartButtonText: { 
    color: '#fff', 
    fontSize: 22, 
    fontFamily: font.semibold,  // ✅ Added
    fontWeight: '600' 
  },
});

export default StockCheckList;