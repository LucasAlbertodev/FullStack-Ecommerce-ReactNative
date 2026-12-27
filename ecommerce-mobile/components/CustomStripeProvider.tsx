import { useQuery } from '@tanstack/react-query';
import { StripeProvider } from '@stripe/stripe-react-native';
import { fetchStripeKeys } from '@/api/payment.actions';
import React from 'react';
import { Text } from './ui/text';

export default function CustomStripeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  {
    const { data: stripeKeys } = useQuery({
      queryKey: ['stripe', 'keys'],
      queryFn: fetchStripeKeys,
    });

    console.log(stripeKeys);

    if (!stripeKeys?.publishableKey) {
      return <Text className="text-red-500">Stripe key not configured</Text>;
    }

    return (
      <StripeProvider publishableKey={stripeKeys!.publishableKey!}>
       <>
       {children}
       </>
      </StripeProvider>
    );
  }
}
