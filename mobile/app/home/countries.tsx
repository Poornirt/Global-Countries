import React, { useEffect } from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import { Feather, FontAwesome } from '@expo/vector-icons';
import { useGetAllCountriesQueryQuery } from '../../rtk/service/generated';
import { useDispatch, useSelector } from 'react-redux';
import { setCountries } from '../../rtk/quizSlice';


function renderItem({ item: country }: { item: { name: string, code: string, emoji: string } }) {
  return (
    <View className="flex flex-row bg-white items-center justify-between p-2">
      <View className="flex justify-center">
        <Text>{country.name}</Text>
      </View>
      <View className="flex flex-row items-center">
        <FontAwesome.Button
          name="heart"
          size={24}
          backgroundColor="white"
          color="black"
          className="active:bg-slate-100 bg-white pr-0 mr-0"
        />
        <Feather.Button
          name="share"
          size={24}
          backgroundColor="white"
          color="black"
          className="active:bg-slate-100 bg-white pr-0 mr-0"
        />
        <Feather.Button
          name="more-vertical"
          size={24}
          backgroundColor="white"
          color="black"
          className="active:bg-slate-100 bg-white pr-0 mr-0"
        />
      </View>
    </View>
  );
}

const Separator = () => <View className={`h-[1px] bg-gray-200`} />;

export default function CountriesScreen() {

  const { data, isLoading, refetch, isFetching } = useGetAllCountriesQueryQuery();

  const countries = data?.countries ?? [];
  const dispatch = useDispatch();

  // store the countries list
  useEffect(() => {
    if (data?.countries) {
      dispatch(setCountries(data.countries));
    }
  }, [data, dispatch])

  if (isLoading) {
    return (
      <View className={`flex flex-column flex-1 justify-center items-center`}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <View className={`flex flex-column flex-1`}>
      <FlatList
        data={countries.map((country) => ({
          ...country,
          title: country.name.length > 30 ? country.name.substring(0, 30) + '...' : country.name,
        }))}
        keyExtractor={(session) => session.code}
        ItemSeparatorComponent={Separator}
        renderItem={renderItem}
        onRefresh={refetch}
        refreshing={isFetching}
      />
    </View>
  );
}
