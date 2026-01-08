import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, ToastAndroid } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useRouter } from "expo-router";
import { auth } from './../../../configs/FirebaseConfig.js';
import { createUserWithEmailAndPassword } from 'firebase/auth';

export default function SignUp() {
    const navigation = useNavigation();
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullname, setFullname] = useState('');

    // Hide the header when this component is mounted
    useEffect(() => {
        navigation.setOptions({ headerShown: false });

        // Cleanup function to restore the header when the component is unmounted
        return () => {
            navigation.setOptions({ headerShown: true });
        };
    }, [navigation]);

    const OnCreateAccount = () => {
        // Check if any field is empty
        if (!fullname || !email || !password) {
            ToastAndroid.show("Please fill all the fields", ToastAndroid.LONG);
            return;
        }

        createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                // Signed up successfully
                const user = userCredential.user;
                router.replace('/mytrip')
                console.log(user);
                ToastAndroid.show("Account created successfully!", ToastAndroid.LONG);

                // Redirect to home screen or any other route after signup
                // router.replace('');
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                console.log(errorCode, errorMessage);

                // Show error message
                ToastAndroid.show(`Error: ${errorMessage}`, ToastAndroid.LONG);
            });
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.innerContainer}>
                <Text style={styles.title}>Sign Up</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Name"
                    onChangeText={(value) => setFullname(value)}
                    autoCapitalize="words"
                />

                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    keyboardType="email-address"
                    onChangeText={(value) => setEmail(value)}
                    autoCapitalize="none"
                />

                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    secureTextEntry
                    onChangeText={(value) => setPassword(value)}
                    autoCapitalize="none"
                />

                <TouchableOpacity onPress={OnCreateAccount} style={styles.button}>
                    <Text style={styles.buttonText}>Sign Up</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.signInLink} onPress={() => { router.replace('auth/sign-in') }}>
                    <Text style={styles.signInText}>Already have an account? Sign In</Text>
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
        padding: 20,
    },
    innerContainer: {
        width: '100%',
        maxWidth: 400,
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
    signInLink: {
        alignItems: 'center',
    },
    signInText: {
        color: '#007BFF',
        fontSize: 16,
    },
});
