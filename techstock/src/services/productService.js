// Dados iniciais para exemplo
const initialProducts = [
  {
    id: 1,
    nome: 'Placa-mãe ASUS Prime',
    categoria: 'Placa-mãe',
    quantidade: 5,
    preco: 549.90,
    fornecedor: 'ASUS',
    descricao: 'Chipset B550, AM4, DDR4',
    dataCadastro: new Date().toISOString(),
  },
  {
    id: 2,
    nome: 'Memória RAM Corsair 8GB',
    categoria: 'Memória',
    quantidade: 12,
    preco: 189.90,
    fornecedor: 'Corsair',
    descricao: 'DDR4 3200MHz',
    dataCadastro: new Date().toISOString(),
  },
  {
    id: 3,
    nome: 'SSD Kingston 480GB',
    categoria: 'Armazenamento',
    quantidade: 3,
    preco: 279.90,
    fornecedor: 'Kingston',
    descricao: 'SATA III',
    dataCadastro: new Date().toISOString(),
  },
]

export const getProducts = () => {
  const stored = localStorage.getItem('products')
  if (!stored) {
    localStorage.setItem('products', JSON.stringify(initialProducts))
    return initialProducts
  }
  return JSON.parse(stored)
}

export const saveProducts = (products) => {
  localStorage.setItem('products', JSON.stringify(products))
}

export const addProduct = (product) => {
  const products = getProducts()
  const newProduct = { ...product, id: Date.now(), dataCadastro: new Date().toISOString() }
  const updated = [...products, newProduct]
  saveProducts(updated)
  return updated
}

export const updateProduct = (id, updatedData) => {
  const products = getProducts()
  const updated = products.map((p) => (p.id === id ? { ...p, ...updatedData } : p))
  saveProducts(updated)
  return updated
}

export const deleteProduct = (id) => {
  const products = getProducts()
  const updated = products.filter((p) => p.id !== id)
  saveProducts(updated)
  return updated
}