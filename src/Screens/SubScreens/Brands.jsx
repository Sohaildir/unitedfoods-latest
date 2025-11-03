

// import React, { useState, useMemo, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   TouchableOpacity,
//   Image,
//   TextInput,
//   Dimensions,
// } from 'react-native';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import Brandarrow from '../../Assets/Images/Brandarrow.png';

// const Brands = () => {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [dimensions, setDimensions] = useState(Dimensions.get('window'));

//   const { width: screenWidth, height: screenHeight } = dimensions;
//   const isTablet = screenWidth >= 768;
//   const isLandscape = screenWidth > screenHeight;

//   useEffect(() => {
//     const subscription = Dimensions.addEventListener('change', ({ window }) => {
//       setDimensions(window);
//     });
//     return () => subscription?.remove();
//   }, []);

//   const brandsData = [
//     {
//       id: 1,
//       name: 'Naymat',
//       products: 62,
//       logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop',
//     },
//     {
//       id: 2,
//       name: 'Heera',
//       products: 62,
//       logo: 'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=100&h=100&fit=crop',
//     },
//     {
//       id: 3,
//       name: 'East End',
//       products: 62,
//       logo: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=100&h=100&fit=crop',
//     },
//     {
//       id: 4,
//       name: 'Balah',
//       products: 62,
//       logo: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=100&h=100&fit=crop',
//     },
//     {
//       id: 5,
//       name: 'Pasco',
//       products: 62,
//       logo: 'https://images.unsplash.com/photo-1567306301408-9b74779a11af?w=100&h=100&fit=crop',
//     },
//     {
//       id: 6,
//       name: 'Majestic',
//       products: 62,
//       logo: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop',
//     },
//     {
//       id: 7,
//       name: 'Zafco',
//       products: 62,
//       logo: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=100&h=100&fit=crop',
//     },
//     {
//       id: 8,
//       name: 'Satco',
//       products: 62,
//       logo: 'https://images.unsplash.com/photo-1544736150-6e4c999de2a5?w=100&h=100&fit=crop',
//     },
//     {
//       id: 9,
//       name: 'Heinz',
//       products: 62,
//       logo: 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=100&h=100&fit=crop',
//     },
//     {
//       id: 10,
//       name: 'KTC',
//       products: 62,
//       logo: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=100&h=100&fit=crop',
//     },
//     {
//       id: 11,
//       name: 'Sanders',
//       products: 62,
//       logo: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=100&h=100&fit=crop',
//     },
//     {
//       id: 12,
//       name: 'Banana Leaf',
//       products: 62,
//       logo: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=100&h=100&fit=crop',
//     },
//   ];

//   const filteredBrands = useMemo(() => {
//     if (!searchQuery.trim()) {
//       return [...brandsData].sort((a, b) =>
//         a.name.toLowerCase().localeCompare(b.name.toLowerCase()),
//       );
//     }

//     const query = searchQuery.toLowerCase().trim();
//     const matchedBrands = brandsData.filter(brand =>
//       brand.name.toLowerCase().includes(query),
//     );

//     return matchedBrands.sort((a, b) => {
//       const aName = a.name.toLowerCase();
//       const bName = b.name.toLowerCase();
//       const aStartsWith = aName.startsWith(query);
//       const bStartsWith = bName.startsWith(query);
//       if (aStartsWith && !bStartsWith) return -1;
//       if (!aStartsWith && bStartsWith) return 1;
//       return aName.localeCompare(bName);
//     });
//   }, [searchQuery]);

//   let currentStyles = styles;
//   if (isTablet && !isLandscape) {
//     currentStyles = tabletStyles;
//   } else if (isTablet && isLandscape) {
//     currentStyles = tabletLandscapeStyles;
//   }

