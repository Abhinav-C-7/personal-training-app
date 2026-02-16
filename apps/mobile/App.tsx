import "./global.css";
import { StatusBar } from 'expo-status-bar';
import { Text, View, Platform, ActivityIndicator } from 'react-native';
import { useEffect, useState } from 'react';

export default function App() {
  const [data, setData] = useState<string>('Loading...');

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Use 10.0.2.2 for Android emulator to access localhost
        const host = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
        const response = await fetch(`http://${host}:3000/api/v1/hello`);
        const json = await response.json();
        setData(json.message || JSON.stringify(json));
      } catch (error) {
        setData('Error fetching: ' + error);
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <View className="flex-1 items-center justify-center bg-gray-100 p-4">
      <Text className="text-2xl font-bold mb-4 text-gray-900">Mobile App</Text>
      <View className="bg-white p-6 rounded-lg shadow-md w-full">
        <Text className="text-gray-500 font-medium mb-2">API Response:</Text>
        <Text className="text-blue-600 text-lg">{data}</Text>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}
