import { useAssets } from 'expo-asset';
import { ResizeMode, Video } from 'expo-av';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FC } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import Colors from '@/constants/Colors';
import { defaultStyles } from '@/constants/Styles';

interface Props { }

const Index: FC<Props> = (props) => {
    const [assets] = useAssets([require("@/assets/videos/intro.mp4")]);
    return <View style={styles.container}>
        <StatusBar style="light" translucent />
        {assets && (
            <Video
                isMuted
                isLooping
                shouldPlay
                source={{ uri: assets[0].uri }} style={styles.video} resizeMode={ResizeMode.COVER} />
        )}
        <View style={{ padding: 20, marginTop: 80 }}>
            <Text style={styles.header}>
                Welcome to the App! This is the home screen.
            </Text>
        </View>
        <View style={styles.buttons}>
            <Link href="/login" style={[defaultStyles.pillButton, { flex: 1, backgroundColor: Colors.dark }]} asChild>
                <TouchableOpacity>
                    <Text style={{ color: "#fff", fontSize: 22, fontWeight: "500" }}>Log in</Text>
                </TouchableOpacity>
            </Link>
            <Link href="/signup" style={[defaultStyles.pillButton, { flex: 1, backgroundColor: "#fff" }]} asChild>
                <TouchableOpacity>
                    <Text style={{ fontSize: 22, fontWeight: "500" }}>Sign Up</Text>
                </TouchableOpacity>
            </Link>
        </View>
    </View>;
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'space-between'
    },
    video: {
        alignSelf: "stretch",
        ...StyleSheet.absoluteFillObject, // covers the whole screen, including status bar
        zIndex: -1,
    },
    header: {
        fontSize: 24,
        textAlign: 'center',
        fontWeight: "900",
        color: "#fff",
        textTransform: "uppercase",
    },
    buttons: {
        flexDirection: "row",
        justifyContent: "center",
        gap: 20,
        marginBottom: 60,
        paddingHorizontal: 20

    }
});

export default Index;