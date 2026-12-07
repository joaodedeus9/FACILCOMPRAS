
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { ShoppingBag, Search, ShoppingCart, UserRound, Plus } from 'lucide-react-native';

const COLORS = {
  navy: '#102B55',
  green: '#19A77B',
  background: '#F6F8FC',
  text: '#17243B',
  muted: '#78869B',
  white: '#FFFFFF',
};

const categories = [
  { name: 'Eletrônicos', icon: '📱' },
  { name: 'Moda', icon: '👕' },
  { name: 'Acessórios', icon: '🎒' },
  { name: 'Casa', icon: '🏠' },
  { name: 'Automotivo', icon: '🏍️' },
];

const products = [
  {
    id: '1',
    name: 'Fone Bluetooth',
    category: 'Eletrônicos',
    description: 'Fone sem fio com estojo de carregamento.',
    price: 129.90,
    promotionalPrice: 89.90,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
  },
  {
    id: '2',
    name: 'Smartwatch',
    category: 'Eletrônicos',
    description: 'Relógio inteligente para o dia a dia.',
    price: 199.90,
    promotionalPrice: 159.90,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
  },
  {
    id: '3',
    name: 'Mochila Urbana',
    category: 'Acessórios',
    description: 'Mochila resistente para trabalho e estudo.',
    price: 149.90,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
  },
  {
    id: '4',
    name: 'Tênis Casual',
    category: 'Moda',
    description: 'Conforto para acompanhar sua rotina.',
    price: 219.90,
    promotionalPrice: 189.90,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
  },
];

