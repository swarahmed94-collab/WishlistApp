import React,{useState} from 'react';
import {Text} from 'react-native';
import {s} from '../theme';
import {Button} from '../components/Button';
import {AuthField} from '../components/AuthField';
import {Feedback} from '../components/ScreenStates';
import type {ShopController} from '../hooks/useShopController';
export function RegisterScreen({controller:c,onLogin}:{controller:ShopController;onLogin:()=>void}) {
  const [name,setName]=useState('');const [email,setEmail]=useState('');const [phone,setPhone]=useState('');
  const [password,setPassword]=useState('');const [rePassword,setConfirmation]=useState('');
  return <><Text style={s.heading}>Create account</Text><Feedback controller={c}/>
    <AuthField label="Full name" value={name} onChange={setName}/>
    <AuthField label="Email" value={email} onChange={setEmail} keyboardType="email-address"/>
    <AuthField label="Phone" value={phone} onChange={setPhone} keyboardType="phone-pad"/>
    <AuthField label="Password" value={password} onChange={setPassword} secure/>
    <AuthField label="Confirm password" value={rePassword} onChange={setConfirmation} secure/>
    <Button label="Create account" disabled={c.busy} onPress={()=>void c.signUp({name,email,phone,password,rePassword})}/>
    <Button label="Already have an account?" onPress={onLogin} secondary disabled={c.busy}/></>;
}
