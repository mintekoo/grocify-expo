import { SafeAreaView, View, Text, Pressable } from "react-native";

export default function Index() {
  return (
    <SafeAreaView className="flex-1 bg-slate-100">
      <View className="flex-1 justify-center px-6">
        <View className="rounded-3xl bg-white p-8 shadow-lg">
          <Text className="text-5xl">🛒</Text>

          <Text className="mt-4 text-4xl font-bold text-slate-900">
            Welcome to Grocify
          </Text>

          <Text className="mt-3 text-base leading-7 text-slate-600">
            Shop fresh groceries, discover great deals, and enjoy a seamless
            shopping experience built with Expo and React Native.
          </Text>

          <Pressable className="mt-8 rounded-2xl bg-emerald-600 py-4 active:bg-emerald-700">
            <Text className="text-center text-lg font-semibold text-white">
              Get Started
            </Text>
          </Pressable>

          <Pressable className="mt-4 rounded-2xl border border-slate-300 py-4">
            <Text className="text-center text-lg font-medium text-slate-700">
              Browse Products
            </Text>
          </Pressable>
        </View>

        <Text className="mt-8 text-center text-sm text-slate-500">
          Edit <Text className="font-semibold">src/app/index.tsx</Text> to start
          building your app.
        </Text>
      </View>
    </SafeAreaView>
  );
}