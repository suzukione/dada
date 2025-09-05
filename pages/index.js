import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <section className="h-screen flex flex-col justify-center items-center bg-gray-50">
        <h1 className="text-4xl font-semibold mb-4">
          Добавьте изысканности в свой интерьер
        </h1>
        <a href="/catalog" className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
          Перейти в каталог
        </a>
      </section>
      <Footer />
    </>
  );
}
