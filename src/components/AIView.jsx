import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, KeyboardAvoidingView, Keyboard, Platform } from 'react-native';
import { handleInput } from '../Order';
import ChatView from './ChatView'
import WelcomeView from './WelcomeView';

export default function(){
  const [messages, setMessages] = useState([]);
  const [inputBarText, setInputBarText] = useState('');
  const [isTyping, setIsTyping] = useState(false); // NEW: AI typing state
  const scrollViewRef = useRef(null);

  const scrollToBottom = (animated = true) => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated });
    }, 100);
  };

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', () => scrollToBottom());
    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => scrollToBottom());
    scrollToBottom(false);
    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]); // Scroll if bot starts typing

  const sendMessage = () => {
    if (inputBarText.trim().length === 0) return;

    // 1. Add User Message
    const userMsg = { direction: 'right', text: inputBarText };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = inputBarText; 
    setInputBarText('');

    // 2. Show "AI is thinking"
    setIsTyping(true);

    // 3. Delayed AI Response (Simulates processing)
    setTimeout(() => {
      const aResponse = handleInput(currentInput);
      const botMessages = aResponse.map(text => ({ direction: "left", text }));
      
      setMessages(prev => [...prev, ...botMessages]);
      setIsTyping(false);
    }, 1200); // 1.2 second delay
  };

  return (
    <View style={styles.outer}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={{ flex: 1 }}
      >
        {messages.length ? (
          <ChatView 
            scrollToBottom={scrollToBottom} 
            sendMessage={sendMessage} 
            scrollViewRef={scrollViewRef} 
            styles={styles} 
            messages={messages} 
            isTyping={isTyping} // Pass this to ChatView to show a loader
            setInputBarText={setInputBarText}
            inputBarText={inputBarText}  
          />
        ) : (
          <WelcomeView 
            scrollToBottom={scrollToBottom} 
            sendMessage={sendMessage} 
            scrollViewRef={scrollViewRef} 
            styles={styles} 
            setInputBarText={setInputBarText}
            inputBarText={inputBarText}  
          />
        )}
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  outer: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
    backgroundColor: '#F7F9FC' // Slightly off-white looks more "Pro"
  },
  messages: {
    flex: 1
  },
});