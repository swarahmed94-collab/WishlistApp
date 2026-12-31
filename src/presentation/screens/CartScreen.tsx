import React from 'react';
import {View,Text,Image,TouchableOpacity,ScrollView} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {s,blue,money} from '../theme';
import {Button} from '../components/Button';
import {Feedback,EmptyState} from '../components/ScreenStates';
import type {ShopController} from '../hooks/useShopController';
export function CartScreen({controller:c}:{controller:ShopController}) {
  const count=c.cart.lines.reduce((sum,l)=>sum+l.count,0);
  return <ScrollView contentContainerStyle={s.content}><Text style={s.heading}>My Cart · {count} items</Text><Feedback controller={c}/>
    {!c.session?<Button label="Sign in to view cart" onPress={()=>c.go('Profile')}/>:c.cart.lines.length===0&&!c.busy&&!c.error?<EmptyState icon="cart-outline" title="Your bag is empty" body="Add something you like." onBrowse={()=>c.go('Home')}/>:c.cart.lines.map(l=><View key={l.product.id} style={s.cartLine}>
      <Image source={{uri:l.product.thumbnail}} style={{width:82,height:90}} resizeMode="contain"/>
      <View style={{flex:1,gap:8}}><Text style={s.name}>{l.product.title}</Text><Text style={s.price}>{money(l.price*l.count)}</Text>
        <View style={s.row}>
          <TouchableOpacity accessibilityLabel="Decrease quantity" disabled={c.busy} onPress={()=>c.quantity(l.product,l.count-1)}><Ionicons name="remove-circle-outline" size={28} color={blue}/></TouchableOpacity><Text>{l.count}</Text>
          <TouchableOpacity accessibilityLabel="Increase quantity" disabled={c.busy} onPress={()=>c.quantity(l.product,l.count+1)}><Ionicons name="add-circle-outline" size={28} color={blue}/></TouchableOpacity><View style={{flex:1}}/>
          <TouchableOpacity accessibilityLabel="Remove item" disabled={c.busy} onPress={()=>c.quantity(l.product,0)}><Ionicons name="trash-outline" size={24} color={blue}/></TouchableOpacity>
        </View>
      </View></View>)}
    {!!c.session&&c.cart.lines.length>0&&<View style={s.cartLine}><Text style={s.heading}>Total</Text><Text style={s.heading}>{money(c.cart.total)}</Text></View>}
    <Button label="Refresh cart" onPress={c.refresh} secondary disabled={c.busy}/>
  </ScrollView>;
}
