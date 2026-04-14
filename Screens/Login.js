import { StyleSheet, Text, View,Button,TextInput, Image } from 'react-native';


export default function Login({navigation}) {
  return (
    <View style={styles.container}>
      <Image  style={styles.img} source={require('./Sources/usuario.png')}/>
      <TextInput placeholder='digite seu email..' style={styles.input}/>
      <TextInput placeholder='digite sua senha..'style={styles.input}/>  

      <Button title='entrar' onPress={()=> navigation.navigate('home')}/>    
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  botao:{
   padding:20
    
  },
  input:{
    padding:15,
    borderRadius:20,
    borderWidth:1,
    marginTop:10
  },
  img:{
    width:200,
    height:200
  }
});

