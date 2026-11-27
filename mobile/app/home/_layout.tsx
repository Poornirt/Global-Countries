import { TabBarIcon } from '../../components/TabBarIcon';
import { Tabs } from "expo-router";


export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: 'black',
        tabBarShowLabel: false
      }}>

      <Tabs.Screen name="index" options={{ href: null }} />

      <Tabs.Screen
        name="countries"
        options={{
          title: 'Countries',
          tabBarIcon: ({ color }) => <TabBarIcon name="globe" color={color} />,
        }}
      />
      <Tabs.Screen
        name="continents"
        options={{
          title: 'Continents',
          tabBarIcon: ({ color }) => <TabBarIcon name="key" color={color} />,
        }}
      />
      <Tabs.Screen
        name="quiz"
        options={{
          title: 'Quiz',
          headerTitle: "Quiz",
          headerShown: false,
          tabBarIcon: ({ color }) => <TabBarIcon name="question" color={color} />,
        }}
      />
    </Tabs>
  );
}
