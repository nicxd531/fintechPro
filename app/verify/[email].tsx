import { showToast } from '@/components/reuseables/request';
import { ResendCodeButton } from '@/components/reuseables/ResendCodeButton';
import Colors from '@/constants/Colors';
import { defaultStyles } from '@/constants/Styles';
import { isClerkAPIResponseError, useSignUp } from '@clerk/clerk-expo';
import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { FC, Fragment, useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CodeField, Cursor, useBlurOnFulfill, useClearByFocusCell } from "react-native-confirmation-code-field";

// interface Props { }

const Page: FC = () => {
    const router = useRouter();
    const CELL_COUNT = 6
    const { email } = useLocalSearchParams<{ email: string }>()
    const [code, setCode] = useState('')
    const [loading, setLoading] = useState(false)
    const { signUp, setActive } = useSignUp()
    const ref = useBlurOnFulfill({ value: code, cellCount: CELL_COUNT })
    const [props, getCellOnLayoutHandler] = useClearByFocusCell({
        value: code,
        setValue: setCode,
    });

    useEffect(() => {
        if (code.length === 6) {
            // Handle code submission
            console.log("Code submitted:", code);
            // You can add your verification logic here
            verifyCode();
        }
    }, [code])
    const verifyCode = async () => {
        try {
            setLoading(true);
            // Assuming signUp.verifyCode is the method to verify the code465172
            await signUp!.attemptEmailAddressVerification({ code });

            await setActive!({ session: signUp!.createdSessionId });
            showToast("success", "Code verified successfully");
            router.replace('/login');

            console.log("Code verified successfully");

        } catch (error) {
            setLoading(false);
            showToast("error");
            console.error("Error verifying code:", JSON.stringify(error, null, 2));
            if (isClerkAPIResponseError(error)) {
                console.error("Clerk API Error:", error.errors);
            }
            // Handle error (e.g., show an alert)
        }
    }

    return <View style={[defaultStyles.container, styles.container]}>
        <Text style={defaultStyles.header}> 6-dIgit code</Text>
        <Text style={defaultStyles.descriptionText}>A code has been sent to {email}, unless you already have an account</Text>
        <CodeField
            ref={ref}
            onChangeText={setCode}
            value={code}
            cellCount={CELL_COUNT}
            rootStyle={styles.codeFieldRoot}
            keyboardType="number-pad"
            textContentType="oneTimeCode"
            renderCell={({ index, symbol, isFocused }) => (
                <Fragment key={index}>
                    <View
                        onLayout={getCellOnLayoutHandler(index)}
                        style={[styles.cellRoot, isFocused && styles.focusCell]}
                        key={index}
                    >

                        <Text
                            style={styles.cellText} >{symbol || (isFocused ? <Cursor /> : null)}</Text>
                    </View>
                    {index === 2 ? <View key={`separator-${index}`} style={styles.separator} /> : null}
                </Fragment>
            )}
            {...props}
        />
        <ResendCodeButton />
        <Link href="/login" replace asChild style={{ marginTop: 20 }}>
            <TouchableOpacity>
                <Text style={defaultStyles.textLink}>already have an account Log in</Text>
            </TouchableOpacity>
        </Link>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            {loading ? <ActivityIndicator size={40} /> : null}
        </View>
    </View>;
};

const styles = StyleSheet.create({
    container: {
        flex: 1,

    },
    codeFieldRoot: {
        marginTop: 20,
        marginLeft: "auto",
        marginRight: "auto",
        gap: 12
    },
    cellRoot: {
        width: 45,
        height: 60,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: Colors.lightGray,
        borderRadius: 8,
    },
    cellText: {
        fontSize: 36,
        color: "#000",
        fontWeight: "500",
    },
    cell: {
        width: 40,
        height: 40,
        lineHeight: 38,
        fontSize: 24,
        borderWidth: 2,
        borderColor: "#00000030",
        textAlign: "center",
    },
    focusCell: {
        borderColor: "#000",
    },
    separator: {
        width: 10,
        height: 2,
        backgroundColor: Colors.gray,
        alignSelf: "center",

    },
});

export default Page;