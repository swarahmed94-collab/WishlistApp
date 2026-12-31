import React from 'react';
import {Text, TouchableOpacity} from 'react-native';
import {s, blue} from '../theme';
export function Button({label,onPress,secondary=false,disabled=false}:{label:string;onPress:()=>void;secondary?:boolean;disabled?:boolean}) {
  return <TouchableOpacity accessibilityRole="button" disabled={disabled} style={[s.button, secondary&&s.secondary, disabled&&{opacity:.55}]} onPress={onPress}><Text style={[s.buttonText,secondary&&{color:blue}]}>{label}</Text></TouchableOpacity>;
}
