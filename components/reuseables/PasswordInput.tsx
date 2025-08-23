// components/PasswordInput.tsx
import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, StyleSheet, TextInputProps } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "@/constants/Colors";

interface PasswordInputProps extends TextInputProps {
    placeholder?: string;
    value: string;
    onChangeText: (text: string) => void;
}

const PasswordInput: React.FC<PasswordInputProps> = ({
    placeholder = "Enter password",
    value,
    onChangeText,
    ...rest
}) => {
    const [secure, setSecure] = useState(true);

    return (
        <View style={styles.container}>
            <TextInput
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                secureTextEntry={secure}
                style={styles.input}
                {...rest}
            />

            <TouchableOpacity onPress={() => setSecure(!secure)}>
                <Ionicons name={secure ? "eye-off" : "eye"} size={22} color="#666" />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#ccc",
        paddingHorizontal: 10,
        marginVertical: 6,
        backgroundColor: Colors.lightGray,
        borderRadius: 16,
        fontSize: 16,
        minHeight: 48
    },
    input: {
        flex: 1,

        backgroundColor: Colors.lightGray,
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 16,
        fontSize: 16,
        minHeight: 48
    },
});

export default PasswordInput;
