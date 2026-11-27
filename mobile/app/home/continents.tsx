import React from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import { Feather, FontAwesome } from '@expo/vector-icons';
import { useGetAllContinentsQuery } from '../../rtk/service/generated';

function renderItem({ item: continent }: { item: { name: string, code: string, countries: { emoji: string, code: string; }[] } }) {
  return (
    <View className="flex flex-row bg-white items-center justify-between p-2">
      <View>
        <Text>{continent.name}</Text>
        <FlatList
          data={continent.countries}
          horizontal
          showsHorizontalScrollIndicator={true}
          keyExtractor={(country) => country.code}
          renderItem={({ item }) => (
            <Text style={{ fontSize: 32, marginRight: 8 }}>{item.emoji}</Text>
          )}
        />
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
    </View>
  );
}

const Separator = () => <View className={`h-[1px] bg-gray-200`} />;

export default function ContinentsScreen() {

  const { data, isLoading, refetch, isFetching, isError, error } = useGetAllContinentsQuery();

  const continents = data?.continents ?? [];

  if (isLoading) {
    return (
      <View className={`flex flex-column flex-1 justify-center items-center`}>
        <ActivityIndicator />
      </View>
    );
  }

  if (isError) {
    return (<View className={`flex flex-column flex-1 justify-center items-center`}>
      <Text>Something went wrong... +`${JSON.stringify(error)}`</Text>
    </View>
    )
  }

  return (
    <View className={`flex flex-column flex-1`}>
      <FlatList
        data={continents.map((continent) => ({
          ...continent,
          title: continent.name.length > 30 ? continent.name.substring(0, 30) + '...' : continent.name,
        }))}
        keyExtractor={(continent) => continent.code}
        ItemSeparatorComponent={Separator}
        renderItem={renderItem}
        onRefresh={refetch}
        refreshing={isFetching}
      />
    </View>
  );
}
