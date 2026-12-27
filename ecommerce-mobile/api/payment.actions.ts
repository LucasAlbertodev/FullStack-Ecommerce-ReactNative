import { createPaymentProps, StripePublishableKey } from "@/infrastructure/interfaces/payment.interface";
import { useAuth } from "@/presentation/store/authStore";

const API_URL = process.env.EXPO_PUBLIC_API_URL!;

export const fetchStripeKeys = async () => {
  const res = await fetch(`${API_URL}/stripe/keys`);

  if (!res.ok) {
    console.log('server not response');
    throw new Error('Error');
  }

  const data: StripePublishableKey = await res.json();
  return data as StripePublishableKey;
};

export const createPaymentIntent = async({orderId}: {orderId: string}) => {
  const token = useAuth.getState().token!;

  const res = await fetch(`${API_URL}/stripe/payment-intent`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body:JSON.stringify({orderId})
  });
    
    if(!res.ok){
        throw new Error('Failed to creating payment intent')
    }

    const { paymentIntent, ephemeralKey, customer, publishableKey }: createPaymentProps = await res.json();
    
    return {
      paymentIntent,
      ephemeralKey,
      customer,
      publishableKey
    };
}
 