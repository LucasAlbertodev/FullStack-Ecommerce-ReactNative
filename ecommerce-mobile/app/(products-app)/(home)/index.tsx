import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  useWindowDimensions,
  View,
} from 'react-native';

import { useQuery } from '@tanstack/react-query';
import { ProductInfo } from '@/infrastructure/interfaces/productsdb.response';
import ProductListItem from '../../../components/ProductListItem';
import { listProducts } from '@/api/get-products.action';
import { Text } from '@/components/ui/text';


const HomeScreen = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['products'],
    queryFn: listProducts,
  });

  const { width } = useWindowDimensions();
  const numColumns = width > 700 ? 3 : 2;

  if (isLoading) {
    return <ActivityIndicator />;
  }

  if (isError) {
    return <Text>Error Fetching Products`</Text>;
  }

  return (
    <View style={{ paddingTop: 20, paddingHorizontal: 10 }}>
      <FlatList<ProductInfo>
        key={numColumns}
        data={data}
        numColumns={numColumns}
        contentContainerClassName="gap-2 max-w-[960px] mx-auto w-full"
        columnWrapperClassName="gap-2"
        renderItem={({ item }) => <ProductListItem product={item} />}
      />
    </View>
  );
};

export default HomeScreen;
