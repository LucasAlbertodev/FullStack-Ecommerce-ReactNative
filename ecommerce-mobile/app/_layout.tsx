import '@/global.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import Stack from 'expo-router/build/layouts/Stack';
import { StatusBar } from 'expo-status-bar';
import CustomStripeProvider from '@/components/CustomStripeProvider';

//Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});


export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <CustomStripeProvider>
      <GluestackUIProvider>
        <Stack screenOptions={{ headerShown: false }} />
        <StatusBar style="auto"/>
      </GluestackUIProvider>
      </CustomStripeProvider>
    </QueryClientProvider>
  );
}
