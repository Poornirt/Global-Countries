import { Image, Text, View } from 'react-native';
import { Button } from '@/components/Button';
import { router } from 'expo-router';

export default function redirect() {
   return (
      <View className="flex-1 items-center justify-center gap-4">
         <Button title='Pick Random Country Flag' onPress={() => { router.push("/home/quiz/randomCountries") }}></Button>
         <Button title='Pick Countries by Continent' onPress={() => { router.push("/home/quiz/randomCountries") }}></Button>
      </View>
   );
}