//   const renderBrandItem = ({ item }) => (
//     <TouchableOpacity style={currentStyles.brandItem}>
//       <View style={currentStyles.brandContent}>
//         <Image source={{ uri: item.logo }} style={currentStyles.brandLogo} />
//         <View style={currentStyles.brandInfo}>
//           <Text style={currentStyles.brandName}>{item.name}</Text>
//           <Text style={currentStyles.productCount}>
//             {item.products} Products
//           </Text>
//         </View>
//       </View>
//       <Image
//         source={Brandarrow}
//         style={isTablet ? { width: 15, height: 23 } : { width: 7, height: 13 }}
//       />
//     </TouchableOpacity>
//   );

//   return (
//     <View style={currentStyles.container}>
//       <View style={currentStyles.searchContainer}>
//         <TextInput
//           style={currentStyles.searchInput}
//           placeholder="Search Brand"
//           placeholderTextColor="#999"
//           value={searchQuery}
//           onChangeText={setSearchQuery}
//           autoCorrect={false}
//           autoCapitalize="none"
//         />
//         {searchQuery ? (
//           <TouchableOpacity
//             onPress={() => setSearchQuery('')}
//             style={currentStyles.clearButton}
//           >
//             <Ionicons name="close" size={isTablet ? 22 : 16} color="#999" />
//           </TouchableOpacity>
//         ) : (
//           <Ionicons
//             name="search"
//             size={isTablet ? 26 : 20}
//             color="#999"
//             style={currentStyles.searchIcon}
//           />
//         )}
//       </View>

//       {searchQuery && (
//         <Text style={currentStyles.resultsText}>
//           {filteredBrands.length} brand{filteredBrands.length !== 1 ? 's' : ''}{' '}
//           found
//         </Text>
//       )}

// <FlatList
//   key={isTablet && isLandscape ? 'landscape' : 'portrait'} // ✅ Add this line
//   data={filteredBrands}
//   renderItem={renderBrandItem}
//   keyExtractor={item => item.id.toString()}
//   showsVerticalScrollIndicator={false}
//   contentContainerStyle={currentStyles.listContainer}
//   extraData={searchQuery}
//   numColumns={isTablet && isLandscape ? 2 : 1}
// />

//       {searchQuery && filteredBrands.length === 0 && (
//         <View style={currentStyles.noResultsContainer}>
//           <Ionicons
//             name="search-outline"
//             size={isTablet ? 72 : 48}
//             color="#ccc"
//           />
//           <Text style={currentStyles.noResultsText}>No brands found</Text>
//           <Text style={currentStyles.noResultsSubtext}>
//             Try searching with different keywords
//           </Text>
//         </View>
//       )}
//     </View>
//   );
// };

// // ==========================================
// // MOBILE STYLES (Original)
// // ==========================================
// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f8f8f8' },
//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     borderRadius: 16,
//     paddingHorizontal: 6,
//     marginVertical: 12,
//     elevation: 2,
//     marginHorizontal: 30,
//     height: 30,
//   },
//   searchInput: {
//     flex: 1,
//     fontSize: 12,
//     color: '#333',
//     paddingVertical: 0,
//     textAlignVertical: 'center',
//   },
//   searchIcon: { fontSize: 16, marginLeft: 10 },
//   clearButton: { padding: 4, marginLeft: 6 },
//   resultsText: {
//     fontSize: 14,
//     color: '#666',
//     textAlign: 'center',
//     marginBottom: 8,
//     fontWeight: '500',
//   },
//   listContainer: { paddingHorizontal: 16, paddingBottom: 20 },
//   brandItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     paddingVertical: 5,
//     paddingHorizontal: 16,
//     marginBottom: 8,
//     borderRadius: 8,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.05,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   brandContent: { flex: 1, flexDirection: 'row', alignItems: 'center' },
//   brandLogo: {
//     width: 40,
//     height: 40,
//     borderRadius: 8,
//     marginRight: 16,
//     backgroundColor: '#f0f0f0',
//   },
//   brandInfo: { flex: 1 },
//   brandName: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#333',
//     marginBottom: 4,
//   },
//   productCount: { fontSize: 12, color: '#666' },
//   noResultsContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingTop: 60,
//   },
//   noResultsText: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#666',
//     marginTop: 16,
//     marginBottom: 8,
//   },
//   noResultsSubtext: { fontSize: 14, color: '#999', textAlign: 'center' },
// });

