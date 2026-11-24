import { Button } from "@/components/ui/button";
import sampleData from "@/db/sample-data";
import ProductList from "@/components/shared/product/product-list";

export const metadata = {
  title: 'Homepage'
}

const Homepage = async () => {
  return (<ProductList data={sampleData.products} title="New Arrivals" limit={4} />);
}
 
export default Homepage;