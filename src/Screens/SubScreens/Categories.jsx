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
  ActivityIndicator,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { font } from '../../Assets/fonts';
import { IMAGES_URL } from '../../constant/constant'; // ✅ Import IMAGES_URL

const Categories = ({ route }) => { // ✅ Add route prop
  const [searchQuery, setSearchQuery] = useState('');
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));
  
  // ✅ Get categories from navigation params
  const categoriesFromAPI = route?.params?.categories || [];
  
  const { width: screenWidth } = dimensions;
  const isTablet = screenWidth >= 768;

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(window);
    });
    return () => subscription?.remove();
  }, []);

  // ✅ Log received data
  useEffect(() => {
    console.log('📦 Categories received in Categories screen:', categoriesFromAPI);
  }, [categoriesFromAPI]);

  // ✅ Transform API data to match your component's format
  const categoriesData = useMemo(() => {
    if (!categoriesFromAPI || categoriesFromAPI.length === 0) {
      // Return empty array if no data
      return [];
    }

    return categoriesFromAPI.map(category => ({
      id: category.categoryId || category.id,
      name: category.categoryName || category.name || 'Unknown Category',
      products: category.productCount || 0, // Adjust based on your API response
      image: category.imageName 
        ? `${IMAGES_URL}/products/${category.imageName}` 
        : 'https://via.placeholder.com/300', // Fallback image
    }));
  }, [categoriesFromAPI]);

  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) {
      return [...categoriesData].sort((a, b) => 
        a.name.toLowerCase().localeCompare(b.name.toLowerCase())
      );
    }

    const query = searchQuery.toLowerCase().trim();
    
    const matchedCategories = categoriesData.filter(category =>
      category.name.toLowerCase().includes(query)
    );

    return matchedCategories.sort((a, b) => {
      const aName = a.name.toLowerCase();
      const bName = b.name.toLowerCase();
      
      const aStartsWith = aName.startsWith(query);
      const bStartsWith = bName.startsWith(query);
      
      if (aStartsWith && !bStartsWith) return -1;
      if (!aStartsWith && bStartsWith) return 1;
      
      return aName.localeCompare(bName);
    });
  }, [searchQuery, categoriesData]);

  const currentStyles = isTablet ? tabletStyles : styles;
  const numColumns = isTablet ? 3 : 2;



  const renderCategoryItem = ({ item }) => (
    <TouchableOpacity style={currentStyles.categoryItem}>
      <View style={currentStyles.imageContainer}>
        <Image 
          source={{ uri: item.image }} // ✅ Fixed: Added { uri: ... }
          style={currentStyles.categoryImage}
        />
      </View>
      <Text style={currentStyles.categoryName} numberOfLines={2}>
        {item.name}
      </Text>
      <Text style={currentStyles.productCount}>
        {item.products} Product{item.products !== 1 ? 's' : ''}
      </Text>
    </TouchableOpacity>
  );
  const handleSearchChange = (text) => {
    setSearchQuery(text);
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  // ✅ Show loading if no data received yet
  if (!categoriesFromAPI || categoriesFromAPI.length === 0) {
    return (
      <View style={[currentStyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#648F00" />
        <Text style={currentStyles.noResultsText}>Loading categories...</Text>
      </View>
    );
  }

  return (
    <View style={currentStyles.container}>
      <View style={currentStyles.searchContainer}>
        <TextInput
          style={currentStyles.searchInput}
          placeholder="Search Category"
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={handleSearchChange}
          autoCorrect={false}
          autoCapitalize="none"
        />
        {searchQuery ? (
          <TouchableOpacity onPress={clearSearch} style={currentStyles.clearButton}>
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
          {filteredCategories.length} category{filteredCategories.length !== 1 ? 'ies' : 'y'} found
        </Text>
      )}

      <FlatList
        data={filteredCategories}
        renderItem={renderCategoryItem}
        // keyExtractor={item => item.id.toString()}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        numColumns={numColumns}
        key={numColumns}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={currentStyles.gridContainer}
        columnWrapperStyle={filteredCategories.length > 1 ? currentStyles.row : null}
        extraData={searchQuery}
      />

      {searchQuery && filteredCategories.length === 0 && (
        <View style={currentStyles.noResultsContainer}>
          <Ionicons name="search-outline" size={isTablet ? 72 : 48} color="#ccc" />
          <Text style={currentStyles.noResultsText}>No categories found</Text>
          <Text style={currentStyles.noResultsSubtext}>Try searching with different keywords</Text>
        </View>
      )}
    </View>
  );
};

// ==========================================
// MOBILE STYLES (Keep exactly as is)
// ==========================================
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f5f5f5', 
    paddingHorizontal: 16 
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: 6,
    marginVertical: 12,
    elevation: 2,
    marginHorizontal: 25,
    height: 25,
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    fontWeight: '400',
    fontFamily: font.regular,
    color: '#717171',
    paddingVertical: 0,
    textAlignVertical: 'center',
  },
  searchIcon: { 
    fontSize: 14,
    marginLeft: 10 
  },
  clearButton: {
    padding: 4,
    marginLeft: 6,
  },
  resultsText: {
    fontSize: 14,
    fontFamily: font.medium,
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: '500',
  },
  gridContainer: { 
    paddingBottom: 20 
  },
  row: { 
    justifyContent: 'space-between' 
  },
  categoryItem: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 3,
    marginTop: -13,
    width: '48%',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },
  imageContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    overflow: 'hidden',
    marginBottom: 12,
    elevation: 6,
    borderColor: "#D9D9D9",
    borderWidth: 5,
  },
  categoryImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  categoryName: {
    fontSize: 14,
    fontFamily: font.medium,
    fontWeight: '500',
    color: 'black',
    textAlign: 'center',
    marginBottom: 4,
    lineHeight: 20,
  },
  productCount: {
    fontSize: 12,
    fontWeight: '400',
    fontFamily: font.regular,
    color: '#454545',
    textAlign: 'center',
    lineHeight: 12,
  },
  noResultsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  noResultsText: {
    fontSize: 18,
    fontFamily: font.semibold,
    fontWeight: '600',
    color: '#666',
    marginTop: 16,
    marginBottom: 8,
  },
  noResultsSubtext: {
    fontSize: 14,
    fontFamily: font.regular,
    color: '#999',
    textAlign: 'center',
  },
});

