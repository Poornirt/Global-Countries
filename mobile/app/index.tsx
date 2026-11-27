import { Link, useRouter } from 'expo-router';
import React from 'react';

import { Button } from '../components/Button';
import { Image, Text, View } from 'react-native';

export default function Index() {
  const router = useRouter();
  return (
    <View className="flex flex-1 justify-center items-center gap-3 px-4">
      <Image
        className="h-20"
        resizeMode="contain"
        source={require('../assets/globomantics-logo-darkblue.png')}
      />
      <Text className="text-2xl text-center">Continents and Countries</Text>
      <Text className="text-lg text-center">
        Explore continents and countries. Create an account to learn about continents and countries!
      </Text>
      <Button title='Get Started' onPress={() => { router.push("/home") }} />
    </View>
  );
}