// // ==========================================
// // TABLET PORTRAIT STYLES
// // ==========================================
// const tabletStyles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f8f8f8' },
//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     borderRadius: 20,
//     paddingHorizontal: 15,
//     marginVertical: 30,
//     elevation: 3,
//     marginHorizontal: 60,
//     height: 60,
//     maxWidth: 600,
//     alignSelf: 'center',
//   },
//   searchInput: {
//     flex: 1,
//     fontSize: 22,
//     color: '#333',
//     paddingVertical: 0,
//     textAlignVertical: 'center',
//   },
//   searchIcon: { fontSize: 29, marginLeft: 15 },
//   clearButton: { padding: 8, marginLeft: 10 },
//   resultsText: {
//     fontSize: 18,
//     color: '#666',
//     textAlign: 'center',
//     marginBottom: 15,
//     fontWeight: '500',
//   },
//   listContainer: {
//     paddingHorizontal: 40,
//     paddingBottom: 30,
//     maxWidth: 800,
//     alignSelf: 'center',
//     width: '100%',
//   },
//   brandItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     paddingVertical: 18,
//     paddingHorizontal: 25,
//     marginBottom: 15,
//     borderRadius: 12,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.08,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   brandContent: { flex: 1, flexDirection: 'row', alignItems: 'center' },
//   brandLogo: {
//     width: 100,
//     height: 100,
//     borderRadius: 12,
//     marginRight: 25,
//     backgroundColor: '#f0f0f0',
//   },
//   brandInfo: { flex: 1 },
//   brandName: {
//     fontSize: 28,
//     fontWeight: '600',
//     color: '#333',
//     marginBottom: 6,
//   },
//   productCount: { fontSize: 22, color: '#666' },
//   noResultsContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingTop: 100,
//   },
//   noResultsText: {
//     fontSize: 26,
//     fontWeight: '600',
//     color: '#666',
//     marginTop: 25,
//     marginBottom: 12,
//   },
//   noResultsSubtext: { fontSize: 18, color: '#999', textAlign: 'center' },
// });

// // ==========================================
// // TABLET LANDSCAPE STYLES (NEW)
// // ==========================================
// const tabletLandscapeStyles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f8f8f8' },
//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     borderRadius: 20,
//     paddingHorizontal: 15,
//     marginVertical: 20,
//     elevation: 3,
//     marginHorizontal: 100,
//     height: 60,
//     maxWidth: 900,
//     alignSelf: 'center',
//   },
//   searchInput: {
//     flex: 1,
//     fontSize: 20,
//     color: '#333',
//     paddingVertical: 0,
//     textAlignVertical: 'center',
//   },
//   searchIcon: { fontSize: 26, marginLeft: 15 },
//   clearButton: { padding: 8, marginLeft: 10 },
//   resultsText: {
//     fontSize: 18,
//     color: '#666',
//     textAlign: 'center',
//     marginBottom: 15,
//     fontWeight: '500',
//   },
//   listContainer: {
//     paddingHorizontal: 30,
//     paddingBottom: 40,
//     maxWidth: 1000,
//     alignSelf: 'center',
//     width: '100%',
//   },
//   brandItem: {
//     flex: 1, // ✅ takes half width for 2 columns
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     paddingVertical: 20,
//     paddingHorizontal: 20,
//     margin: 8,
//     borderRadius: 12,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.08,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   brandContent: { flex: 1, flexDirection: 'row', alignItems: 'center' },
//   brandLogo: {
//     width: 80,
//     height: 80,
//     borderRadius: 12,
//     marginRight: 20,
//     backgroundColor: '#f0f0f0',
//   },
//   brandInfo: { flex: 1 },
//   brandName: {
//     fontSize: 22,
//     fontWeight: '600',
//     color: '#333',
//     marginBottom: 4,
//   },
//   productCount: { fontSize: 18, color: '#666' },
//   noResultsContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingTop: 80,
//   },
//   noResultsText: {
//     fontSize: 24,
//     fontWeight: '600',
//     color: '#666',
//     marginTop: 20,
//     marginBottom: 10,
//   },
//   noResultsSubtext: { fontSize: 16, color: '#999', textAlign: 'center' },
// });

