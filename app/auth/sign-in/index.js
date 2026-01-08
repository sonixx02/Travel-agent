import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, ToastAndroid } from 'react-native';
import React, { useEffect ,useState} from 'react';
import { useNavigation } from '@react-navigation/native'; // Use if you have navigation
import { auth } from './../../../configs/FirebaseConfig.js';
import { useRouter } from "expo-router"; 
import {  signInWithEmailAndPassword } from "firebase/auth";

export default function SignIn() {
  const navigation = useNavigation();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const OnSignin = () => {
    if(!email && !password){
      ToastAndroid.show("please enter email and password",ToastAndroid.LONG)
      return;
    }
    signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      // Signed in 
      const user = userCredential.user;
      router.replace('/mytrip')
      // ...
      console.log(user);
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      console.log(errorCode,errorMessage);
      if(errorCode == 'auth/invalid-credential'){
        ToastAndroid.show("invalid credetnials",ToastAndroid.LONG)
      }
    });} 
    


  // Hide the header when this component is mounted
  useEffect(() => {
    navigation.setOptions({ headerShown: false });

    // Cleanup function to restore the header when the component is unmounted
    return () => {
      navigation.setOptions({ headerShown: true });
    };
  }, [navigation]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.innerContainer}>
        <Text style={styles.title}>Sign In</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          onChangeText={(value) => setEmail(value)}
        />
        
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          onChangeText={(value) => setPassword(value)}
          autoCapitalize="none"
        />
        
        <TouchableOpacity style={styles.button} onPress={OnSignin}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.createAccount}  onPress={() => router.replace('auth/sign-up')}>
          <Text style={styles.createAccountText}>Create Account</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  innerContainer: {
    width: '80%',
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#007BFF',
    borderRadius: 5,
    paddingVertical: 15,
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
  },
  createAccount: {
    alignItems: 'center',
  },
  createAccountText: {
    color: '#007BFF',
    fontSize: 16,
  },
});
