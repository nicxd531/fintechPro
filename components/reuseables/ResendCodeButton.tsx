import { useSignUp } from "@clerk/clerk-expo";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from "react-native";

interface ResendCodeButtonProps {
    timeoutSeconds?: number; // coolDown time
}

export const ResendCodeButton: React.FC<ResendCodeButtonProps> = ({ timeoutSeconds = 30 }) => {
    const { signUp } = useSignUp();
    const [loading, setLoading] = useState(false);
    const [seconds, setSeconds] = useState(10); // starting time
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        let timer: any
        if (isActive && seconds > 0) {
            timer = setInterval(() => {
                setSeconds((prev) => prev - 1);
            }, 1000);
        } else if (seconds === 0) {
            setIsActive(false);
        }

        return () => clearInterval(timer);
    }, [isActive, seconds]);
    const startCountdown = () => {
        setSeconds(10); // reset to 10 seconds each time
        setIsActive(true);
    };

    const handleResend = async () => {
        startCountdown()
        if (isActive) return;
        try {
            await signUp!.prepareEmailAddressVerification({ strategy: 'email_code' })

        } catch (err: any) {
            console.error("❌ Failed to resend code:", err.errors?.[0]?.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <TouchableOpacity
            style={[styles.button]}
            onPress={handleResend}
            disabled={isActive || loading}
        >
            {loading ? (
                <ActivityIndicator color="#fff" />
            ) : (
                <Text style={[styles.text, { color: isActive ? "#A9A9A9" : "#1E90FF" }]}>
                    {isActive ? `Resend in ${seconds}s` : "Resend Code"}
                </Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 40,
        color: "#fff",
    },
    enabled: {
        color: "#1E90FF",
    },
    disabled: {
        color: "#A9A9A9",
    },
    text: {
        color: "#000",
        fontSize: 16,
        fontWeight: "bold",
    },
    timer: { fontSize: 32, marginBottom: 20 },
});
