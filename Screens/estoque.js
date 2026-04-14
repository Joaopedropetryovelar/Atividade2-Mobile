import { StyleSheet, Text, View,ScrollView } from 'react-native';
import { Card } from 'react-native-paper';
import { produtos } from './Data/data';
import { useState } from 'react';
import { Button } from 'react-native-web';

export default function estoque({}) {
  const [quantidade,setquantidade]=useState(0)
  return (
    <ScrollView style={{flex:1}}>
    <View style={styles.container}>
    {produtos.map((itens)=>(
      <Card key={itens.id}>
        <Card.Cover source={{uri: itens.Image}}/>
        <Card.Content style={styles.cards}>
          <Text style={styles.txt}>{itens.name}</Text>
          <Text style={styles.txt}>R$:{itens.preco}</Text>
        </Card.Content>
    
         <Button title='+' onPress={()=>setquantidade(quantidade+1)}/>
          <Button title='-' onPress={()=>setquantidade(quantidade-1)}/>
      </Card>
     
      
    ))}
   
      <Text style={styles.qtd}>total de itens: {quantidade}</Text>
    </View>
    </ScrollView>
    
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  cards:{
    width:250
  },
  txt:{
    fontSize:30
  },
  qtd:{
    fontSize:22
  }
});
