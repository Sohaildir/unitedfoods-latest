

import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Image,
  FlatList,
  Dimensions,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../Context/CartContext';
import { font } from '../Assets/fonts';
import productImage from '../Assets/Images/product.png';
import RowLogo from '../Assets/Images/RowLogo.svg';
import Rowbold from '../Assets/Images/rowbold.svg';
import FilterLogo from '../Assets/Images/FilterLogo.svg';
import RectLogo from '../Assets/Images/RectLogo.svg';
import Bgrid from '../Assets/Images/bgrid.svg';
import Delete from '../Assets/Images/Delete.svg';
import Ionicons from 'react-native-vector-icons/Ionicons';
import PlusIcon from '../Assets/Images/PlusIcon.svg';
import Minusicon from '../Assets/Images/minusicon.svg';
import { IMAGES_URL } from '../constant/constant';

const BrowseScreen = ({route }) => {
  const [searchText, setSearchText] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilter, setShowFilter] = useState(false);
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));
  const [loading, setLoading] = useState(false);

  const itemsPerPage = 20;
  const navigation = useNavigation();

  const {
    addToCart,
    incrementItem,
    decrementItem,
    removeItem,
    getItemQuantity,
  } = useCart();

  const { width: screenWidth, height: screenHeight } = dimensions;
  const isTablet = screenWidth >= 768;
  const isLandscape = screenWidth > screenHeight;

  const getGridColumns = () => {
    if (viewMode !== 'grid') return 1;
    if (isTablet && isLandscape) return 3;
    if (isTablet) return 2;
    return 2;
  };

  const numColumns = getGridColumns();

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(window);
    });
    return () => subscription?.remove();
  }, []);

  const productCategories = [
    { id: '1', name: 'Appetizers & Sides', productCount: 62, icon: '🍽️' },
    { id: '2', name: 'Beverages', productCount: 62, icon: '🥤' },
    { id: '3', name: 'Spices & Masalas', productCount: 45, icon: '🌶️' },
    { id: '4', name: 'Rice & Grains', productCount: 38, icon: '🍚' },
    { id: '5', name: 'Snacks', productCount: 52, icon: '🍿' },
    { id: '6', name: 'Dairy Products', productCount: 29, icon: '🥛' },
    { id: '7', name: 'Frozen Foods', productCount: 34, icon: '🧊' },
    { id: '8', name: 'Sweets & Desserts', productCount: 41, icon: '🍰' },
  ];

  const popularBrands = [
    { id: '1', name: 'Heera', productCount: 62, logo: 'H', color: '#6366F1' },
    {
      id: '2',
      name: 'East End',
      productCount: 38,
      logo: 'EE',
      color: '#0EA5E9',
    },
    { id: '3', name: 'Balah', productCount: 25, logo: 'B', color: '#F59E0B' },
    { id: '4', name: 'Naymat', productCount: 42, logo: 'N', color: '#EF4444' },
    { id: '5', name: 'Shan', productCount: 33, logo: 'S', color: '#10B981' },
    {
      id: '6',
      name: 'National',
      productCount: 41,
      logo: 'N',
      color: '#8B5CF6',
    },
    {
      id: '7',
      name: 'United Foods',
      productCount: 55,
      logo: 'UF',
      color: '#F97316',
    },
    { id: '8', name: 'Laziza', productCount: 28, logo: 'L', color: '#EC4899' },
  ];

  const newArrivalsFromAPI = route?.params?.newArrivals || [];

  const transformAPIProducts = apiProducts => {
    return apiProducts.map((product, index) => ({
      id: (product.productID || index).toString(),
      name: product.productName || 'Unknown Product',
      description: product.productDescription || '',
      unit: product.unit || 'N/A',
      price:
        product.price && product.price > 0
          ? `£${product.price.toFixed(2)}`
          : '£0.00',
      brand: product.brandName || 'Unknown Brand',
      categoryName: product.categoryName || 'N/A',
      image: product.imageName
        ? { uri: `${IMAGES_URL}/products/${product.imageName}` }
        : productImage,
    }));
  };

  const products = useMemo(() => {
    if (newArrivalsFromAPI.length > 0) {
      console.log('✅ Displaying API products:', newArrivalsFromAPI.length);
      return transformAPIProducts(newArrivalsFromAPI);
    }

    console.log('ℹ️ No API data, using hardcoded products');
  }, [newArrivalsFromAPI]);

  useEffect(() => {
    if (newArrivalsFromAPI.length > 0) {
      console.log(
        '📦 Received new arrivals from API:',
        newArrivalsFromAPI.length,
      );
      console.log('📊 First product:', newArrivalsFromAPI[0]);
    }
  }, [newArrivalsFromAPI]);

  const filteredProducts = useMemo(() => {
    if (!searchText.trim()) return products;
    return products.filter(
      product =>
        product.name.toLowerCase().includes(searchText.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchText.toLowerCase()) ||
        product.categoryName.toLowerCase().includes(searchText.toLowerCase()),
    );
  }, [products, searchText]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  const renderCategoryItem = ({ item }) => (
    <TouchableOpacity
      style={
        isTablet
          ? tabletStyles.horizontalCategoryItem
          : styles.horizontalCategoryItem
      }
    >
      <View style={isTablet ? tabletStyles.categoryIcon : styles.categoryIcon}>
        <Text
          style={isTablet ? tabletStyles.categoryEmoji : styles.categoryEmoji}
        >
          {item.icon}
        </Text>
      </View>
      <View style={{ paddingLeft: 15, paddingTop: 10 }}>
        <Text
          style={
            isTablet
              ? tabletStyles.horizontalCategoryName
              : styles.horizontalCategoryName
          }
        >
          {item.name}
        </Text>
        <Text
          style={
            isTablet
              ? tabletStyles.horizontalCategoryCount
              : styles.horizontalCategoryCount
          }
        >
          {item.productCount} Products
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderBrandItem = ({ item }) => (
    <TouchableOpacity
      style={
        isTablet ? tabletStyles.horizontalBrandItem : styles.horizontalBrandItem
      }
    >
      <View
        style={[
          isTablet ? tabletStyles.brandLogo : styles.brandLogo,
          { backgroundColor: item.color },
        ]}
      >
        <Text
          style={isTablet ? tabletStyles.brandLogoText : styles.brandLogoText}
        >
          {item.logo}
        </Text>
      </View>
      <View>
        <Text
          style={
            isTablet
              ? tabletStyles.horizontalBrandName
              : styles.horizontalBrandName
          }
        >
          {item.name}
        </Text>
        <Text
          style={
            isTablet
              ? tabletStyles.horizontalBrandCount
              : styles.horizontalBrandCount
          }
        >
          {item.productCount} Products
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderProductCard = ({ item }) => {
    const quantity = getItemQuantity(item.id);

    if (viewMode === 'list') {
      return (
        <View style={isTablet ? tabletStyles.listCard : styles.listCard}>
          <Image
            source={item.image}
            style={isTablet ? tabletStyles.listImage : styles.listImage}
          />
          <View style={{ flex: 1, justifyContent: 'space-between' }}>
            <View>
            <Text
                style={isTablet ? tabletStyles.listProductName : styles.listProductName}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {item.name.length > 24 ? item.name.substring(0, 21) + '..' : item.name}
              </Text>
              <View style={isTablet ? tabletStyles.listAttributesRow : styles.listAttributesRow}>
                <Text
                  style={
                    isTablet ? tabletStyles.listAttributeTag : styles.listAttributeTag
                  }
                >
                  {item.brand}
                </Text>
                <Text
                  style={
                    isTablet ? tabletStyles.listAttributeTag : styles.listAttributeTag
                  }
                >
                  {item.categoryName}
                </Text>
              </View>
              <Text style={isTablet ? tabletStyles.listPackSize : styles.listPackSize}>
                Pack Size: {item.unit}
              </Text>
            </View>
            <View style={isTablet ? tabletStyles.listPriceRow : styles.listPriceRow}>
              <Text
                style={
                  isTablet ? tabletStyles.listProductPrice : styles.listProductPrice
                }
              >
                {item.price}
              </Text>
              {quantity === 0 ? (
                <TouchableOpacity
                  style={isTablet ? tabletStyles.listAddButton : styles.listAddButton}
                  onPress={() => addToCart(item)}
                >
                  <PlusIcon
                    width={isTablet ? 22 : 18}
                    height={isTablet ? 22 : 18}
                  />
                </TouchableOpacity>
              ) : (
                <View
                  style={
                    isTablet
                      ? tabletStyles.listQuantityContainer
                      : styles.listQuantityContainer
                  }
                >
                  {quantity === 1 ? (
                    <TouchableOpacity
                      style={
                        isTablet
                          ? tabletStyles.listQuantityButton
                          : styles.listQuantityButton
                      }
                      onPress={() => removeItem(item.id)}
                    >
                      <Delete
                        width={isTablet ? 18 : 15}
                        height={isTablet ? 18 : 15}
                      />
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      style={
                        isTablet
                          ? tabletStyles.listQuantityButton
                          : styles.listQuantityButton
                      }
                      onPress={() => decrementItem(item.id)}
                    >
                      <Minusicon
                        width={isTablet ? 15 : 12}
                        height={isTablet ? 15 : 12}
                      />
                    </TouchableOpacity>
                  )}
                  <Text
                    style={
                      isTablet ? tabletStyles.listQuantityText : styles.listQuantityText
                    }
                  >
                    {quantity}
                  </Text>
                  <TouchableOpacity
                    style={
                      isTablet
                        ? tabletStyles.listQuantityButton
                        : styles.listQuantityButton
                    }
                    onPress={() => incrementItem(item.id)}
                  >
                    <PlusIcon
                      width={isTablet ? 15 : 12}
                      height={isTablet ? 15 : 12}
                    />
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>
        </View>
      );
    }
///////////grid view///////////////
    return (
      <View
        style={[
          isTablet ? tabletStyles.gridCard : styles.gridCard,
          { width: screenWidth / numColumns - (isTablet ? 40 : 30) },
        ]}
      >
        <TouchableOpacity onPress={() =>
              navigation.navigate('SingleProduct', { product: item })
            }>
        <Image
          source={item.image}
          style={isTablet ? tabletStyles.gridProductImage : styles.gridProductImage}
        />
        </TouchableOpacity>
        <Text
          style={isTablet ? tabletStyles.gridProductName : styles.gridProductName}
          numberOfLines={1}
        >
          {item.name}
        </Text>
        <View style={isTablet ? tabletStyles.gridAttributesRow : styles.gridAttributesRow}>
          <Text
            style={isTablet ? tabletStyles.gridAttributeTag : styles.gridAttributeTag}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {item.categoryName.length > 10
              ? item.categoryName.substring(0, 8) + '..'
              : item.categoryName}
          </Text>
          <Text
            style={isTablet ? tabletStyles.gridAttributeTag : styles.gridAttributeTag}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {item.brand.length > 10
              ? item.brand.substring(0, 8) + '..'
              : item.brand}
          </Text>
        </View>
        <Text style={isTablet ? tabletStyles.gridPackSize : styles.gridPackSize}>
          Pack Size: {item.unit}
        </Text>
        <View style={isTablet ? tabletStyles.gridPriceRow : styles.gridPriceRow}>
          <Text
            style={isTablet ? tabletStyles.gridProductPrice : styles.gridProductPrice}
          >
            {item.price}
          </Text>
          {quantity === 0 ? (
            <TouchableOpacity
              style={isTablet ? tabletStyles.gridAddButton : styles.gridAddButton}
              onPress={() => addToCart(item)}
            >
              <PlusIcon
                width={isTablet ? 22 : 18}
                height={isTablet ? 22 : 18}
              />
            </TouchableOpacity>
          ) : (
            <View
              style={
                isTablet
                  ? tabletStyles.gridQuantityContainer
                  : styles.gridQuantityContainer
              }
            >
              {quantity === 1 ? (
                <TouchableOpacity
                  style={
                    isTablet
                      ? tabletStyles.gridQuantityButton
                      : styles.gridQuantityButton
                  }
                  onPress={() => removeItem(item.id)}
                >
                  <Delete
                    width={isTablet ? 18 : 15}
                    height={isTablet ? 18 : 15}
                  />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={
                    isTablet
                      ? tabletStyles.gridQuantityButton
                      : styles.gridQuantityButton
                  }
                  onPress={() => decrementItem(item.id)}
                >
                  <Minusicon
                    width={isTablet ? 15 : 12}
                    height={isTablet ? 15 : 12}
                  />
                </TouchableOpacity>
              )}
              <Text
                style={
                  isTablet ? tabletStyles.gridQuantityText : styles.gridQuantityText
                }
              >
                {quantity}
              </Text>
              <TouchableOpacity
                style={
                  isTablet
                    ? tabletStyles.gridQuantityButton
                    : styles.gridQuantityButton
                }
                onPress={() => incrementItem(item.id)}
              >
                <PlusIcon
                  width={isTablet ? 15 : 12}
                  height={isTablet ? 15 : 12}
                />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    );
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const pages = [];
    const maxVisiblePages = isTablet ? 10 : 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage < maxVisiblePages - 1) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <TouchableOpacity
          key={i}
          style={[
            isTablet ? tabletStyles.paginationButton : styles.paginationButton,
            currentPage === i &&
              (isTablet ? tabletStyles.activePage : styles.activePage),
          ]}
          onPress={() => setCurrentPage(i)}
        >
          <Text
            style={[
              isTablet
                ? tabletStyles.paginationText
                : styles.paginationText,
              currentPage === i &&
                (isTablet
                  ? tabletStyles.activePageText
                  : styles.activePageText),
            ]}
          >
            {i}
          </Text>
        </TouchableOpacity>,
      );
    }

    return (
      <View
        style={
          isTablet
            ? tabletStyles.paginationContainer
            : styles.paginationContainer
        }
      >
        <TouchableOpacity
          style={[
            isTablet ? tabletStyles.paginationButton : styles.paginationButton,
            currentPage === 1 &&
              (isTablet ? tabletStyles.disabledButton : styles.disabledButton),
          ]}
          onPress={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <Ionicons
            name="chevron-back"
            size={isTablet ? 24 : 20}
            color={currentPage === 1 ? '#ccc' : '#333'}
          />
        </TouchableOpacity>
        {pages}
        <TouchableOpacity
          style={[
            isTablet ? tabletStyles.paginationButton : styles.paginationButton,
            currentPage === totalPages &&
              (isTablet ? tabletStyles.disabledButton : styles.disabledButton),
          ]}
          onPress={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          <Ionicons
            name="chevron-forward"
            size={isTablet ? 24 : 20}
            color={currentPage === totalPages ? '#ccc' : '#333'}
          />
        </TouchableOpacity>
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />
        <View
          style={[
            styles.container,
            { justifyContent: 'center', alignItems: 'center' },
          ]}
        >
          <ActivityIndicator size="large" color="#A7C257" />
          <Text
            style={{
              marginTop: 20,
              fontSize: isTablet ? 20 : 16,
              color: '#666',
              fontFamily: font.regular,
            }}
          >
            Loading products...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <LinearGradient
        colors={['#455625', '#97BC51']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={isTablet ? tabletStyles.header1 : styles.header1}
      >
        <View style={isTablet ? tabletStyles.searchBar : styles.searchBar}>
          <TextInput
            placeholder="Search"
            style={isTablet ? tabletStyles.searchInput : styles.searchInput}
            value={searchText}
            onChangeText={text => {
              setSearchText(text);
              setCurrentPage(1);
            }}
            placeholderTextColor="black"
          />
          <Ionicons
            name="search-outline"
            size={isTablet ? 24 : 17}
            color="#7E7E7E"
          />
        </View>
      </LinearGradient>

      <View style={isTablet ? tabletStyles.viewToggleRow : styles.viewToggleRow}>
        <TouchableOpacity
          style={[
            isTablet ? tabletStyles.viewButton : styles.viewButton,
            isTablet ? tabletStyles.filterButton : styles.filterButton,
          ]}
          onPress={() => setShowFilter(!showFilter)}
        >
          {showFilter ? (
            <>
              <Text
                style={isTablet ? tabletStyles.closeIcon : styles.closeIcon}
              >
                ✕
              </Text>
              <Text
                style={isTablet ? tabletStyles.filterText : styles.filterText}
              >
                Close
              </Text>
            </>
          ) : (
            <>
              <FilterLogo
                width={isTablet ? 30 : 15}
                height={isTablet ? 30 : 15}
              />
              <Text
                style={isTablet ? tabletStyles.filterText : styles.filterText}
              >
                Filter
              </Text>
            </>
          )}
        </TouchableOpacity>

        <View style={isTablet ? tabletStyles.toggleGroup : styles.toggleGroup}>
          <TouchableOpacity
            style={isTablet ? tabletStyles.viewButton : styles.viewButton}
            onPress={() => setViewMode('list')}
          >
            {viewMode === 'list' ? (
              <Rowbold
                width={isTablet ? 30 : 20}
                height={isTablet ? 30 : 20}
              />
            ) : (
              <RowLogo width={isTablet ? 30 : 20} height={isTablet ? 30 : 20} />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={isTablet ? tabletStyles.viewButton : styles.viewButton}
            onPress={() => setViewMode('grid')}
          >
            {viewMode === 'grid' ? (
              <RectLogo
                width={isTablet ? 28 : 24}
                height={isTablet ? 28 : 20}
              />
            ) : (
              <Bgrid width={isTablet ? 28 : 24} height={isTablet ? 28 : 20} />
            )}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {showFilter && (
          <View
            style={
              isTablet ? tabletStyles.filterContent : styles.filterContent
            }
          >
            <View
              style={isTablet ? tabletStyles.filterSection : styles.filterSection}
            >
              <View
                style={
                  isTablet
                    ? tabletStyles.filterSectionHeader
                    : styles.filterSectionHeader
                }
              >
                <Text
                  style={
                    isTablet
                      ? tabletStyles.filterSectionTitle
                      : styles.filterSectionTitle
                  }
                >
                  Product Categories
                </Text>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Categories')}
                >
                  <Text
                    style={
                      isTablet ? tabletStyles.viewAllText : styles.viewAllText
                    }
                  >
                    View All →
                  </Text>
                </TouchableOpacity>
              </View>

              <FlatList
                data={productCategories}
                renderItem={renderCategoryItem}
                keyExtractor={item => item.id}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
                contentContainerStyle={
                  isTablet
                    ? tabletStyles.horizontalListContainer
                    : styles.horizontalListContainer
                }
              />
            </View>

            <View
              style={isTablet ? tabletStyles.filterSection : styles.filterSection}
            >
              <View
                style={
                  isTablet
                    ? tabletStyles.filterSectionHeader
                    : styles.filterSectionHeader
                }
              >
                <Text
                  style={
                    isTablet
                      ? tabletStyles.filterSectionTitle
                      : styles.filterSectionTitle
                  }
                >
                  Popular Brand
                </Text>
                <TouchableOpacity onPress={() => navigation.navigate('Brands')}>
                  <Text
                    style={
                      isTablet ? tabletStyles.viewAllText : styles.viewAllText
                    }
                  >
                    View All →
                  </Text>
                </TouchableOpacity>
              </View>

              <FlatList
                data={popularBrands}
                renderItem={renderBrandItem}
                keyExtractor={item => item.id}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
                contentContainerStyle={
                  isTablet
                    ? tabletStyles.horizontalListContainer
                    : styles.horizontalListContainer
                }
              />
            </View>
          </View>
        )}

        <View
          style={
            isTablet
              ? tabletStyles.productsContainer
              : styles.productsContainer
          }
        >
          {paginatedProducts.length === 0 ? (
            <View style={{ alignItems: 'center', marginTop: 50 }}>
              <Text
                style={{
                  fontSize: isTablet ? 22 : 18,
                  color: '#666',
                  fontFamily: font.regular,
                }}
              >
                No products found
              </Text>
            </View>
          ) : (
            <FlatList
              data={paginatedProducts}
              renderItem={renderProductCard}
              keyExtractor={(item, index) =>
                item.id?.toString() || index.toString()
              }
              numColumns={viewMode === 'grid' ? numColumns : 1}
              key={viewMode + numColumns}
              columnWrapperStyle={
                viewMode === 'grid'
                  ? isTablet
                    ? tabletStyles.rowWrap
                    : styles.rowWrap
                  : null
              }
              scrollEnabled={false}
            />
          )}
        </View>

        {renderPagination()}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },

  header1: {
    paddingHorizontal: 16,
    paddingBottom: 20,
    paddingTop: 10,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 25,
    marginTop: 6,
    paddingHorizontal: 10,
    height: 40,
  },
  searchInput: {
    flex: 1,
    fontWeight: 400,
    fontSize: 12,
    fontFamily: font.regular,
    color: '#717171',
  },

  viewToggleRow: {
    marginTop: 3,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },

  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    paddingHorizontal: 3,
    borderRadius: 8,
    marginLeft: 8,
  },

  filterButton: {
    marginLeft: 12,
    borderRadius: 5,
    borderColor: 'black',
    borderWidth: 1,
    height: 24,
    width: 70,
  },
  filterText: {
    marginLeft: 6,
    fontSize: 12,
    fontFamily: font.regular,
    color: 'black',
    fontWeight: '400',
  },

  closeIcon: {
    fontSize: 14,
    fontFamily: font.medium,
    color: '#666',
    fontWeight: '500',
    marginRight: 6,
  },

  toggleGroup: { flexDirection: 'row', alignItems: 'center' },

  filterContent: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  filterSection: {
    marginBottom: 20,
  },
  filterSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  filterSectionTitle: {
    fontSize: 16,
    fontFamily: font.semibold,
    fontWeight: '600',
    color: '#333',
  },
  viewAllText: {
    fontSize: 13,
    fontFamily: font.medium,
    color: '#666',
    fontWeight: '500',
  },

  horizontalListContainer: {
    paddingHorizontal: 5,
  },

  horizontalCategoryItem: {
    backgroundColor: '#fff',
    borderRadius: 30,
    padding: 6,
    width: 175,
    flexDirection: 'row',
    height: 'auto',
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
  },
  categoryEmoji: {
    fontSize: 20,
  },
  horizontalCategoryName: {
    fontSize: 14,
    fontFamily: font.semibold,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  horizontalCategoryCount: {
    fontSize: 11,
    fontFamily: font.regular,
    color: '#666',
  },

  horizontalBrandItem: {
    backgroundColor: '#fff',
    borderRadius: 30,
    padding: 6,
    width: 145,
    flexDirection: 'row',
    height: 'auto',
  },
  brandLogo: {
    width: 35,
    height: 35,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandLogoText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: font.bold,
    fontWeight: '700',
  },
  horizontalBrandName: {
    fontSize: 13,
    fontFamily: font.medium,
    fontWeight: '500',
    color: '#333',
    paddingTop: 8,
    paddingLeft: 8,
    marginBottom: 2,
  },
  horizontalBrandCount: {
    fontSize: 10,
    fontFamily: font.regular,
    color: '#666',
    paddingLeft: 8,
  },

  productsContainer: { padding: 10, paddingBottom: 20 },
  rowWrap: {
    justifyContent: 'space-between',
  },

  // ✅ GRID VIEW STYLES
  gridCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    margin: 6,
    borderWidth: 0.2,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    minWidth: (Dimensions.get('window').width - 40) / 2,
  },

  gridProductImage: {
    width: '100%',
    height: 150,
    borderRadius: 12,
    marginBottom: 12,
  },

  gridProductName: {
    fontSize: 16,
    fontFamily: font.semibold,
    fontWeight: '600',
    color: '#222',
    marginBottom: 8,
  },

  gridAttributesRow: {
    flexDirection: 'row',
    marginTop: 6,
    marginBottom: 6,
  },

  gridAttributeTag: {
    backgroundColor: 'white',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    marginRight: 8,
    fontSize: 12,
    fontFamily: font.medium,
    color: 'black',
    fontWeight: '500',
  },

  gridPackSize: {
    fontSize: 14,
    fontFamily: font.regular,
    color: 'black',
    marginBottom: 8,
    fontWeight: '400',
  },

  gridProductPrice: {
    fontSize: 18,
    fontFamily: font.bold,
    fontWeight: '600',
    color: '#000',
  },

  gridPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },

  gridAddButton: {
    backgroundColor: '#A7C257',
    borderRadius: 10,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },

  gridQuantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D9D9D9',
    borderRadius: 10,
  },

  gridQuantityButton: {
    backgroundColor: '#A7C257',
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },

  gridQuantityText: {
    marginHorizontal: 8,
    fontSize: 16,
    fontFamily: font.medium,
    fontWeight: '500',
    color: 'black',
  },

  // ✅ LIST VIEW STYLES
  listCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 15,
    marginVertical: 5,
    elevation: 3,
    shadowColor: '#000',
    height: 130,
    marginLeft:5,
    marginRight:5
  },

  listImage: {
    width: 123,
    height: 98,
    borderRadius: 12,
    marginRight: 15,
  },

  listProductName: {
    fontSize: 16,
    fontFamily: font.semibold,
    fontWeight: '600',
    color: '#222',
    marginBottom: 3,
    paddingTop:8,
   
  },

  listAttributesRow: {
    flexDirection: 'row',
    marginTop: 6,
    marginBottom: 6,
    
  },

  listAttributeTag: {
    backgroundColor: 'white',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#7E7E7E',
    marginRight: 8,
    fontSize: 12,
    fontFamily: font.medium,
    color: 'black',
    fontWeight: '500',
   
  },

  listPackSize: {
    fontSize: 14,
    fontFamily: font.regular,
    color: 'black',
    fontWeight: '400',
   
  },

  listProductPrice: {
    fontSize: 18,
    fontFamily: font.bold,
    fontWeight: '600',
    color: '#000',

  
  },

  listPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
 
   marginBottom:15,
  },

  listAddButton: {
    backgroundColor: '#A7C257',
    borderRadius: 4,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft:138,
   
   
    
  
  },

  listQuantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D9D9D9',
    borderRadius: 10,
    marginLeft:75,
  
   
  },

  listQuantityButton: {
    backgroundColor: '#A7C257',
    width: 35,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
   
  },

  listQuantityText: {
    marginHorizontal: 8,
    fontSize: 16,
    fontFamily: font.medium,
    fontWeight: '500',
    color: 'black',
  },

  // PAGINATION STYLES
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
    backgroundColor: '#F5F5F5',
    marginBottom: 80,
    marginTop: 10,
  },
  paginationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  activePage: {
    backgroundColor: '#A7C257',
  },
  disabledButton: {
    backgroundColor: '#f0f0f0',
  },
  paginationText: {
    fontSize: 14,
    fontFamily: font.medium,
    fontWeight: '500',
    color: '#333',
  },
  activePageText: {
    color: '#fff',
    fontFamily: font.semibold,
    fontWeight: '600',
  },
});

// TABLET STYLES
const tabletStyles = StyleSheet.create({
  header1: {
    paddingHorizontal: 40,
    paddingBottom: 30,
    paddingTop: 15,
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
  },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 30,
    marginTop: 15,
    paddingHorizontal: 20,
    height: 50,
  },
  searchInput: {
    flex: 1,
    fontSize: 18,
    fontFamily: font.regular,
    color: '#333',
  },

  viewToggleRow: {
    marginTop: -4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 15,
  },

  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    paddingHorizontal: 8,
    borderRadius: 10,
    marginLeft: 12,
  },

  filterButton: {
    marginLeft: 15,
    borderRadius: 8,
    borderColor: 'black',
    borderWidth: 1,
    height: 40,
    width: 100,
  },
  filterText: {
    marginLeft: 8,
    fontSize: 20,
    fontFamily: font.medium,
    color: 'black',
    fontWeight: '500',
  },

  closeIcon: {
    fontSize: 25,
    fontFamily: font.medium,
    color: '#666',
    fontWeight: '500',
    marginRight: 8,
  },

  toggleGroup: { flexDirection: 'row', alignItems: 'center' },

  filterContent: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 47,
    paddingBottom: 15,
  },
  filterSection: {
    marginBottom: 30,
  },
  filterSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  filterSectionTitle: {
    fontSize: 25,
    fontFamily: font.semibold,
    fontWeight: '600',
    color: '#333',
  },
  viewAllText: {
    fontSize: 20,
    fontFamily: font.medium,
    color: '#666',
    fontWeight: '500',
  },

  horizontalListContainer: {
    paddingHorizontal: 8,
  },

  horizontalCategoryItem: {
    backgroundColor: '#fff',
    borderRadius: 35,
    padding: 10,
    width: 260,
    flexDirection: 'row',
    height: 'auto',
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
  },
  categoryEmoji: {
    fontSize: 35,
  },
  horizontalCategoryName: {
    fontSize: 22,
    fontFamily: font.semibold,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  horizontalCategoryCount: {
    fontSize: 20,
    fontFamily: font.regular,
    color: '#666',
  },

  horizontalBrandItem: {
    backgroundColor: '#fff',
    borderRadius: 35,
    padding: 10,
    width: 220,
    flexDirection: 'row',
    height: 'auto',
  },
  brandLogo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandLogoText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: font.bold,
    fontWeight: '700',
  },
  horizontalBrandName: {
    fontSize: 18,
    fontFamily: font.medium,
    fontWeight: '500',
    color: '#333',
    paddingTop: 15,
    paddingLeft: 12,
    marginBottom: 3,
  },
  horizontalBrandCount: {
    fontSize: 13,
    fontFamily: font.regular,
    color: '#666',
    paddingLeft: 12,
  },

  productsContainer: {
    padding: 30,
    paddingBottom: 40,
  },
  rowWrap: {
    justifyContent: 'flex-start',
  },

  // ✅ TABLET GRID VIEW STYLES
  gridCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    margin: 15,
    borderWidth: 0.2,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  gridProductImage: {
    width: '100%',
    height: 200,
    borderRadius: 15,
    marginBottom: 15,
  },

  gridProductName: {
    fontSize: 20,
    fontFamily: font.semibold,
    fontWeight: '600',
    color: '#222',
    marginBottom: 10,
  },

  gridAttributesRow: {
    flexDirection: 'row',
    marginTop: 8,
    marginBottom: 8,
  },

  gridAttributeTag: {
    backgroundColor: 'white',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    marginRight: 10,
    fontSize: 14,
    fontFamily: font.medium,
    color: 'black',
    fontWeight: '500',
  },

  gridPackSize: {
    fontSize: 16,
    fontFamily: font.regular,
    color: 'black',
    marginBottom: 10,
    fontWeight: '400',
  },

  gridProductPrice: {
    fontSize: 22,
    fontFamily: font.bold,
    fontWeight: '600',
    color: '#000',
  },

  gridPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
  },

  gridAddButton: {
    backgroundColor: '#A7C257',
    borderRadius: 12,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
   
  },

  gridQuantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D9D9D9',
    borderRadius: 12,
  
  },

  gridQuantityButton: {
    backgroundColor: '#A7C257',
    width: 45,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
   
  },

  gridQuantityText: {
    marginHorizontal: 15,
    fontSize: 20,
    fontFamily: font.medium,
    fontWeight: '500',
    color: 'black',
   
  },

  // ✅ TABLET LIST VIEW STYLES
  listCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginVertical: 15,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    height: 250,
  },

  listImage: {
    width: 200,
    height: 200,
    borderRadius: 15,
    marginRight: 20,
  },

  listProductName: {
    fontSize: 20,
    fontFamily: font.semibold,
    fontWeight: '600',
    color: '#222',
    marginBottom: 10,
  },

  listAttributesRow: {
    flexDirection: 'row',
    marginTop: 8,
    marginBottom: 8,
  },

  listAttributeTag: {
    backgroundColor: 'white',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    marginRight: 10,
    fontSize: 14,
    fontFamily: font.medium,
    color: 'black',
    fontWeight: '500',
  },

  listPackSize: {
    fontSize: 16,
    fontFamily: font.regular,
    color: 'black',
    marginBottom: 10,
    fontWeight: '400',
  },

  listProductPrice: {
    fontSize: 22,
    fontFamily: font.bold,
    fontWeight: '600',
    color: '#000',
  },

  listPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
  },

  listAddButton: {
    backgroundColor: '#A7C257',
    borderRadius: 12,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },

  listQuantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D9D9D9',
    borderRadius: 12,
  },

  listQuantityButton: {
    backgroundColor: '#A7C257',
    width: 45,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },

  listQuantityText: {
    marginHorizontal: 15,
    fontSize: 20,
    fontFamily: font.medium,
    fontWeight: '500',
    color: 'black',
  },

  // TABLET PAGINATION
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 30,
    backgroundColor: '#F5F5F5',
    marginBottom: 100,
    marginTop: 15,
  },
  paginationButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  activePage: {
    backgroundColor: '#A7C257',
  },
  disabledButton: {
    backgroundColor: '#f0f0f0',
  },
  paginationText: {
    fontSize: 16,
    fontFamily: font.medium,
    fontWeight: '500',
    color: '#333',
  },
  activePageText: {
    color: '#fff',
    fontFamily: font.semibold,
    fontWeight: '600',
  },
});

export default BrowseScreen;