// export default Brands;



import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  TextInput,
  Dimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { font } from '../../Assets/fonts';  // ✅ Added font import
import Brandarrow from '../../Assets/Images/Brandarrow.png';

const Brands = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));

  const { width: screenWidth, height: screenHeight } = dimensions;
  const isTablet = screenWidth >= 768;
  const isLandscape = screenWidth > screenHeight;

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(window);
    });
    return () => subscription?.remove();
  }, []);

  const brandsData = [
    {
      id: 1,
      name: 'Naymat',
      products: 62,
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop',
    },
    {
      id: 2,
      name: 'Heera',
      products: 62,
      logo: 'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=100&h=100&fit=crop',
    },
    {
      id: 3,
      name: 'East End',
      products: 62,
      logo: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=100&h=100&fit=crop',
    },
    {
      id: 4,
      name: 'Balah',
      products: 62,
      logo: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=100&h=100&fit=crop',
    },
    {
      id: 5,
      name: 'Pasco',
      products: 62,
      logo: 'https://images.unsplash.com/photo-1567306301408-9b74779a11af?w=100&h=100&fit=crop',
    },
    {
      id: 6,
      name: 'Majestic',
      products: 62,
      logo: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop',
    },
    {
      id: 7,
      name: 'Zafco',
      products: 62,
      logo: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=100&h=100&fit=crop',
    },
    {
      id: 8,
      name: 'Satco',
      products: 62,
      logo: 'https://images.unsplash.com/photo-1544736150-6e4c999de2a5?w=100&h=100&fit=crop',
    },
    {
      id: 9,
      name: 'Heinz',
      products: 62,
      logo: 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=100&h=100&fit=crop',
    },
    {
      id: 10,
      name: 'KTC',
      products: 62,
      logo: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=100&h=100&fit=crop',
    },
    {
      id: 11,
      name: 'Sanders',
      products: 62,
      logo: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=100&h=100&fit=crop',
    },
    {
      id: 12,
      name: 'Banana Leaf',
      products: 62,
      logo: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=100&h=100&fit=crop',
    },
  ];

  const filteredBrands = useMemo(() => {
    if (!searchQuery.trim()) {
      return [...brandsData].sort((a, b) =>
        a.name.toLowerCase().localeCompare(b.name.toLowerCase()),
      );
    }

    const query = searchQuery.toLowerCase().trim();
    const matchedBrands = brandsData.filter(brand =>
      brand.name.toLowerCase().includes(query),
    );

    return matchedBrands.sort((a, b) => {
      const aName = a.name.toLowerCase();
      const bName = b.name.toLowerCase();
      const aStartsWith = aName.startsWith(query);
      const bStartsWith = bName.startsWith(query);
      if (aStartsWith && !bStartsWith) return -1;
      if (!aStartsWith && bStartsWith) return 1;
      return aName.localeCompare(bName);
    });
  }, [searchQuery]);

  let currentStyles = styles;
  if (isTablet && !isLandscape) {
    currentStyles = tabletStyles;
  } else if (isTablet && isLandscape) {
    currentStyles = tabletLandscapeStyles;
  }

  const renderBrandItem = ({ item }) => (
    <TouchableOpacity style={currentStyles.brandItem}>
      <View style={currentStyles.brandContent}>
        <Image source={{ uri: item.logo }} style={currentStyles.brandLogo} />
        <View style={currentStyles.brandInfo}>
          <Text style={currentStyles.brandName}>{item.name}</Text>
          <Text style={currentStyles.productCount}>
            {item.products} Products
          </Text>
        </View>
      </View>
      <Image
        source={Brandarrow}
        style={isTablet ? { width: 15, height: 23 } : { width: 7, height: 13 }}
      />
    </TouchableOpacity>
  );

  return (
    <View style={currentStyles.container}>
      <View style={currentStyles.searchContainer}>
        <TextInput
          style={currentStyles.searchInput}
          placeholder="Search Brand"
          placeholderTextColor="#717171"
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCorrect={false}
          autoCapitalize="none"
        />
        {searchQuery ? (
          <TouchableOpacity
            onPress={() => setSearchQuery('')}
            style={currentStyles.clearButton}
          >
            <Ionicons name="close" size={isTablet ? 22 : 16} color="#999" />
          </TouchableOpacity>
        ) : (
          <Ionicons
            name="search"
            size={isTablet ? 26 : 20}
            color="#7E7E7E"
            style={currentStyles.searchIcon}
          />
        )}
      </View>

      {searchQuery && (
        <Text style={currentStyles.resultsText}>
          {filteredBrands.length} brand{filteredBrands.length !== 1 ? 's' : ''}{' '}
          found
        </Text>
      )}

<FlatList
  key={isTablet && isLandscape ? 'landscape' : 'portrait'}
  data={filteredBrands}
  renderItem={renderBrandItem}
  keyExtractor={item => item.id.toString()}
  showsVerticalScrollIndicator={false}
  contentContainerStyle={currentStyles.listContainer}
  extraData={searchQuery}
  numColumns={isTablet && isLandscape ? 2 : 1}
/>

      {searchQuery && filteredBrands.length === 0 && (
        <View style={currentStyles.noResultsContainer}>
          <Ionicons
            name="search-outline"
            size={isTablet ? 72 : 48}
            color="#ccc"
          />
          <Text style={currentStyles.noResultsText}>No brands found</Text>
          <Text style={currentStyles.noResultsSubtext}>
            Try searching with different keywords
          </Text>
        </View>
      )}
    </View>
  );
};

