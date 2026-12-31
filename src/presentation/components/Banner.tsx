import React from 'react';
import {View,Text,Image} from 'react-native';
import {s} from '../theme';
export function Banner({title,subtitle,image}:{title:string;subtitle:string;image?:string}) {
  return <View style={s.banner}><View style={{flex:1,gap:8}}><Text style={s.bannerTitle}>{title}</Text><Text>{subtitle}</Text></View>
    {!!image&&<Image source={{uri:image}} style={{width:105,height:120}} resizeMode="contain"/>}</View>;
}
