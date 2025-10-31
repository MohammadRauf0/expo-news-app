import { StyleSheet, View } from "react-native";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import RestaurantSelector from "@/components/RestaurantSelector";
import { StatusBar } from "expo-status-bar";

type Props = {};

const Page = (props: Props) => {
  const { top: safeTop } = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: safeTop }]}>
      <StatusBar style="dark" />
      <RestaurantSelector />
    </View>
  );
};

export default Page;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
