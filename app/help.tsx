import { FC } from 'react';
import { StyleSheet, View, Text } from 'react-native'

interface Props { }

const help: FC<Props> = (props) => {
    return <View style={styles.container}>
        <Text>page</Text>
    </View>;
};

const styles = StyleSheet.create({
    container: {},
});

export default help;