import React,{useEffect,useRef,useState} from 'react';
import {View,Text,StyleSheet,Image,FlatList,TouchableOpacity,ActivityIndicator,TextInput,ScrollView,Modal,KeyboardAvoidingView,Platform} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import {useDispatch,useSelector} from 'react-redux';
import {AppDispatch,RootState,setSession,setProducts,setWishlist,setCart} from './store';
import {Product,Session} from '../domain/product';
import {shopRepository as repo} from '../data/productRepository';
import {storage} from '../data/storage';
import {errorMessage,statusOf} from '../core/api';
const blue='#004182';
type Tab='Home'|'Cart'|'Wishlist'|'Profile';
const tabs:Tab[]=['Home','Cart','Wishlist','Profile'];
const icons=['home-outline','cart-outline','heart-outline','person-outline'] as const;
const money=(n:number)=>'EGP '+n.toFixed(2);
export default function ShopScreen(){
 const dispatch=useDispatch<AppDispatch>();
 const {session,products,wishlist,cart}=useSelector((s:RootState)=>s.shop);
 const [tab,setTab]=useState<Tab>('Home');
 const [ready,setReady]=useState(false);const [busy,setBusy]=useState(false);
 const lock=useRef(false);
 const [error,setError]=useState('');const [notice,setNotice]=useState('');
 const [query,setQuery]=useState('');const [category,setCategory]=useState('All');
 const [detail,setDetail]=useState<Product|null>(null);
 const [register,setRegister]=useState(false);const [name,setName]=useState('');
 const [email,setEmail]=useState('');const [phone,setPhone]=useState('');
 const [password,setPassword]=useState('');const [confirm,setConfirm]=useState('');
 const [showPassword,setShowPassword]=useState(false);
 async function syncAll(token:string){
  const results=await Promise.allSettled([repo.wishlist(token),repo.cart(token)]);
  const [w,c]=results;
  if(w.status==='fulfilled')dispatch(setWishlist(w.value));
  if(c.status==='fulfilled')dispatch(setCart(c.value));
  if(w.status==='rejected')throw w.reason;
  if(c.status==='rejected')throw c.reason;
 }
 async function run(task:()=>Promise<void>,success=''){
  if(lock.current)return;
  lock.current=true;setBusy(true);setError('');setNotice('');
  try{await task();if(success)setNotice(success);}
  catch(e){if(statusOf(e)===401&&session){try{await storage.clear();}catch{}dispatch(setSession(null));setDetail(null);setTab('Profile');setError('Session expired. Please sign in again.');}else setError(errorMessage(e));}
  finally{lock.current=false;setBusy(false);}
 }
 useEffect(()=>{void run(async()=>{
  try{const saved=await storage.read();if(saved){dispatch(setSession(saved));try{await syncAll(saved.token);}catch(e){if(statusOf(e)===401){await storage.clear();dispatch(setSession(null));setTab('Profile');throw new Error('Session expired. Please sign in again.');}throw e;}}}
  finally{setReady(true);dispatch(setProducts(await repo.products()));}
 });},[]);
 async function refresh(){await run(async()=>{dispatch(setProducts(await repo.products()));if(session)await syncAll(session.token);});}
 function go(t:Tab){setTab(t);setError('');setNotice('');}
 function requireSession(action:(token:string)=>Promise<void>,message:string){
  if(!session){setDetail(null);go('Profile');setNotice('Sign in to access your wishlist and cart.');return;}
  void run(()=>action(session.token),message);
 }
 function favorite(p:Product){const remove=wishlist.some(w=>w.id===p.id);requireSession(async token=>{await repo.toggleWishlist(token,p.id,remove);dispatch(setWishlist(await repo.wishlist(token)));},remove?'Removed from wishlist':'Added to wishlist');}
 function add(p:Product){requireSession(async token=>{await repo.addCart(token,p.id);dispatch(setCart(await repo.cart(token)));},'Added to cart');}
 function quantity(p:Product,count:number){requireSession(async token=>{await repo.changeCart(token,p.id,count);dispatch(setCart(await repo.cart(token)));},'Cart updated');}
 function authenticate(){
  if(!email.trim()||!password){setError('Enter email and password.');return;}
  if(register&&(!name.trim()||!phone.trim()||password.length<6||password!==confirm)){setError('Enter name, phone and matching passwords (minimum 6 characters).');return;}
  void run(async()=>{const s:Session=register?await repo.signUp({name:name.trim(),email:email.trim(),phone:phone.trim(),password,rePassword:confirm}):await repo.signIn(email.trim(),password);await storage.write(s);dispatch(setSession(s));setPassword('');setConfirm('');setTab('Home');await syncAll(s.token);},'Signed in successfully');
 }
 const button=(label:string,onPress:()=>void,secondary=false)=><TouchableOpacity accessibilityRole="button" disabled={busy} style={[s.button,secondary&&s.secondary,busy&&{opacity:.55}]} onPress={onPress}><Text style={[s.buttonText,secondary&&{color:blue}]}>{label}</Text></TouchableOpacity>;
 const field=(label:string,value:string,change:(v:string)=>void,secure=false,keyType:'default'|'email-address'|'phone-pad'='default')=><View><Text style={s.label}>{label}</Text><TextInput accessibilityLabel={label} style={s.input} value={value} onChangeText={change} secureTextEntry={secure} keyboardType={keyType} autoCapitalize="none" autoCorrect={false}/></View>;
 const categories=['All',...new Set(products.map(p=>p.category))];
 const items=tab==='Wishlist'?wishlist:products.filter(p=>(category==='All'||p.category===category)&&p.title.toLowerCase().includes(query.toLowerCase()));
 const cartCount=cart.lines.reduce((sum,l)=>sum+l.count,0);
 const feedback=<>{busy&&<ActivityIndicator color={blue}/>}{!!error&&<View style={s.error}><Text style={{color:'#922638'}}>{error}</Text>{button('Refresh / retry',()=>void refresh(),true)}</View>}{!!notice&&<Text style={s.notice}>{notice}</Text>}</>;
 const empty=(icon:'heart-outline'|'cart-outline'|'search-outline',title:string,body:string)=><View style={s.empty}><Ionicons name={icon} size={54} color={blue}/><Text style={s.heading}>{title}</Text><Text style={s.muted}>{body}</Text>{button('Browse products',()=>{setQuery('');setCategory('All');go('Home');})}</View>;
 const card=({item:p}:{item:Product})=><View style={s.card}><View style={s.picture}><TouchableOpacity style={{flex:1}} onPress={()=>setDetail(p)}><Image source={{uri:p.thumbnail}} style={s.image} resizeMode="contain"/></TouchableOpacity><TouchableOpacity accessibilityLabel={wishlist.some(w=>w.id===p.id)?'Remove favorite':'Add favorite'} disabled={busy} style={s.heart} onPress={()=>favorite(p)}><Ionicons name={wishlist.some(w=>w.id===p.id)?'heart':'heart-outline'} size={24} color={wishlist.some(w=>w.id===p.id)?'#D83C54':blue}/></TouchableOpacity></View><View style={{padding:11,gap:5}}><Text style={s.muted}>{p.category}</Text><Text numberOfLines={2} style={s.name} onPress={()=>setDetail(p)}>{p.title}</Text><Text style={s.price}>{money(p.price)}</Text><View style={s.row}><Ionicons name="star" size={15} color="#E8A526"/><Text>{p.rating.toFixed(1)}</Text><View style={{flex:1}}/><TouchableOpacity accessibilityLabel="Add to cart" disabled={busy} style={s.plus} onPress={()=>add(p)}><Ionicons name="add" size={22} color="white"/></TouchableOpacity></View></View></View>;
 if(!ready)return <SafeAreaView style={[s.safe,{justifyContent:'center'}]}><ActivityIndicator color={blue} size="large"/></SafeAreaView>;
 return <SafeAreaView style={s.safe}><View style={s.header}><Text style={s.logo}>shop.</Text><TouchableOpacity accessibilityLabel="Open cart" onPress={()=>go('Cart')} style={s.row}><Ionicons name="cart-outline" color={blue} size={28}/><Text style={s.price}>{cartCount}</Text></TouchableOpacity></View>
 {tab==='Profile'?<KeyboardAvoidingView style={{flex:1}} behavior={Platform.OS==='ios'?'padding':undefined}><ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled"><Text style={s.heading}>{session?'My account':register?'Create account':'Welcome back'}</Text>{feedback}{session?<><View style={s.banner}><Ionicons name="person-circle-outline" size={65} color={blue}/><View style={{flex:1}}><Text style={s.heading}>{session.user.name}</Text><Text>{session.user.email}</Text></View></View>{button('My wishlist',()=>go('Wishlist'))}{button('My cart',()=>go('Cart'),true)}{button('Sign out',()=>void run(async()=>{await storage.clear();dispatch(setSession(null));setTab('Profile');}),true)}</>:<>{register&&field('Full name',name,setName)}{field('Email',email,setEmail,false,'email-address')}{register&&field('Phone',phone,setPhone,false,'phone-pad')}{field('Password',password,setPassword,!showPassword)}{register&&field('Confirm password',confirm,setConfirm,!showPassword)}<TouchableOpacity onPress={()=>setShowPassword(v=>!v)}><Text style={s.price}>{showPassword?'Hide password':'Show password'}</Text></TouchableOpacity>{button(register?'Create account':'Sign in',authenticate)}{button(register?'Already have an account?':'Create an account',()=>{setRegister(v=>!v);setError('');},true)}<Text style={s.muted}>Your account connects directly to the course API.</Text></>}</ScrollView></KeyboardAvoidingView>
 :tab==='Cart'?<ScrollView contentContainerStyle={s.content}><Text style={s.heading}>My Cart · {cartCount} items</Text>{feedback}{!session?button('Sign in to view cart',()=>go('Profile')):cart.lines.length===0?empty('cart-outline','Your bag is empty','Add something you like.'):cart.lines.map(l=><View key={l.product.id} style={s.cartLine}><Image source={{uri:l.product.thumbnail}} style={{width:82,height:90}} resizeMode="contain"/><View style={{flex:1,gap:8}}><Text style={s.name}>{l.product.title}</Text><Text style={s.price}>{money(l.price*l.count)}</Text><View style={s.row}><TouchableOpacity disabled={busy} onPress={()=>quantity(l.product,l.count-1)}><Ionicons name="remove-circle-outline" size={28} color={blue}/></TouchableOpacity><Text>{l.count}</Text><TouchableOpacity disabled={busy} onPress={()=>quantity(l.product,l.count+1)}><Ionicons name="add-circle-outline" size={28} color={blue}/></TouchableOpacity><View style={{flex:1}}/><TouchableOpacity disabled={busy} onPress={()=>quantity(l.product,0)}><Ionicons name="trash-outline" size={24} color={blue}/></TouchableOpacity></View></View></View>)}{!!session&&cart.lines.length>0&&<View style={s.cartLine}><Text style={s.heading}>Total</Text><Text style={s.heading}>{money(cart.total)}</Text></View>}{button('Refresh cart',()=>void refresh(),true)}</ScrollView>
 :<FlatList key={tab} data={items} numColumns={2} keyExtractor={p=>p.id} renderItem={card} columnWrapperStyle={{gap:12}} contentContainerStyle={s.content} refreshing={busy} onRefresh={()=>void refresh()} ListHeaderComponent={<><View style={s.banner}><View style={{flex:1,gap:8}}><Text style={s.bannerTitle}>{tab==='Home'?'Find your next favorite':'Save what you love'}</Text><Text>{tab==='Home'?'Explore the collection':'Keep your favorites in one place.'}</Text></View>{products[0]&&<Image source={{uri:products[0].thumbnail}} style={{width:105,height:120}} resizeMode="contain"/>}</View>{tab==='Home'&&<><TextInput style={s.input} placeholder="Search products" value={query} onChangeText={setQuery}/><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:8,paddingVertical:10}}>{categories.map(c=><TouchableOpacity key={c} onPress={()=>setCategory(c)} style={[s.chip,category===c&&{backgroundColor:blue}]}><Text style={{color:category===c?'white':blue}}>{c}</Text></TouchableOpacity>)}</ScrollView></>}<View style={[s.row,{justifyContent:'space-between'}]}><Text style={s.heading}>{tab==='Home'?'Products':'My Wishlist'}</Text><Text style={s.muted}>{items.length} items</Text></View>{feedback}{tab==='Wishlist'&&!session&&button('Sign in to access wishlist',()=>go('Profile'))}</>} ListEmptyComponent={!busy&&!error&&(tab==='Home'||session)?empty(tab==='Home'?'search-outline':'heart-outline',tab==='Home'?'No products found':'No favorites yet',tab==='Home'?'Try a different search.':'Tap a heart to save a product.'):null}/>}
 <View style={s.nav}>{tabs.map((t,i)=><TouchableOpacity key={t} onPress={()=>go(t)} style={s.navItem}><View style={[s.navIcon,tab===t&&{backgroundColor:'white'}]}><Ionicons name={icons[i]} size={23} color={tab===t?blue:'white'}/></View><Text style={s.navText}>{t}{t==='Wishlist'&&wishlist.length?' ('+wishlist.length+')':''}</Text></TouchableOpacity>)}</View>
 <Modal visible={!!detail} animationType="slide" onRequestClose={()=>setDetail(null)}>{detail&&<SafeAreaView style={s.safe}><ScrollView contentContainerStyle={s.content}>{button('Back',()=>setDetail(null),true)}<Image source={{uri:detail.thumbnail}} style={{height:270,width:'100%'}} resizeMode="contain"/><Text style={s.heading}>{detail.title}</Text><Text style={s.price}>{money(detail.price)}</Text><Text>{detail.description}</Text>{feedback}{button(wishlist.some(w=>w.id===detail.id)?'Remove from wishlist':'Add to wishlist',()=>favorite(detail))}{button('Add to cart',()=>add(detail),true)}</ScrollView></SafeAreaView>}</Modal></SafeAreaView>;
}
const s=StyleSheet.create({safe:{flex:1,backgroundColor:'#fff'},header:{paddingHorizontal:20,paddingVertical:10,flexDirection:'row',justifyContent:'space-between',alignItems:'center'},logo:{fontWeight:'800',fontSize:30,color:blue},content:{padding:16,paddingBottom:24,gap:12},banner:{backgroundColor:'#FFD74B',borderRadius:18,padding:18,flexDirection:'row',alignItems:'center',minHeight:145,gap:10},bannerTitle:{fontWeight:'800',fontSize:26,color:blue},heading:{fontSize:20,fontWeight:'700',color:blue},muted:{fontSize:12,color:'#68788A'},name:{fontSize:14,fontWeight:'600',color:'#203650',minHeight:32},price:{fontSize:15,fontWeight:'700',color:blue},row:{flexDirection:'row',alignItems:'center',gap:7},card:{flex:1,maxWidth:'49%',borderWidth:1,borderColor:'#D6E1EB',borderRadius:14,overflow:'hidden',marginBottom:12},picture:{height:145,backgroundColor:'#F5F7FA'},image:{height:'100%',width:'100%'},heart:{position:'absolute',top:8,right:8,backgroundColor:'white',borderRadius:22,padding:7},plus:{backgroundColor:blue,borderRadius:20,padding:7},nav:{backgroundColor:blue,marginHorizontal:8,borderRadius:16,flexDirection:'row',justifyContent:'space-around',paddingVertical:10},navItem:{alignItems:'center',gap:4},navIcon:{padding:8,borderRadius:20},navText:{color:'white',fontSize:11,fontWeight:'600'},button:{backgroundColor:blue,borderRadius:12,padding:14,alignItems:'center'},buttonText:{color:'white',fontWeight:'700'},secondary:{backgroundColor:'#EFF5FA',borderWidth:1,borderColor:'#D6E1EB'},input:{borderWidth:1,borderColor:'#D6E1EB',borderRadius:12,padding:12,marginVertical:6,color:'#203650'},label:{color:'#203650',fontWeight:'600'},chip:{padding:12,borderRadius:22,backgroundColor:'#EFF5FA'},empty:{padding:26,alignItems:'center',gap:12},cartLine:{padding:12,borderWidth:1,borderColor:'#D6E1EB',borderRadius:14,flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:12},error:{backgroundColor:'#FFF0F1',padding:12,borderRadius:12,gap:8},notice:{padding:10,color:'#13653A',backgroundColor:'#E5F7ED',borderRadius:8}});
