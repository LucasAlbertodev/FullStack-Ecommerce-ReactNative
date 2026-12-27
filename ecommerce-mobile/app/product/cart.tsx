import React from 'react';
import { Alert, FlatList } from 'react-native';
import Stack from 'expo-router/build/layouts/Stack';
import { Redirect, useRouter } from 'expo-router/build/exports';
import { useMutation } from '@tanstack/react-query';
import {
  initPaymentSheet,
  presentPaymentSheet,
} from '@stripe/stripe-react-native';

import { useCart } from '@/store/cartStore';
import { createOrder, OrderResponse } from '@/api/order.actions';
import { CreateOrderDTO } from '@/infrastructure/interfaces/order.interface';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Button, ButtonText } from '@/components/ui/button';
import { createPaymentIntent } from '@/api/payment.actions';

const CartScreen = () => {
  const itemCart = useCart((state) => state.items);
  const resetCart = useCart((state) => state.resetCart);
  const router = useRouter();

  const { mutateAsync: createOrderMutation, isPending } = useMutation<
    OrderResponse,
    Error,
    CreateOrderDTO
  >({
    mutationFn: createOrder,
    onError: (error) => {
      console.log('Order failed', error);
    },
    onSuccess: (data) => {
      console.log(data);
      paymentMutation.mutate({orderId: String(data.id)})
    },
  });

  const paymentMutation = useMutation({
    mutationFn: createPaymentIntent,
    onError: (error) => {
      console.log('failed payment intent', error);
    },
    onSuccess: async (data) => {
      console.log(data);
      const { customer, ephemeralKey, paymentIntent } = data;

      const { error } = await initPaymentSheet({
        merchantDisplayName: 'Example, Inc.',
        customerId: customer,
        customerEphemeralKeySecret: ephemeralKey,
        paymentIntentClientSecret: paymentIntent,
        // Set `allowsDelayedPaymentMethods` to true if your business can handle payment
        //methods that complete payment after a delay, like SEPA Debit and Sofort.
        //allowsDelayedPaymentMethods: true,
        defaultBillingDetails: {
          name: 'Jane Doe',
        },
        //returnURL:'ecomm-expo://'
      });
      if (error) {
        Alert.alert('Error', error.message);
        console.log(error);
      }
      openPaymentSheet();
    },
  });

  const openPaymentSheet = async () => {
    const { error } = await presentPaymentSheet();

    if (error) {
      Alert.alert(`Error code: ${error.code}`, error.message);
      //TODO handle error. order submited but payment failed
    } else {
      Alert.alert('Success', 'Your order is confirmed!');
      resetCart()
      router.replace('/');
    }
  };

  const checkout = async () => {
    await createOrderMutation({
      items: itemCart.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
        price: item.product.price,
      })),
    });
  };

  if (itemCart.length === 0) {
    return <Redirect href={'/'} />;
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Cart',
          headerBackTitle: 'Shop',
        }}
      />
      <FlatList
        data={itemCart}
        keyExtractor={(item) => String(item.product.id)}
        contentContainerClassName="gap-2 max-w-[960px] w-full mx-auto p-2"
        renderItem={({ item }) => (
          <HStack className="bg-white p-3">
            <VStack space="sm">
              <Text bold>{item.product.name}</Text>
              <Text>$ {item.product.price}</Text>
            </VStack>
            <Text className="ml-auto">{item.quantity}</Text>
          </HStack>
        )}
        ListFooterComponent={() => (
          <Button onPress={checkout} disabled={isPending}>
            <ButtonText> {isPending ? 'Processing...' : 'CheckOut'}</ButtonText>
          </Button>
        )}
      />
    </>
  );
};

export default CartScreen;
