import { FC } from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Props { }

const Dropdown: FC<Props> = (props) => {
    return <View style={styles.container}>
        <Text>drop down </Text>
    </View>;
};

const styles = StyleSheet.create({
    container: {},
});

export default Dropdown;