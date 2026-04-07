import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text, Avatar, Surface, IconButton } from 'react-native-paper';
import InputBar from "./InputBar";

export default function({scrollToBottom, sendMessage, setInputBarText, inputBarText}){
    return(
        <View style={styles.container}>
            {/* Food Icon - Much better than "Stuff here" */}
            <Surface style={styles.iconCircle} elevation={2}>
                <IconButton icon="silverware-fork-knife" size={40} iconColor="#E91E63" />
            </Surface>

            <Text variant="headlineMedium" style={styles.title}>
                Ready to Order? 🍕
            </Text>
            
            <Text variant="bodyLarge" style={styles.subtitle}>
                Our AI Assistant is ready. You can ask for a pizza, a burger, or check your loyalty points!
            </Text>

            {/* Quick Suggestion Chips - Looks very "AI" */}
            <View style={styles.chipContainer}>
                <Surface style={styles.chip} elevation={1}>
                    <Text style={styles.chipText}>"I want a large pizza"</Text>
                </Surface>
                <Surface style={styles.chip} elevation={1}>
                    <Text style={styles.chipText}>"Add a burger to my order"</Text>
                </Surface>
            </View>

            <View style={styles.inputWrapper}>
                <InputBar 
                    onSendPressed={sendMessage} 
                    onSizeChange={() => scrollToBottom(false)}
                    onChangeText={setInputBarText}
                    text={inputBarText}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center', 
        alignItems: 'center',
        padding: 30,
        backgroundColor: '#FFFFFF',
    },
    iconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#FFF0F5',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontWeight: '900',
        color: '#333',
        marginBottom: 10,
    },
    subtitle: {
        textAlign: 'center',
        color: '#777',
        lineHeight: 22,
        marginBottom: 40,
    },
    chipContainer: {
        width: '100%',
        gap: 10,
        marginBottom: 50,
    },
    chip: {
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 25,
        backgroundColor: '#f8f9fa',
        borderWidth: 1,
        borderColor: '#eee',
    },
    chipText: {
        color: '#E91E63',
        fontWeight: '600',
        textAlign: 'center',
    },
    inputWrapper: {
        width: '100%',
        paddingBottom: 20,
    }
});