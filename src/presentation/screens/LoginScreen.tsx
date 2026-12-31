import React,{useState} from 'react';
import {Text,TouchableOpacity} from 'react-native';
import {s} from '../theme';
import {Button} from '../components/Button';
import {AuthField} from '../components/AuthField';
import {Feedback} from '../components/ScreenStates';
import type {ShopController} from '../hooks/useShopController';
export function LoginScreen({controller:c,onRegister}:{controller:ShopController;onRegister:()=>void}) {
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [show,setShow]=useState(false);
  return <><Text style={s.heading}>Welcome back</Text><Feedback controller={c}/>
    <AuthField label="Email" value={email} onChange={setEmail} keyboardType="email-address"/>
    <AuthField label="Password" value={password} onChange={setPassword} secure={!show}/>
    <TouchableOpacity onPress={()=>setShow(v=>!v)}><Text style={s.price}>{show?'Hide password':'Show password'}</Text></TouchableOpacity>
    <Button label="Sign in" disabled={c.busy} onPress={()=>void c.signIn(email,password)}/>
    <Button label="Create an account" onPress={onRegister} secondary disabled={c.busy}/></>;
}
