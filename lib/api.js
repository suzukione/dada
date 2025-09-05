const products = [
    {
      id: 1,
      name: 'Стул Noa',
      price: 120,
      image: '/images/noa.jpg',
      colors: ['белый', 'серый', 'зелёный']
    },
    {
      id: 2,
      name: 'Кресло Luma',
      price: 240,
      image: '/images/luma.jpg',
      colors: ['бежевый', 'синий']
    }
  ];
  
  export async function getAllProducts() {
    return products;
  }
  
  export async function getProductById(id) {
    return products.find(p => p.id === Number(id));
  }
  