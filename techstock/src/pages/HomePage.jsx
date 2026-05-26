import React, { useState, useEffect } from 'react'
import { getProducts, addProduct, updateProduct, deleteProduct } from '../services/productService'
import { StatsCards } from '../components/products/StatsCards'
import { SearchBar } from '../components/products/SearchBar'
import { ProductTable } from '../components/products/ProductTable'
import { ProductForm } from '../components/products/ProductForm'
import { Modal } from '../components/common/Modal'
import { Button } from '../components/common/Button'

export default function HomePage() {
  const [products, setProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)

  const loadProducts = () => {
    setProducts(getProducts())
  }

  useEffect(() => {
    loadProducts()
  }, [])

  const handleAddProduct = (newProduct) => {
    const updated = addProduct(newProduct)
    setProducts(updated)
    setModalOpen(false)
  }

  const handleEditProduct = (product) => {
    setEditingProduct(product)
    setModalOpen(true)
  }

  const handleUpdateProduct = (updatedData) => {
    const updated = updateProduct(editingProduct.id, updatedData)
    setProducts(updated)
    setModalOpen(false)
    setEditingProduct(null)
  }

  const handleDeleteProduct = (id) => {
    if (window.confirm('Tem certeza que deseja excluir este produto?')) {
      const updated = deleteProduct(id)
      setProducts(updated)
    }
  }

  const filteredProducts = products.filter(
    (p) =>
      p.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.categoria.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.fornecedor.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Controle de Estoque</h1>
        <Button onClick={() => setModalOpen(true)}>+ Novo Produto</Button>
      </div>

      <StatsCards products={products} />
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <ProductTable products={filteredProducts} onEdit={handleEditProduct} onDelete={handleDeleteProduct} />

      <Modal isOpen={modalOpen} onClose={() => { setModalOpen(false); setEditingProduct(null) }} title={editingProduct ? 'Editar Produto' : 'Cadastrar Produto'}>
        <ProductForm
          initialProduct={editingProduct}
          onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct}
          onCancel={() => { setModalOpen(false); setEditingProduct(null) }}
        />
      </Modal>
    </div>
  )
}