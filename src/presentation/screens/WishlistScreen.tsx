import React from 'react';
import {FlatList,Text,View} from 'react-native';
import {s} from '../theme';
import {Banner} from '../components/Banner';
import {ProductCard} from '../components/ProductCard';
import {Button} from '../components/Button';
import {Feedback,EmptyState} from '../components/ScreenStates';
import type {ShopController} from '../hooks/useShopController';
export function WishlistScreen({controller:c}:{controller:ShopController}) {
  return <FlatList data={c.wishlist} keyExtractor={p=>p.id} numColumns={2} columnWrapperStyle={{gap:12}} contentContainerStyle={s.content}
    renderItem={({item})=><ProductCard product={item} controller={c}/>} refreshing={c.busy} onRefresh={c.refresh}
    ListHeaderComponent={<><Banner title="Save what you love" subtitle="Keep your favorites in one place." image={c.wishlist[0]?.thumbnail}/>
      <View style={[s.row,{justifyContent:'space-between'}]}><Text style={s.heading}>My Wishlist</Text><Text style={s.muted}>{c.wishlist.length} items</Text></View><Feedback controller={c}/>
      {!c.session&&<Button label="Sign in to access wishlist" onPress={()=>c.go('Profile')}/>}</>}
    ListEmptyComponent={c.session&&!c.busy&&!c.error?<EmptyState icon="heart-outline" title="No favorites yet" body="Tap a heart to save a product." onBrowse={()=>c.go('Home')}/>:undefined}/>;
}
