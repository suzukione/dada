import { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { getAllProducts, getProductById } from '../../lib/api';

export default function ProductPage({ product }) {
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(product.colors[0]);

  return (
    <>
      <Header />
      <main className="container mx-auto px-5 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          <img src={product.image} alt={product.name} className="w-full lg:w-1/2 rounded" />
          <div className="lg:w-1/2">
            <h2 className="text-3xl font-semibold">{product.name}</h2>
            <p className="mt-4 text-green-600 text-2xl font-bold">${product.price}</p>
            <div className="mt-6">
              <label className="block mb-2">Цвет:</label>
              <select value={color} onChange={e => setColor(e.target.value)} className="border rounded px-3 py-2">
                {product.colors.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="mt-6">
              <label className="block mb-2">Количество:</label>
              <input type="number" min="1" value={qty} onChange={e => setQty(Number(e.target.value))} className="border rounded px-3 py-2 w-20" />
            </div>
            <button className="mt-8 px-6 py-3 bg-green-500 text-white rounded hover:bg-green-600 transition">
              Добавить в корзину
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export async function getStaticPaths() {
  const products = await getAllProducts();
  const paths = products.map(p => ({ params: { id: p.id.toString() } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const product = await getProductById(params.id);
  return { props: { product } };
}