// ==========================================
// MOBILE STYLES
// ==========================================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: 6,
    marginVertical: 12,
    elevation: 2,
    marginHorizontal: 30,
    height: 30,
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    fontWeight:400,
    fontFamily: font.regular,  // ✅ Added
    color: '#333',
    paddingVertical: 0,
    textAlignVertical: 'center',
  },
  searchIcon: { fontSize: 14, marginLeft: 10 },
  clearButton: { padding: 4, marginLeft: 6 },
  resultsText: {
    fontSize: 14,
    fontFamily: font.medium,  // ✅ Added
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: '500',
  },
  listContainer: { paddingHorizontal: 16, paddingBottom: 20 },
  brandItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 5,
    paddingHorizontal: 16,
    marginBottom: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  brandContent: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  brandLogo: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 16,
    backgroundColor: '#f0f0f0',
  },
  brandInfo: { flex: 1 },
  brandName: {
    fontSize: 14,
    fontFamily: font.medium,  // ✅ Added
    fontWeight: '500',
    color: 'black',
    marginBottom: 4,
  },
  productCount: { 
    fontSize: 12, 
    fontWeight:400,
    fontFamily: font.regular,  // ✅ Added
    color: '#454545' 
  },
  noResultsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  noResultsText: {
    fontSize: 18,
    fontFamily: font.semibold,  // ✅ Added
    fontWeight: '600',
    color: '#666',
    marginTop: 16,
    marginBottom: 8,
  },
  noResultsSubtext: { 
    fontSize: 14, 
    fontFamily: font.regular,  // ✅ Added
    color: '#999', 
    textAlign: 'center' 
  },
});

