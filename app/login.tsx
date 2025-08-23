import { useAuth } from '@/components/reuseables/hooks/useAuth';
import PasswordInput from '@/components/reuseables/PasswordInput';
import Colors from '@/constants/Colors';
import { defaultStyles } from '@/constants/Styles';
import Ionicons from "@expo/vector-icons/Ionicons";
import { FC, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const Login: FC = () => {
    const { errorMessage, loading, signInUser } = useAuth()

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
        <View style={defaultStyles.container}>
            <Text style={defaultStyles.header}>Welcome Back</Text>
            <Text style={defaultStyles.descriptionText}>
                Enter your email and password to log in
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

            <View style={styles.inputContainer}>
                <PasswordInput
                    placeholder="Password"
                    value={password}
                    onChangeText={setPassword}
                />
            </View>

            {errorMessage ? (
                <Text style={styles.errorText}>{errorMessage}</Text>
            ) : null}

            <TouchableOpacity
                style={[
                    defaultStyles.pillButton,
                    email && password ? styles.enabled : styles.disabled,
                    { marginTop: 20, marginBottom: 20 },
                ]}
                onPress={() => signInUser(email, password)}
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
                style={[defaultStyles.pillButton, { flexDirection: "row", marginTop: 20 }]}
                onPress={() => console.log("Apple login TODO")}
            >
                <Ionicons name="logo-apple" size={24} color={Colors.dark} />
                <Text style={[defaultStyles.buttonText, { marginLeft: 10, color: "#000" }]}>
                    Continue with Apple
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    inputContainer: {
        marginVertical: 12,
        flexDirection: "row",
        alignItems: "center",
    },
    input: {
        backgroundColor: Colors.lightGray,
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 16,
        fontSize: 16,
        minHeight: 48,
    },
    enabled: {
        backgroundColor: Colors.primary,
    },
    disabled: {
        backgroundColor: Colors.primaryMuted,
    },
    errorText: {
        color: "red",
        marginTop: 5,
        marginBottom: 10,
    },
});

export default Login;
