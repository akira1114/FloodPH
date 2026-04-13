import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Droplets, Mail, Lock, Eye, EyeOff, User, UserPlus } from 'lucide-react-native';
import { useAuthStore } from '../lib/store';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

export function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useAuthStore();

  const handleSubmit = async () => {
    if (!email || !password || (isRegister && !name)) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setIsLoading(true);

    try {
      // For demo purposes, accept demo credentials
      if (!isRegister && email === 'user@bacoor.gov.ph' && password === 'user123') {
        login({
          id: 'demo-user',
          email: 'user@bacoor.gov.ph',
          name: 'Juan Dela Cruz',
          phone: '+63 918 987 6543',
          role: 'USER',
          status: 'ACTIVE',
        }, 'demo-token');
        onLoginSuccess();
        return;
      }

      const url = 'http://YOUR_SERVER_IP:3000/api/auth/' + (isRegister ? 'register' : 'login');
      const body = isRegister 
        ? { name, email, password, phone }
        : { email, password, expectedRole: 'USER' };

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      login(data.user, data.token);
      onLoginSuccess();
    } catch (error) {
      // If network fails, allow demo login
      if (!isRegister && email === 'user@bacoor.gov.ph' && password === 'user123') {
        login({
          id: 'demo-user',
          email: 'user@bacoor.gov.ph',
          name: 'Juan Dela Cruz',
          phone: '+63 918 987 6543',
          role: 'USER',
          status: 'ACTIVE',
        }, 'demo-token');
        onLoginSuccess();
      } else {
        Alert.alert('Error', error instanceof Error ? error.message : 'Authentication failed');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Droplets color="#ffffff" size={48} />
          </View>
          <Text style={styles.title}>Bacoor Flood Alert</Text>
          <Text style={styles.subtitle}>{isRegister ? 'Create Account' : 'Sign In'}</Text>
        </View>

        <View style={styles.form}>
          {isRegister && (
            <View style={styles.inputContainer}>
              <User size={20} color="#64748b" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Full Name"
                value={name}
                onChangeText={setName}
                placeholderTextColor="#94a3b8"
              />
            </View>
          )}

          <View style={styles.inputContainer}>
            <Mail size={20} color="#64748b" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Email Address"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#94a3b8"
            />
          </View>

          {isRegister && (
            <View style={styles.inputContainer}>
              <TextInput
                style={[styles.input, { paddingLeft: 16 }]}
                placeholder="Phone Number (Optional)"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                placeholderTextColor="#94a3b8"
              />
            </View>
          )}

          <View style={styles.inputContainer}>
            <Lock size={20} color="#64748b" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              placeholderTextColor="#94a3b8"
            />
            <TouchableOpacity 
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeButton}
            >
              {showPassword ? (
                <EyeOff size={20} color="#64748b" />
              ) : (
                <Eye size={20} color="#64748b" />
              )}
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            style={[styles.button, isLoading && styles.buttonDisabled]}
            onPress={handleSubmit}
            disabled={isLoading}
          >
            {isLoading ? (
              <Text style={styles.buttonText}>Please wait...</Text>
            ) : isRegister ? (
              <>
                <UserPlus size={20} color="#ffffff" />
                <Text style={styles.buttonText}>Create Account</Text>
              </>
            ) : (
              <Text style={styles.buttonText}>Sign In</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.switchButton}
            onPress={() => setIsRegister(!isRegister)}
          >
            <Text style={styles.switchText}>
              {isRegister 
                ? 'Already have an account? Sign in'
                : "Don't have an account? Register"
              }
            </Text>
          </TouchableOpacity>
        </View>

        {!isRegister && (
          <View style={styles.demoBox}>
            <Text style={styles.demoTitle}>Demo Credentials:</Text>
            <Text style={styles.demoText}>Email: user@bacoor.gov.ph</Text>
            <Text style={styles.demoText}>Password: user123</Text>
          </View>
        )}

        <Text style={styles.footer}>© 2024 Bacoor City DRRMO</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#1e40af',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    marginTop: 8,
  },
  form: {
    gap: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    paddingHorizontal: 16,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    height: 52,
    fontSize: 16,
    color: '#0f172a',
  },
  eyeButton: {
    padding: 8,
  },
  button: {
    backgroundColor: '#1e40af',
    borderRadius: 12,
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
  },
  buttonDisabled: {
    backgroundColor: '#94a3b8',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  switchButton: {
    alignItems: 'center',
    padding: 8,
  },
  switchText: {
    color: '#1e40af',
    fontSize: 14,
  },
  demoBox: {
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
  },
  demoTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
    marginBottom: 8,
  },
  demoText: {
    fontSize: 14,
    color: '#0f172a',
  },
  footer: {
    textAlign: 'center',
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 32,
  },
});
