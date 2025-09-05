import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { getAllProducts } from '../lib/api';

export default function Catalog({ products }) {
  return (
    <>
      <Header />
      <main className="container mx-auto px-5 py-10">
        <h2 className="text-2xl font-semibold mb-6">Каталог мебели</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(prod => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

export async function getStaticProps() {
  const products = await getAllProducts();
  return { props: { products } };
}
