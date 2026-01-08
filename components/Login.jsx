import { View, Text, Image, TouchableOpacity } from "react-native";
import React from "react";
import { useRouter } from "expo-router"; 

export default function Login() {
  const router = useRouter();
  
  return (
    <View>
      <Image
        source={require("./../assets/images/Login.jpg")}
        style={{
          width: "100%",
          height: 520,
        }}
      />

      <View>
        <Text
          style={{
            backgroundColor: "white",
            fontSize: 30,
            marginTop: -20,
            borderTopLeftRadius: 30,
            borderTopRightRadius: 30,
            height: 100,
            padding: 15,
            textAlign: "center",
          }}
        >
          AI Travel Planner
        </Text>
        <Text>
          Welcome, get aboard
        </Text>
       
        <TouchableOpacity 
          style={{
            padding: 15,
            backgroundColor: 'black',
            borderRadius: 99,
            marginTop: '15%'
          }}
          onPress={() => router.push('auth/sign-in')}
        >
          <Text 
            style={{
              color: 'white',
              textAlign: 'center',
            }}
          >
            Get Started
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
