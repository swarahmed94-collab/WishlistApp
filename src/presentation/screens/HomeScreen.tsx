import React,{useState} from 'react';
import {View,Text,TextInput,FlatList,ScrollView,TouchableOpacity} from 'react-native';
import {s,blue} from '../theme';
import {Banner} from '../components/Banner';
import {ProductCard} from '../components/ProductCard';
import {Feedback,EmptyState} from '../components/ScreenStates';
import type {ShopController} from '../hooks/useShopController';
export function HomeScreen({controller:c}:{controller:ShopController}) {
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState('All');
  const categories=['All',...new Set(c.products.map(p=>p.category))];
  const items=c.products.filter(p=>(category==='All'||p.category===category)&&p.title.toLowerCase().includes(query.trim().toLowerCase()));
  return <FlatList data={items} keyExtractor={p=>p.id} numColumns={2} columnWrapperStyle={{gap:12}} contentContainerStyle={s.content}
    renderItem={({item})=><ProductCard product={item} controller={c}/>} extraData={c.wishlist} refreshing={c.busy} onRefresh={c.refresh}
    ListHeaderComponent={<><Banner title="Find your next favorite" subtitle="Explore the collection" image={c.products[0]?.thumbnail}/>
      <TextInput placeholder="Search products" accessibilityLabel="Search products" style={s.input} value={query} onChangeText={setQuery}/>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:8,paddingVertical:10}}>{categories.map(cat=><TouchableOpacity key={cat} onPress={()=>setCategory(cat)} style={[s.chip,cat===category&&{backgroundColor:blue}]}><Text style={{color:cat===category?'white':blue}}>{cat}</Text></TouchableOpacity>)}</ScrollView>
      <View style={[s.row,{justifyContent:'space-between'}]}><Text style={s.heading}>Products</Text><Text style={s.muted}>{items.length} items</Text></View><Feedback controller={c}/></>}
    ListEmptyComponent={!c.busy&&!c.error?<EmptyState icon="search-outline" title="No products found" body="Try a different search." onBrowse={()=>{setQuery('');setCategory('All');}}/>:undefined}/>;
}
