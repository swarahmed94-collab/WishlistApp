import React from 'react';
import {View,Text,Image,TouchableOpacity} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import type {Product} from '../../domain/entities/Product';
import type {ShopController} from '../hooks/useShopController';
import {s,blue,money} from '../theme';
export function ProductCard({product:p,controller:c}:{product:Product;controller:ShopController}) {
  const saved=c.wishlist.some(w=>w.id===p.id);
  return <View style={s.card}>
    <View style={s.picture}>
      <TouchableOpacity accessibilityRole="button" accessibilityLabel={'Open '+p.title} style={{flex:1}} onPress={()=>c.setDetail(p)}>
        <Image source={{uri:p.thumbnail}} style={s.image} resizeMode="contain"/>
      </TouchableOpacity>
      <TouchableOpacity accessibilityLabel={saved?'Remove favorite':'Add favorite'} disabled={c.busy} style={s.heart} onPress={()=>c.favorite(p)}>
        <Ionicons name={saved?'heart':'heart-outline'} size={24} color={saved?'#D83C54':blue}/>
      </TouchableOpacity>
    </View>
    <View style={{padding:11,gap:5}}>
      <Text numberOfLines={1} style={s.muted}>{p.category}</Text>
      <Text numberOfLines={2} style={s.name} onPress={()=>c.setDetail(p)}>{p.title}</Text>
      <Text style={s.price}>{money(p.price)}</Text>
      <View style={s.row}><Ionicons name="star" size={15} color="#E8A526"/><Text>{p.rating.toFixed(1)}</Text><View style={{flex:1}}/>
        <TouchableOpacity accessibilityLabel="Add to cart" disabled={c.busy} style={s.plus} onPress={()=>c.add(p)}><Ionicons name="add" size={22} color="white"/></TouchableOpacity>
      </View>
    </View>
  </View>;
}