// ==========================================
// TABLET STYLES (Keep exactly as is)
// ==========================================
const tabletStyles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f5f5f5', 
    paddingHorizontal: 40 
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 15,
    marginVertical: 25,
    marginHorizontal: 40,
    height: 60,
    maxWidth: 600,
    alignSelf: 'center',
  },
  searchInput: {
    flex: 1,
    fontSize: 22,
    fontFamily: font.regular,
    color: '#333',
    paddingVertical: 0,
    textAlignVertical: 'center',
  },
  searchIcon: { 
    fontSize: 26,
    marginLeft: 15 
  },
  clearButton: {
    padding: 8,
    marginLeft: 10,
  },
  resultsText: {
    fontSize: 18,
    fontFamily: font.medium,
    color: '#666',
    textAlign: 'center',
    marginBottom: 15,
    fontWeight: '500',
  },
  gridContainer: { 
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  row: { 
    justifyContent: 'space-between',
    marginHorizontal: -10,
  },
  categoryItem: {
    borderRadius: 15,
    padding: 20,
    marginBottom: 25,
    marginTop: 0,
    width: '31%',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    marginHorizontal: 10,
  },
  imageContainer: {
    width: 150,
    height: 150,
    borderRadius: 75,
    overflow: 'hidden',
    marginBottom: 18,
    elevation: 8,
    borderColor: "#D9D9D9",
    borderWidth: 6,
  },
  categoryImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  categoryName: {
    fontSize: 22,
    fontFamily: font.semibold,
    fontWeight: '600',
    color: 'black',
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 24,
  },
  productCount: {
    fontSize: 17,
    fontFamily: font.regular,
    color: '#666',
    textAlign: 'center',
    lineHeight: 18,
  },
  noResultsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  noResultsText: {
    fontSize: 26,
    fontFamily: font.semibold,
    fontWeight: '600',
    color: '#666',
    marginTop: 25,
    marginBottom: 12,
  },
  noResultsSubtext: {
    fontSize: 18,
    fontFamily: font.regular,
    color: '#999',
    textAlign: 'center',
  },
});

export default Categories;