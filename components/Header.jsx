import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-5 py-4 flex justify-between items-center">
        <Link href="/"><a className="text-2xl font-bold">BLACK LINE</a></Link>
        <nav className="space-x-6">
          <Link href="/"><a>Главная</a></Link>
          <Link href="/catalog"><a>Каталог</a></Link>
          <Link href="/contacts"><a>Контакты</a></Link>
        </nav>
      </div>
    </header>
  );
}
