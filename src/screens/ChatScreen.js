// src/screens/ChatScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Header, Avatar } from '../components';
import { colors, spacing, textStyles, radius } from '../theme';

const initialMessages = [
  {
    id: '1',
    text: 'Hello! I\'m ready to discuss your birth chart and answer any questions you have.',
    sender: 'astrologer',
    timestamp: '10:30 AM',
  },
  {
    id: '2',
    text: 'Hi! I wanted to ask about my career prospects this month.',
    sender: 'user',
    timestamp: '10:31 AM',
  },
  {
    id: '3',
    text: 'Great question! Based on your chart, Jupiter is transiting your 10th house, which is excellent for career growth. This is a favorable time for new opportunities.',
    sender: 'astrologer',
    timestamp: '10:32 AM',
  },
  {
    id: '4',
    text: 'That\'s encouraging! Should I take the new job offer I received?',
    sender: 'user',
    timestamp: '10:33 AM',
  },
];

export default function ChatScreen({ route, navigation }) {
  const { astrologer } = route.params || {
    astrologer: {
      name: 'Dr. Sarah Williams',
      specialties: ['Vedic', 'Tarot'],
    }
  };

  const [messages, setMessages] = useState(initialMessages);
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (inputText.trim()) {
      const newMessage = {
        id: Date.now().toString(),
        text: inputText,
        sender: 'user',
        timestamp: new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit'
        }),
      };
      setMessages([...messages, newMessage]);
      setInputText('');
    }
  };

  const renderMessage = ({ item }) => {
    const isUser = item.sender === 'user';
    return (
      <View style={[
        styles.messageContainer,
        isUser ? styles.userMessageContainer : styles.astrologerMessageContainer
      ]}>
        {!isUser && (
          <Avatar
            size={32}
            initials={astrologer.name.split(' ').map(n => n[0]).join('')}
            style={styles.messageAvatar}
          />
        )}
        <View style={[
          styles.messageBubble,
          isUser ? styles.userMessage : styles.astrologerMessage
        ]}>
          <Text style={[
            styles.messageText,
            isUser && styles.userMessageText
          ]}>
            {item.text}
          </Text>
          <Text style={[
            styles.timestamp,
            isUser && styles.userTimestamp
          ]}>
            {item.timestamp}
          </Text>
        </View>
        {isUser && <View style={{ width: 32 }} />}
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <Header
        title={astrologer.name}
        leftIcon="arrow-left"
        onLeftPress={() => navigation.goBack()}
        rightIcon="more-vertical"
        onRightPress={() => {}}
      />

      {/* Session Info */}
      <View style={styles.sessionInfo}>
        <Feather name="clock" size={14} color={colors.textMuted} />
        <Text style={styles.sessionText}>Session ends in 28:45</Text>
      </View>

      {/* Messages */}
      <FlatList
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messagesList}
        showsVerticalScrollIndicator={false}
      />

      {/* Input */}
      <View style={styles.inputContainer}>
        <TouchableOpacity style={styles.attachButton}>
          <Feather name="paperclip" size={20} color={colors.textMuted} />
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder="Type your message..."
          placeholderTextColor={colors.textMuted}
          value={inputText}
          onChangeText={setInputText}
          multiline
        />
        <TouchableOpacity
          style={[styles.sendButton, inputText.trim() && styles.sendButtonActive]}
          onPress={handleSend}
          disabled={!inputText.trim()}
        >
          <Feather
            name="send"
            size={20}
            color={inputText.trim() ? colors.secondary : colors.textMuted}
          />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundMuted,
  },
  sessionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    backgroundColor: colors.primary,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sessionText: {
    ...textStyles.caption,
    color: colors.textMuted,
    marginLeft: spacing.xs,
  },
  messagesList: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  userMessageContainer: {
    justifyContent: 'flex-end',
  },
  astrologerMessageContainer: {
    justifyContent: 'flex-start',
  },
  messageAvatar: {
    marginRight: spacing.sm,
  },
  messageBubble: {
    maxWidth: '75%',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
  },
  userMessage: {
    backgroundColor: colors.accent,
    borderBottomRightRadius: 4,
  },
  astrologerMessage: {
    backgroundColor: colors.primary,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    ...textStyles.body,
    color: colors.textBody,
    marginBottom: spacing.xs,
  },
  userMessageText: {
    color: colors.secondary,
  },
  timestamp: {
    ...textStyles.caption,
    fontSize: 11,
    color: colors.textMuted,
  },
  userTimestamp: {
    color: colors.secondary,
    opacity: 0.7,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.primary,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  attachButton: {
    padding: spacing.sm,
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    maxHeight: 100,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.backgroundMuted,
    borderRadius: radius.md,
    ...textStyles.body,
  },
  sendButton: {
    padding: spacing.sm,
    marginLeft: spacing.sm,
  },
  sendButtonActive: {
    backgroundColor: colors.accent,
    borderRadius: radius.md,
  },
});
