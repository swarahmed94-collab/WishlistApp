import React from 'react';
import {Text,Image,ScrollView,Modal} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {s,money} from '../theme';
import {Button} from '../components/Button';
import {Feedback} from '../components/ScreenStates';
import type {ShopController} from '../hooks/useShopController';
export function ProductDetailsScreen({controller:c}:{controller:ShopController}) {
  const p=c.detail;
  return <Modal visible={!!p} animationType="slide" onRequestClose={()=>c.setDetail(null)}>{p&&<SafeAreaView style={s.safe}><ScrollView contentContainerStyle={s.content}>
    <Button label="Back" secondary onPress={()=>c.setDetail(null)}/>
    <Image source={{uri:p.thumbnail}} style={{height:270,width:'100%'}} resizeMode="contain"/>
    <Text style={s.heading}>{p.title}</Text><Text style={s.price}>{money(p.price)}</Text><Text>{p.description}</Text><Feedback controller={c}/>
    <Button label={c.wishlist.some(w=>w.id===p.id)?'Remove from wishlist':'Add to wishlist'} disabled={c.busy} onPress={()=>c.favorite(p)}/>
    <Button label="Add to cart" secondary disabled={c.busy} onPress={()=>c.add(p)}/>
  </ScrollView></SafeAreaView>}</Modal>;
}
