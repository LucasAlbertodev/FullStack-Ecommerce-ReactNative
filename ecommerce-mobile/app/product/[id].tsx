import { ActivityIndicator, Image } from 'react-native';
import { useLocalSearchParams } from 'expo-router/build/hooks';
import Stack from 'expo-router/build/layouts/Stack';
import { Redirect } from 'expo-router/build/exports';
import { useQuery } from '@tanstack/react-query';

import { useCart } from '@/store/cartStore';
import { fetchProductById } from '@/api/get-product-by-id.action';
import { Text } from '@/components/ui/text';
//import { Image } from '@/components/ui/image';
import { Card } from '@/components/ui/card';
import { VStack } from '@/components/ui/vstack';
import { Heading } from '@/components/ui/heading';
import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';


const ProductDetailScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  const addProduct = useCart((state) => state.addProduct);
  const addItem = useCart((state) => state.items);

  const {
    data: product,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['products', id],
    queryFn: () => fetchProductById(Number(id)),
  });

  const addToCart = () => {
    addProduct(product!!);
    <Redirect href={'/product/cart'} />;
  };

  if (isLoading) {
    return <ActivityIndicator />;
  }

  if (isError) {
    return <Text>Product not Found</Text>;
  }

  return (
    <Box className="flex-1 items-center p-3">
      <Stack.Screen
        options={{
          headerShown: true,
          title: product!.name,
          headerBackTitle: 'Shop',
        }}
      />

      <Card className="p-5 rounded-lg max-w-[960px] w-full  m-3">
        <Image
          source={{ uri: product?.image ? product?.image : require('../../assets/images/no-product-image.png')! }}
          className="mb-6 h-[240px] w-full rounded-md aspect-[4/3]"
          alt={`${product?.id} image`}
          resizeMode="contain"
        />
        <Text className="text-sm font-normal mb-2 text-typography-700">
          {product?.name}
        </Text>
        <VStack className="mb-3">
          <Heading size="md" className="mb-4">
            ${product?.price}
          </Heading>
        </VStack>
        <VStack className="mb-6">
          <Text size="md">{product?.description}</Text>
        </VStack>

        <Box className="flex-col sm:flex-row">
          <Button
            onPress={addToCart}
            className="px-4 py-2 mr-0 mb-3 sm:mr-3 sm:mb-0 sm:flex-1"
          >
            <ButtonText size="sm">Add to cart</ButtonText>
          </Button>
          <Button
            variant="outline"
            className="px-4 py-2 border-outline-300 sm:flex-1"
          >
            <ButtonText size="sm" className="text-typography-600">
              Wishlist
            </ButtonText>
          </Button>
        </Box>
      </Card>
    </Box>
  );
};

export default ProductDetailScreen;
