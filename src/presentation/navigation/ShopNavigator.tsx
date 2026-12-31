import React from 'react';
import {ActivityIndicator,View,Text,TouchableOpacity} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import {s,blue} from '../theme';
import {useShopController} from '../hooks/useShopController';
import {HomeScreen} from '../screens/HomeScreen';
import {WishlistScreen} from '../screens/WishlistScreen';
import {CartScreen} from '../screens/CartScreen';
import {ProfileScreen} from '../screens/ProfileScreen';
import {ProductDetailsScreen} from '../screens/ProductDetailsScreen';
import {BottomTabs} from './BottomTabs';
export default function ShopNavigator() {
  const c=useShopController();
  if(!c.ready)return <SafeAreaView style={[s.safe,{justifyContent:'center'}]}><ActivityIndicator color={blue} size="large"/></SafeAreaView>;
  return <SafeAreaView style={s.safe}><View style={s.header}><Text style={s.logo}>shop.</Text>
    <TouchableOpacity accessibilityLabel="Open cart" onPress={()=>c.go('Cart')} style={s.row}>
      <Ionicons name="cart-outline" size={28} color={blue}/><Text style={s.price}>{c.cart.lines.reduce((a,l)=>a+l.count,0)}</Text>
    </TouchableOpacity></View>
    {c.tab==='Home'?<HomeScreen controller={c}/>:c.tab==='Wishlist'?<WishlistScreen controller={c}/>:c.tab==='Cart'?<CartScreen controller={c}/>:<ProfileScreen controller={c}/>}
    <BottomTabs controller={c}/><ProductDetailsScreen controller={c}/>
  </SafeAreaView>;
}
