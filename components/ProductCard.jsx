import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-medium">{product.name}</h3>
        <p className="mt-2 text-green-600 font-semibold">${product.price}</p>
        <Link href={`/product/${product.id}`}>
          <a className="mt-4 inline-block px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition">
            Подробнее
          </a>
        </Link>
      </div>
    </div>
  );
}
