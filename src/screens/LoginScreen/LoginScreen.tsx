import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/color';
import SocialButton from '../../components/socialButton';
import { styles } from './styles';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { loginUser } from '../../apis/loginApis';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

const LoginScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const handleLogin = async () => {
    if (!email || !password) {
      alert('Please enter email and password');
      return;
    }

    setLoading(true);

    const { data, error } = await loginUser({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      Alert.alert(error);
      return;
    }

    // ✅ Login success
    console.log('Login Success:', data);

    navigation.replace('MainTabs'); // prevent going back to login
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logoText}>Plié</Text>
        <View style={styles.imagePlaceholder}>
          <Image
            source={require('../../assets/google.png')}
            style={styles.placeholderIcon}
          />
        </View>
      </View>

      {/* Form */}
      <View style={styles.form}>
        {/* TOP CONTENT */}
        <View>
          <Text>Email</Text>
          <TextInput
            placeholder="email@email.com"
            placeholderTextColor={colors.textLight}
            style={[styles.input, { marginBottom: 10 }]}
            value={email}
            onChangeText={setEmail}
          />

          <Text>Password</Text>
          <TextInput
            placeholder="Password"
            placeholderTextColor={colors.textLight}
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.forgot}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.signInBtn} onPress={handleLogin}>
            <Text style={styles.signInText}>
              {loading ? 'Signing in...' : 'Sign In'}
            </Text>
          </TouchableOpacity>

          <View style={styles.signupRow}>
            <Text style={styles.textLight}>Not a member?</Text>
            <TouchableOpacity>
              <Text style={styles.signupText}> Sign Up Here</Text>
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View style={styles.dividerRow}>
            <View style={styles.divider} />
            <Text style={styles.orText}>or Sign in with</Text>
            <View style={styles.divider} />
          </View>

          {/* Social Buttons */}
          <View style={styles.socialRow}>
            <SocialButton icon={require('../../assets/google.png')} />
            <SocialButton icon={require('../../assets/apple.png')} />
            <SocialButton icon={require('../../assets/facebook.png')} />
          </View>
        </View>

        {/* BOTTOM */}
        <TouchableOpacity
          style={styles.guest}
          onPress={() => navigation.navigate('MainTabs')}
        >
          <Text style={styles.guestText}>Enter as Guest</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;
