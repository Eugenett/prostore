import { Suspense } from 'react';
import { getLatestProducts } from "@/lib/actions/product.actions";
import ProductList from "@/components/shared/product/product-list";

export const metadata = {
  title: 'Homepage'
}

async function LatestProducts() {
  const products = await getLatestProducts();

  return (
    <ProductList data={products} title="New Arrivals" />
  );
}

function Homepage() {
  return (
    <Suspense fallback={<p>Loading products...</p>}>
      <LatestProducts />
    </Suspense>
  );
}
 
export default Homepage;