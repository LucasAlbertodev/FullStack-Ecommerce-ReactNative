import React, { useState } from 'react';
import { router } from 'expo-router/build/exports';
import { Link } from 'expo-router/build/link/Link';
import { Alert } from 'react-native';

import { useAuth } from '@/presentation/store/authStore';
import { FormControl } from '@/components/ui/form-control';
import { Heading } from '@/components/ui/heading';
import { Input, InputField, InputIcon, InputSlot } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { EyeIcon, EyeOffIcon } from '@/components/ui/icon';
import { Button, ButtonText } from '@/components/ui/button';
import { View } from '@/components/Themed';
import { HStack } from '@/components/ui/hstack';

const RegisterScreen = () => {
  const { register } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [form, setForm] = useState({
    email: '',
    fullName: '',
    address: '',
    password: '',
  });
  
  const [errors, setErrors] = useState<{
    email?: string;
    fullName?: string;
    address?: string;
    password?: string;
    general?: string;
  }>({});

  const validateForm = () => {
    const { email, password, fullName, address } = form;
    const newErrors: typeof errors = {};

    if (email.length === 0 && password.length === 0 && fullName.length === 0) {
      Alert.alert('Error', 'Email, Password and Full Name must be obligatory');
      return;
    }

    if (!email) {
      newErrors.email = 'Email is obligatory';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Invalid format';
    }

    if (!fullName) {
      newErrors.fullName = 'Full name is obligatory';
    } else if (!/^[a-zA-Z]{2,40} [a-zA-Z]{2,40}$/.test(form.fullName)) {
      newErrors.fullName = 'Invalid format';
    }

    if (!password) {
      newErrors.password = 'Password is obligatory';
    } else if (password.length < 6) {
      newErrors.password = 'Invalid format';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onRegister = async () => {
    if (!validateForm()) return;
    const { email, password, fullName, address  } = form;

    setIsPosting(true);
    setErrors({});

    try {
      const wasSuccesfull = await register(email, password, fullName, address );
      if (!wasSuccesfull) {
        setErrors({ general: 'Fields are not valid' });
        return;
      }
      router.replace('/auth/login');
    } catch (error) {
      console.log(error);
      setErrors({ general: 'Server Error, try again' });
    } finally {
      setIsPosting(false);
    }
  };

  const handleState = () => {
    setShowPassword((showState) => {
      return !showState;
    });
  };

  return (
    <FormControl className="p-4 border border-outline-200 rounded-lg w-full[500px] bg-white m-2">
      <VStack className="gap-4">
        <Heading className="text-typography-900 p-3">Register</Heading>
        <VStack space="xs">
          <Text className="text-typography-500 ">Email</Text>
          <Input>
            <InputField
              type="text"
              keyboardType="email-address"
              autoCapitalize="none"
              value={form.email}
              onChangeText={(value) => setForm({ ...form, email: value })}
            />
          </Input>
        </VStack>

        <VStack space="xs">
          <Text className="text-typography-500 ">Full Name</Text>
          <Input>
            <InputField
              type="text"
              keyboardType="default"
              autoCapitalize="words"
              value={form.fullName}
              onChangeText={(value) => setForm({ ...form, fullName: value })}
            />
          </Input>
        </VStack>

        <VStack space="xs">
          <Text className="text-typography-500 ">Address</Text>
          <Input>
            <InputField
              type="text"
              keyboardType="email-address"
              autoCapitalize="words"
              value={form.address}
              onChangeText={(value) => setForm({ ...form, address: value })}
            />
          </Input>
        </VStack>

        <VStack space="xs">
          <Text className="text-typography-500 ">Password</Text>
        </VStack>
        <Input>
          <InputField
            type={showPassword ? 'text' : 'password'}
            keyboardType="default"
            autoCapitalize="none"
            value={form.password}
            onChangeText={(value) => setForm({ ...form, password: value })}
            secureTextEntry={!showPassword}
          />
          <InputSlot className="pr-3" onPress={handleState}>
            <InputIcon as={showPassword ? EyeIcon : EyeOffIcon} />
          </InputSlot>
        </Input>
      </VStack>

      <View style={{ marginTop: 25 }} />

      {(errors.general || errors.email || errors.password || errors.fullName) && (
        <Text className="text-red-500">Email, Password and/or Full name not valid</Text>
      )}

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Button
          disabled={isPosting}
          className="flex-1"
          variant="solid"
          onPress={() => onRegister()}
        >
          <ButtonText>Sign Up</ButtonText>
        </Button>
      </View>

      <View style={{ marginTop: 15 }} />

      <HStack>
        <Text className="text-typography-600">Already have account?</Text>
        <Link href="/auth/login">
          <Text className="color-blue-600 font-semibold">{'  '}Sign In</Text>
        </Link>
      </HStack>
    </FormControl>
  );
};

export default RegisterScreen;
