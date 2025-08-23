import { useAuth } from "@clerk/clerk-expo";
import React from "react";
import { Button, View } from "react-native";

export default function LogoutButton() {
    const { signOut } = useAuth();

    return (
        <View style={{ marginTop: 50, width: "50%" }}>
            <Button title="Logout" onPress={() => signOut()} />
        </View>
    );
}