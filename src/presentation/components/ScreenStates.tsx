import React from 'react';
import {ActivityIndicator,Text,View} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {Button} from './Button';
import {s,blue} from '../theme';
import type {ShopController} from '../hooks/useShopController';
export function Feedback({controller:c}:{controller:ShopController}) {
  return <>{c.busy&&<ActivityIndicator color={blue}/>}
    {!!c.error&&<View style={s.error}><Text style={{color:'#922638'}}>{c.error}</Text><Button label="Refresh data" onPress={c.refresh} secondary disabled={c.busy}/></View>}
    {!!c.notice&&<Text accessibilityLiveRegion="polite" style={s.notice}>{c.notice}</Text>}</>;
}
export function EmptyState({icon,title,body,onBrowse}:{icon:'heart-outline'|'cart-outline'|'search-outline';title:string;body:string;onBrowse:()=>void}) {
  return <View style={s.empty}><Ionicons name={icon} size={52} color={blue}/><Text style={s.heading}>{title}</Text><Text style={s.muted}>{body}</Text><Button label="Browse products" onPress={onBrowse}/></View>;
}
