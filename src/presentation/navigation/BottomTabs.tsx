import React from 'react';
import {View,Text,TouchableOpacity} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {s,blue} from '../theme';
import type {ShopController,Tab} from '../hooks/useShopController';
const tabs:Tab[]=['Home','Cart','Wishlist','Profile'];
const icons=['home-outline','cart-outline','heart-outline','person-outline'] as const;
export function BottomTabs({controller:c}:{controller:ShopController}) {
  return <View style={s.nav}>{tabs.map((t,i)=><TouchableOpacity accessibilityRole="tab" accessibilityState={{selected:c.tab===t}} key={t} onPress={()=>c.go(t)} style={s.navItem}>
      <View style={[s.navIcon,c.tab===t&&{backgroundColor:'white'}]}><Ionicons name={icons[i]} size={23} color={c.tab===t?blue:'white'}/></View>
      <Text style={s.navText}>{t}{t==='Wishlist'&&c.wishlist.length?' ('+c.wishlist.length+')':''}</Text></TouchableOpacity>)}</View>;
}
