import React from 'react';
import {View,Text,TextInput} from 'react-native';
import {s} from '../theme';
export function AuthField({label,value,onChange,secure=false,keyboardType='default'}:{label:string;value:string;onChange:(s:string)=>void;secure?:boolean;keyboardType?:'default'|'email-address'|'phone-pad'}) {
  return <View><Text style={s.label}>{label}</Text><TextInput accessibilityLabel={label} style={s.input} value={value} onChangeText={onChange} secureTextEntry={secure} keyboardType={keyboardType} autoCapitalize="none" autoCorrect={false}/></View>;
}
