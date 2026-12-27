import React, { useState } from 'react';
import { Alert } from 'react-native';
import { Redirect, Link } from 'expo-router/build/link/Link';
import { router } from 'expo-router/build/exports';

import { useAuth } from '@/presentation/store/authStore';
import { Input, InputField, InputIcon, InputSlot } from '@/components/ui/input';
import { FormControl } from '@/components/ui/form-control';
import { VStack } from '@/components/ui/vstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { EyeIcon, EyeOffIcon } from '@/components/ui/icon';
import { HStack } from '@/components/ui/hstack';

const LoginScreen = () => {
  const { signIn } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [form, setForm] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    general?: string;
  }>({});

  const validateForm = () => {
    const { email, password } = form;
    const newErrors: typeof errors = {};

    if (email.length === 0 && password.length === 0) {
      Alert.alert('Error', 'Email and Password must be obligatory');
      return;
    }

    if (!email) {
      newErrors.email = 'Email is obligatory';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Invalid format';
    }

    if (!password) {
      newErrors.password = 'Password is obligatory';
    } else if (password.length < 6) {
      newErrors.password = 'Invalid format';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onLogin = async () => {
    if (!validateForm()) return;
    const { email, password } = form;

    setIsPosting(true);
    setErrors({});

    try {
      const wasSuccesfull = await signIn(email, password);
      if (!wasSuccesfull) {
        setErrors({ general: 'Email and/or Password not valid' });
        return;
      }
      router.replace('/');
    } catch (error) {
      console.log(error);
      setErrors({ general: 'Server Error, try again' });
    } finally {
      setIsPosting(false);
    }
  };
  

  const isLoggedIn = useAuth((s) => !!s.token);
  if (isLoggedIn) {
    return <Redirect href={'/'} />;
  }

  const handleState = () => setShowPassword((prev) => !prev);

  return (
    <FormControl
      isInvalid={!!(errors.email || errors.password || errors.general)}
      className="p-4 border border-outline-200 rounded-lg w-full[500px] bg-white m-2"
    >
      <VStack className="gap-5" >
        <Heading className="text-typography-900 p-3">Login</Heading>
        <VStack space="xs">
          <Text className="text-typography-500">Email</Text>
          <Input>
            <InputField
              value={form.email}
              onChangeText={(value) => setForm({ ...form, email: value })}
              type="text"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </Input>
        </VStack>
        <VStack space="xs">
          <Text className="text-typography-500">Password</Text>
          <Input className="text-center">
            <InputField
              type={showPassword ? 'text' : 'password'}
              value={form.password}
              onChangeText={(value) => setForm({ ...form, password: value })}
              secureTextEntry={!showPassword}
            />
            <InputSlot className="pr-3" onPress={handleState}>
              <InputIcon as={showPassword ? EyeIcon : EyeOffIcon} />
            </InputSlot>
          </Input>
        </VStack>

        {(errors.general || errors.email || errors.password) && (
          <Text className="text-red-500">Email and/or Password not valid</Text>
        )}

        <HStack space="sm">
          <Button
            disabled={isPosting}
            className="flex-1"
            onPress={() => onLogin()}
            variant="outline"
          >
            <ButtonText>Sign In</ButtonText>
          </Button>
        </HStack>

        <HStack space="md">
          <Text className="text-typography-600">Don’t have an account?</Text>
          <Link href="/auth/register">
            <Text className="color-blue-600 font-semibold">Register</Text>
          </Link>
        </HStack>
      </VStack>
    </FormControl>
  );
};

export default LoginScreen;
