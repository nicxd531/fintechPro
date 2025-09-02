import Dropdown from '@/components/Dropdown';
import RoundBtn from '@/components/reuseables/RoundBtn';
import Colors from '@/constants/Colors';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const Home = () => {
    const balance = 1420;
    const onAddMoney = () => {

    }
    return (
        <ScrollView style={{ flex: 1, backgroundColor: Colors.background }}    >
            <View style={styles.account}>
                <View style={styles.row}>
                    <Text style={styles.balance}>{balance}</Text>
                    <Text>£</Text>
                </View>
            </View>
            {/* <LogoutButton /> */}
            <View style={styles.actionRow}>
                <RoundBtn icon={"add"} text="Send" onPress={onAddMoney} />
                <RoundBtn icon={"refresh"} text="Exchange" onPress={onAddMoney} />
                <RoundBtn icon={"list"} text="Details" onPress={onAddMoney} />
                <Dropdown />
            </View>
        </ScrollView>
    )

}
const styles = StyleSheet.create({
    account: {
        margin: 80,
        alignItems: 'center',
        justifyContent: 'center',
    },
    row: {
        flexDirection: "row",
        alignItems: 'flex-end',

    },
    balance: {
        fontSize: 60,
        fontWeight: 'bold',
    },
    currency: {
        fontSize: 30,
        marginLeft: 5,
    },
    actionRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 20,
    }
})

export default Home