import { CreateTripProvider } from "@/context/CreateTripContext";
import { Stack } from "expo-router";
// import { useFonts } from "expo-font";

export default function RootLayout() {

  // useFonts({
  //   'outfit':require('./../assets/fonts/Outfit-Regular.ttf')
  // })
  return (
    <CreateTripProvider>
    <Stack screenOptions={{headerShown:false}}>
      <Stack.Screen name="index" options={{headerShown:false}}/>
      <Stack.Screen name="(tabs)"/>
    </Stack>
    </CreateTripProvider>
  );
}
