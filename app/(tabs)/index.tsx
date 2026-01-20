import { Image, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router';

const index = () => {
  const router = useRouter();
  return (
    <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <View>
      <Image
        source={require('../../assets/images/Study.png')}
        style={{ width: 400, height: 400, resizeMode: 'contain' }}
      />
<Text style={{ fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginTop: 20 }}>
  Read your favourite books
</Text>
 <Text style={{ fontSize: 16, textAlign: 'center', marginTop: 10, color: 'gray' }}>
  Explore a vast collection of books and enjoy reading anytime, anywhere.
</Text>

<TouchableOpacity
  style={{
    backgroundColor: '#007BFF',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 10,
    marginTop: 30,
    alignSelf: 'center',

  }}
  onPress={() => {
    router.push('/(tabs)/book');
  }}
>
  <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' }}>Get Started</Text>
</TouchableOpacity>   
    </View>
    </SafeAreaView>
  )
}

export default index
