import React,{useState} from 'react';
import {View,Text,ScrollView,KeyboardAvoidingView,Platform} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {s,blue} from '../theme';
import {Button} from '../components/Button';
import {Feedback} from '../components/ScreenStates';
import {LoginScreen} from './LoginScreen';
import {RegisterScreen} from './RegisterScreen';
import type {ShopController} from '../hooks/useShopController';
export function ProfileScreen({controller:c}:{controller:ShopController}) {
  const [register,setRegister]=useState(false);
  return <KeyboardAvoidingView style={{flex:1}} behavior={Platform.OS==='ios'?'padding':undefined}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.content}>
      {c.session?<><Text style={s.heading}>My account</Text><Feedback controller={c}/>
        <View style={s.banner}><Ionicons name="person-circle-outline" size={65} color={blue}/><View style={{flex:1}}><Text style={s.heading}>{c.session.user.name}</Text><Text>{c.session.user.email}</Text></View></View>
        <Button label="My wishlist" onPress={()=>c.go('Wishlist')}/><Button label="My cart" secondary onPress={()=>c.go('Cart')}/><Button label="Sign out" secondary disabled={c.busy} onPress={c.signOut}/>
        </>:register?<RegisterScreen controller={c} onLogin={()=>setRegister(false)}/>:<LoginScreen controller={c} onRegister={()=>setRegister(true)}/>}
    </ScrollView></KeyboardAvoidingView>;
}
