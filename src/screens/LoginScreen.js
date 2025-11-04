// src/screens/LoginScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { PrimaryButton, SecondaryButton, InputField, Card } from '../components';
import { colors, spacing, textStyles, radius } from '../theme';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const validateEmail = (text) => {
    setEmail(text);
    if (text && !/\S+@\S+\.\S+/.test(text)) {
      setEmailError('Please enter a valid email');
    } else {
      setEmailError('');
    }
  };

  const handleLogin = () => {
    if (!email) {
      setEmailError('Email is required');
      return;
    }
    if (!password) {
      setPasswordError('Password is required');
      return;
    }
    // Navigate to main app
    navigation.navigate('Main');
  };

  const handleSignUp = () => {
    navigation.navigate('Register');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Feather name="star" size={64} color={colors.accent} />
          <Text style={styles.title}>Welcome to AstroWisdom</Text>
          <Text style={styles.subtitle}>Sign in to continue your cosmic journey</Text>
        </View>

        <Card style={styles.card}>
          <InputField
            icon="mail"
            placeholder="Email"
            value={email}
            onChangeText={validateEmail}
            keyboardType="email-address"
            error={emailError}
          />

          <InputField
            icon="lock"
            placeholder="Password"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setPasswordError('');
            }}
            secure
            error={passwordError}
          />

          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotPasswordText}>Forgot password?</Text>
          </TouchableOpacity>

          <PrimaryButton
            title="Login"
            onPress={handleLogin}
            style={styles.loginButton}
          />

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          <SecondaryButton
            title="Sign up with Email"
            onPress={handleSignUp}
            style={styles.signUpButton}
          />

          <View style={styles.socialContainer}>
            <TouchableOpacity style={styles.socialButton}>
              <Feather name="github" size={24} color={colors.secondary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton}>
              <Feather name="facebook" size={24} color={colors.secondary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton}>
              <Feather name="twitter" size={24} color={colors.secondary} />
            </TouchableOpacity>
          </View>
        </Card>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={handleSignUp}>
            <Text style={[styles.footerText, styles.footerLink]}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundMuted,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
    marginTop: spacing.xl,
  },
  title: {
    ...textStyles.h2,
    marginTop: spacing.base,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...textStyles.caption,
    textAlign: 'center',
  },
  card: {
    marginBottom: spacing.lg,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: spacing.lg,
  },
  forgotPasswordText: {
    ...textStyles.caption,
    color: colors.accent,
  },
  loginButton: {
    marginBottom: spacing.base,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    ...textStyles.caption,
    marginHorizontal: spacing.md,
    color: colors.textMuted,
  },
  signUpButton: {
    marginBottom: spacing.lg,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.base,
  },
  socialButton: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.lg,
  },
  footerText: {
    ...textStyles.body,
  },
  footerLink: {
    color: colors.accent,
    fontWeight: '600',
  },
});