const money = value =>
  Number(value).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [cart, setCart] = useState([]);
  const [notice, setNotice] = useState('');

  const filteredProducts = products.filter(product => {
    const matchesQuery = `${product.name} ${product.category}`
      .toLowerCase()
      .includes(query.toLowerCase());

    const matchesCategory = !category || product.category === category;

    return matchesQuery && matchesCategory;
  });

  function addToCart(product) {
    setCart(current => {
      const existing = current.find(item => item.id === product.id);

      if (existing) {
        return current.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...current,
        {
          ...product,
          price: product.promotionalPrice || product.price,
          quantity: 1,
        },
      ];
    });

    setNotice(`${product.name} adicionado ao carrinho!`);
  }

  const cartQuantity = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={COLORS.white} barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.brand}>
            <View style={styles.brandIcon}>
              <ShoppingBag color={COLORS.white} size={25} />
            </View>

            <View>
              <Text style={styles.brandName}>
                FACIL<Text style={styles.brandGreen}>COMPRA</Text>
              </Text>
              <Text style={styles.brandSubtitle}>
                Comprar ficou mais fácil!
              </Text>
            </View>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.headerButton}>
              <ShoppingCart color={COLORS.white} size={20} />
              <Text style={styles.headerButtonText}>{cartQuantity}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.userButton}>
              <UserRound color={COLORS.navy} size={22} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.searchBox}>
          <Search color={COLORS.muted} size={20} />
          <TextInput
            style={styles.searchInput}
            placeholder="O que você está procurando?"
            placeholderTextColor={COLORS.muted}
            value={query}
            onChangeText={text => {
              setQuery(text);
              setCategory('');
            }}
          />
        </View>

        <View style={styles.hero}>
          <Text style={styles.eyebrow}>SUA LOJA, SEU JEITO</Text>

          <Text style={styles.heroTitle}>
            Comprar bem ficou{' '}
            <Text style={styles.heroHighlight}>mais fácil.</Text>
          </Text>

          <Text style={styles.heroDescription}>
            Encontre ofertas, descubra novidades e receba seus produtos com
            praticidade.
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => {
              setCategory('');
              setQuery('');
            }}
          >
            <Text style={styles.primaryButtonText}>
              Explorar produtos
            </Text>
          </TouchableOpacity>

          <View style={styles.offerTag}>
            <Text style={styles.offerText}>✨ Ofertas especiais</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.eyebrow}>ESCOLHA POR CATEGORIA</Text>
          <Text style={styles.sectionTitle}>O que você procura?</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map(item => (
              <TouchableOpacity
                key={item.name}
                style={[
                  styles.categoryCard,
                  category === item.name && styles.categorySelected,
                ]}
                onPress={() => {
                  setCategory(category === item.name ? '' : item.name);
                  setQuery('');
                }}
              >
                <Text style={styles.categoryIcon}>{item.icon}</Text>
                <Text style={styles.categoryName}>{item.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.eyebrow}>NOSSA SELEÇÃO</Text>
          <Text style={styles.sectionTitle}>
            {category || query ? 'Resultados da pesquisa' : 'Produtos em destaque'}
          </Text>

          <View style={styles.products}>
            {filteredProducts.map(product => (
              <View key={product.id} style={styles.productCard}>
                <View style={styles.productImageContainer}>
                  <Image
                    source={{ uri: product.image }}
                    style={styles.productImage}
                    resizeMode="cover"
                  />

                  {product.promotionalPrice && (
                    <View style={styles.saleTag}>
                      <Text style={styles.saleText}>OFERTA</Text>
                    </View>
                  )}
                </View>

                <View style={styles.productInfo}>
                  <Text style={styles.productCategory}>
                    {product.category.toUpperCase()}
                  </Text>

                  <Text style={styles.productName}>{product.name}</Text>

                  <Text style={styles.productDescription}>
                    {product.description}
                  </Text>

                  <Text style={styles.productPrice}>
                    {money(product.promotionalPrice || product.price)}
                  </Text>

                  {product.promotionalPrice && (
                    <Text style={styles.oldPrice}>
                      {money(product.price)}
                    </Text>
                  )}

                  <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => addToCart(product)}
                  >
                    <Plus color={COLORS.green} size={17} />
                    <Text style={styles.addButtonText}>
                      Adicionar ao carrinho
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>

          {filteredProducts.length === 0 && (
            <Text style={styles.emptyText}>
              Nenhum produto encontrado.
            </Text>
          )}
        </View>

        {notice !== '' && (
          <TouchableOpacity
            style={styles.notice}
            onPress={() => setNotice('')}
          >
            <Text style={styles.noticeText}>{notice}  ✕</Text>
          </TouchableOpacity>
        )}

        <View style={styles.footer}>
          <Text style={styles.footerBrand}>FACILCOMPRA</Text>
          <Text style={styles.footerText}>Comprar ficou mais fácil!</Text>
          <Text style={styles.footerSmall}>
            Plataforma em desenvolvimento.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 18,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  brandIcon: {
    width: 43,
    height: 43,
    backgroundColor: COLORS.navy,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandName: {
    fontSize: 17,
    fontWeight: '900',
    color: COLORS.navy,
  },
  brandGreen: {
    color: COLORS.green,
  },
  brandSubtitle: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 3,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerButton: {
    backgroundColor: COLORS.navy,
    borderRadius: 10,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  userButton: {
    padding: 9,
    backgroundColor: '#F0F3F8',
    borderRadius: 10,
  },
  searchBox: {
    margin: 16,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8EDF4',
  },
  searchInput: {
    flex: 1,
    height: 47,
    paddingHorizontal: 10,
    color: COLORS.text,
  },
  hero: {
    backgroundColor: COLORS.navy,
    marginHorizontal: 15,
    borderRadius: 22,
    padding: 25,
  },
  eyebrow: {
    color: COLORS.green,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  heroTitle: {
    fontSize: 34,
    fontWeight: '900',
    color: COLORS.white,
    marginTop: 15,
    lineHeight: 41,
  },
  heroHighlight: {
    color: '#62DFB4',
  },
  heroDescription: {
    color: '#D0DEEF',
    lineHeight: 23,
    marginTop: 12,
    fontSize: 13,
  },
  primaryButton: {
    backgroundColor: COLORS.green,
    borderRadius: 10,
    padding: 14,
    alignSelf: 'flex-start',
    marginTop: 18,
  },
  primaryButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  offerTag: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: 11,
    alignSelf: 'flex-end',
    marginTop: 18,
  },
  offerText: {
    color: COLORS.navy,
    fontWeight: 'bold',
    fontSize: 12,
  },
  section: {
    marginTop: 34,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 23,
    fontWeight: '900',
    color: COLORS.text,
    marginTop: 7,
    marginBottom: 17,
  },
  categoryCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#E8EDF4',
    borderRadius: 14,
    padding: 15,
    marginRight: 10,
    minWidth: 112,
    alignItems: 'center',
  },
  categorySelected: {
    borderColor: COLORS.green,
    backgroundColor: '#EDFBF5',
  },
  categoryIcon: {
    fontSize: 25,
    marginBottom: 7,
  },
  categoryName: {
    fontSize: 11,
    color: COLORS.text,
    fontWeight: 'bold',
  },
  products: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  productCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: 15,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E9EDF4',
    marginBottom: 5,
  },
  productImageContainer: {
    height: 125,
    backgroundColor: '#EEF2F7',
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  saleTag: {
    position: 'absolute',
    top: 9,
    left: 9,
    backgroundColor: '#E3FFF4',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 15,
  },
  saleText: {
    color: '#07865F',
    fontSize: 9,
    fontWeight: '900',
  },
  productInfo: {
    padding: 10,
  },
  productCategory: {
    color: COLORS.green,
    fontSize: 9,
    fontWeight: '900',
  },
  productName: {
    color: COLORS.text,
    fontWeight: 'bold',
    fontSize: 13,
    marginTop: 6,
  },
  productDescription: {
    color: COLORS.muted,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 5,
    minHeight: 31,
  },
  productPrice: {
    color: COLORS.navy,
    fontSize: 16,
    fontWeight: '900',
    marginTop: 9,
  },
  oldPrice: {
    color: '#98A3B3',
    textDecorationLine: 'line-through',
    fontSize: 10,
    marginTop: 3,
  },
  addButton: {
    backgroundColor: '#EDFBF5',
    borderColor: '#CDEEE1',
    borderWidth: 1,
    borderRadius: 9,
    padding: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 3,
    marginTop: 11,
  },
  addButtonText: {
    color: '#07865F',
    fontWeight: 'bold',
    fontSize: 9,
  },
  emptyText: {
    textAlign: 'center',
    color: COLORS.muted,
    padding: 25,
  },
  notice: {
    backgroundColor: COLORS.navy,
    margin: 16,
    padding: 13,
    borderRadius: 10,
  },
  noticeText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  footer: {
    backgroundColor: COLORS.navy,
    padding: 30,
    alignItems: 'center',
    marginTop: 40,
  },
  footerBrand: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '900',
  },
  footerText: {
    color: '#C6D5E8',
    marginTop: 6,
    fontSize: 12,
  },
  footerSmall: {
    color: '#AABBD0',
    fontSize: 10,
    marginTop: 8,
  },
});
