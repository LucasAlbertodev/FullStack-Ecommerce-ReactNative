export interface StripePublishableKey {
  publishableKey: string;
}

export interface createPaymentProps {
     paymentIntent: string
      ephemeralKey:string
      customer:string
      publishableKey: StripePublishableKey
}