// ==========================================
// TABLET PORTRAIT STYLES
// ==========================================
const tabletStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 15,
    marginVertical: 30,
    elevation: 3,
    marginHorizontal: 60,
    height: 60,
    maxWidth: 600,
    alignSelf: 'center',
  },
  searchInput: {
    flex: 1,
    fontSize: 22,
    fontFamily: font.regular,  // ✅ Added
    color: '#333',
    paddingVertical: 0,
    textAlignVertical: 'center',
  },
  searchIcon: { fontSize: 29, marginLeft: 15 },
  clearButton: { padding: 8, marginLeft: 10 },
  resultsText: {
    fontSize: 18,
    fontFamily: font.medium,  // ✅ Added
    color: '#666',
    textAlign: 'center',
    marginBottom: 15,
    fontWeight: '500',
  },
  listContainer: {
    paddingHorizontal: 40,
    paddingBottom: 30,
    maxWidth: 800,
    alignSelf: 'center',
    width: '100%',
  },
  brandItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 18,
    paddingHorizontal: 25,
    marginBottom: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  brandContent: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  brandLogo: {
    width: 100,
    height: 100,
    borderRadius: 12,
    marginRight: 25,
    backgroundColor: '#f0f0f0',
  },
  brandInfo: { flex: 1 },
  brandName: {
    fontSize: 28,
    fontFamily: font.semibold,  // ✅ Added
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
  },
  productCount: { 
    fontSize: 22, 
    fontFamily: font.regular,  // ✅ Added
    color: '#666' 
  },
  noResultsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  noResultsText: {
    fontSize: 26,
    fontFamily: font.semibold,  // ✅ Added
    fontWeight: '600',
    color: '#666',
    marginTop: 25,
    marginBottom: 12,
  },
  noResultsSubtext: { 
    fontSize: 18, 
    fontFamily: font.regular,  // ✅ Added
    color: '#999', 
    textAlign: 'center' 
  },
});

// ==========================================
// TABLET LANDSCAPE STYLES
// ==========================================
const tabletLandscapeStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 15,
    marginVertical: 20,
    elevation: 3,
    marginHorizontal: 100,
    height: 60,
    maxWidth: 900,
    alignSelf: 'center',
  },
  searchInput: {
    flex: 1,
    fontSize: 20,
    fontFamily: font.regular,  // ✅ Added
    color: '#333',
    paddingVertical: 0,
    textAlignVertical: 'center',
  },
  searchIcon: { fontSize: 26, marginLeft: 15 },
  clearButton: { padding: 8, marginLeft: 10 },
  resultsText: {
    fontSize: 18,
    fontFamily: font.medium,  // ✅ Added
    color: '#666',
    textAlign: 'center',
    marginBottom: 15,
    fontWeight: '500',
  },
  listContainer: {
    paddingHorizontal: 30,
    paddingBottom: 40,
    maxWidth: 1000,
    alignSelf: 'center',
    width: '100%',
  },
  brandItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 20,
    paddingHorizontal: 20,
    margin: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  brandContent: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  brandLogo: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 20,
    backgroundColor: '#f0f0f0',
  },
  brandInfo: { flex: 1 },
  brandName: {
    fontSize: 22,
    fontFamily: font.semibold,  // ✅ Added
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  productCount: { 
    fontSize: 18, 
    fontFamily: font.regular,  // ✅ Added
    color: '#666' 
  },
  noResultsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 80,
  },
  noResultsText: {
    fontSize: 24,
    fontFamily: font.semibold,  // ✅ Added
    fontWeight: '600',
    color: '#666',
    marginTop: 20,
    marginBottom: 10,
  },
  noResultsSubtext: { 
    fontSize: 16, 
    fontFamily: font.regular,  // ✅ Added
    color: '#999', 
    textAlign: 'center' 
  },
});

export default Brands;