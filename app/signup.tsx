import Colors from '@/constants/Colors';

import { useAuth } from '@/components/reuseables/hooks/useAuth';
import PasswordInput from '@/components/reuseables/PasswordInput';
import { defaultStyles } from '@/constants/Styles';
import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Signup() {
    // const keyboardVerticalOffset = Platform.OS === "ios" ? 90 : 0;
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const router = useRouter();

    const { signUpUser, errorMessage, loading } = useAuth()
    // const onSignup = async () => {
    //     if (password !== confirmPassword) {
    //         setErrorMessage("Passwords do not match");
    //         return;
    //     }
    //     if (!isLoaded) {
    //         console.log("Clerk not loaded yet...");
    //         return;
    //     }

    //     try {
    //         setLoading(true);
    //         setErrorMessage('');
    //         await signUp!.create({
    //             emailAddress: email,
    //             password: password,
    //         });
    //         await signUp!.prepareEmailAddressVerification({ strategy: 'email_code' });
    //         showToast('success');
    //         router.push({
    //             pathname: '/verify/[email]',
    //             params: { email: email }
    //         });
    //     } catch (error: any) {
    //         console.error("Error during sign up:", error);
    //         showToast("error");
    //         // setErrorMessage(error.errors?.[0]?.message || "Sign up failed");
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    return (
        <View style={defaultStyles.container}>
            <Text style={defaultStyles.header}>Lets get Started!</Text>
            <Text style={defaultStyles.descriptionText}>
                Enter your email and password to create your account.
            </Text>
            <View style={styles.inputContainer}>
                <TextInput
                    placeholder="Email address"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    style={[styles.input, { flex: 1 }]}
                    placeholderTextColor={Colors.gray}
                    value={email}
                    onChangeText={setEmail}
                />
            </View>
            <PasswordInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
            />
            <PasswordInput
                placeholder="Confirm Password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
            />

            {errorMessage ? (
                <Text style={styles.errorText}>{errorMessage}</Text>
            ) : null}
            <Link href={"/login"} replace asChild style={{ marginTop: 20 }}>
                <TouchableOpacity>
                    <Text style={defaultStyles.textLink}>
                        Already have an account? Log in
                    </Text>
                </TouchableOpacity>
            </Link>
            <View style={{ marginTop: 40 }} />
            <TouchableOpacity
                style={[
                    defaultStyles.pillButton,
                    email && password && confirmPassword ? styles.enabled : styles.disabled,
                    { marginBottom: 20, flexDirection: "row", alignItems: "center", justifyContent: "center" }
                ]}
                onPress={() => signUpUser(email, password, confirmPassword, router)}
                disabled={loading}
            >
                {loading ? (
                    <ActivityIndicator size="small" color="#fff" />
                ) : (
                    <Text style={defaultStyles.buttonText}>Continue</Text>
                )}
            </TouchableOpacity>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
                <View style={{ flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: Colors.gray }} />
                <Text style={{ color: Colors.gray, fontSize: 20 }}>or</Text>
                <View style={{ flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: Colors.gray }} />
            </View>

            {/* Extra OAuth options */}
            <TouchableOpacity
                style={[defaultStyles.pillButton, { flexDirection: "row", marginTop: 20 }]}
                onPress={() => console.log("Google login TODO")}
            >
                <Ionicons name="logo-google" size={24} color={Colors.dark} />
                <Text style={[defaultStyles.buttonText, { marginLeft: 10, color: "#000" }]}>
                    Continue with Google
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[defaultStyles.pillButton, { flexDirection: "row", marginTop: 20, marginBottom: 40 }]}
                onPress={() => console.log("Apple login TODO")}
            >
                <Ionicons name="logo-apple" size={24} color={Colors.dark} />
                <Text style={[defaultStyles.buttonText, { marginLeft: 10, color: "#000" }]}>
                    Continue with Apple
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    inputContainer: {
        marginVertical: 12,
        flexDirection: "row",
        alignItems: "center"
    },
    input: {
        backgroundColor: Colors.lightGray,
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 16,
        fontSize: 16,
        minHeight: 48
    },
    enabled: {
        backgroundColor: Colors.primary
    },
    disabled: {
        backgroundColor: Colors.primaryMuted
    },
    errorText: {
        color: "red",
        marginTop: 5,
        marginBottom: 10
    }
});
