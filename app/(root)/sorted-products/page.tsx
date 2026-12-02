import { Suspense } from 'react';
import { getFilteredProducts } from '@/lib/actions/product.actions';
import ProductList from '@/components/shared/product/product-list';
import ProductSort from '@/components/shared/product/product-sort';

type Props = {
    searchParams: Promise<{sort?: string}>
}

async function getParamsFromUrl ({searchParams}: Props) {

    const { sort } = await searchParams;

    if (sort !== 'asc' && sort !== 'desc') {
        return 'asc';
    }

    return sort;
}


async function GetProductsData({searchParams}: Props) {
    const sort = await getParamsFromUrl({ searchParams });
    const products = await getFilteredProducts(sort);

  return (
    <div className="my-10">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="h2-bold">Sorted, In Stock Products</h2>
        <ProductSort sort={sort} />
      </div>

      <ProductList
        data={products}
        title=""
      />
    </div>
  );
}

export default function SortedProductsPage({searchParams}: Props) {
  return (
    <Suspense fallback={<p>Loading products...</p>}>
      <GetProductsData searchParams={ searchParams } />
    </Suspense>
  );
}