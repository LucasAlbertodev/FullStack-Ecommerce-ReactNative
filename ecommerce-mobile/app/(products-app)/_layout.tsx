import React, { useEffect } from 'react';
import { View, ActivityIndicator, Pressable } from 'react-native';
import Stack from 'expo-router/build/layouts/Stack';
import { Link, Redirect } from 'expo-router/build/link/Link';

import { useAuth } from '@/presentation/store/authStore';
import { Icon } from '@/components/ui/icon';
import { LogOut, ShoppingCart } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import { useCart } from '@/store/cartStore';

const CheckAuthenticationLayout = () => {
  const { status, checkStatus, logout } = useAuth();
  const cartItemsNum = useCart((state) => state.items.length);

  useEffect(() => {
    checkStatus();
  }, []);

  if (status === 'checking') {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: 5,
        }}
      >
        <ActivityIndicator />
      </View>
    );
  }

  if (status === 'unauthenticated') {
    return <Redirect href={'/auth/login'} />;
  }

  return (
    <Stack
      screenOptions={{
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="(home)/index"
        options={{
          title: 'Shop',
          headerLeft: () => (
            <Link href={'/auth/login'} asChild>
              <Pressable className="flex-row gap-2" onPress={logout}>
                <Icon as={LogOut} />
              </Pressable>
            </Link>
          ),
          headerRight: () =>
            cartItemsNum > 0 && (
              <Link href={'/product/cart'} asChild>
                <Pressable className="flex-row gap-2">
                  <Icon as={ShoppingCart} />
                  <Text>{cartItemsNum}</Text>
                </Pressable>
              </Link>
            ),
        }}
      />
    </Stack>
  );
};

export default CheckAuthenticationLayout;
