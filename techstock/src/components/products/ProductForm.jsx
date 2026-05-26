import React, { useState, useEffect } from 'react'
import { Input } from '../common/Input'
import { Button } from '../common/Button'

const emptyProduct = {
  nome: '',
  categoria: '',
  quantidade: 0,
  preco: 0,
  fornecedor: '',
  descricao: '',
}

export const ProductForm = ({ initialProduct = null, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState(emptyProduct)

  useEffect(() => {
    if (initialProduct) {
      setFormData(initialProduct)
    } else {
      setFormData(emptyProduct)
    }
  }, [initialProduct])

  const handleChange = (e) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit}>
      <Input label="Nome *" name="nome" value={formData.nome} onChange={handleChange} required />
      <Input label="Categoria *" name="categoria" value={formData.categoria} onChange={handleChange} required />
      <Input label="Quantidade *" type="number" name="quantidade" value={formData.quantidade} onChange={handleChange} required />
      <Input label="Preço *" type="number" step="0.01" name="preco" value={formData.preco} onChange={handleChange} required />
      <Input label="Fornecedor *" name="fornecedor" value={formData.fornecedor} onChange={handleChange} required />
      <Input label="Descrição" name="descricao" value={formData.descricao} onChange={handleChange} />
      <div className="flex justify-end space-x-2 mt-6">
        <Button variant="secondary" onClick={onCancel} type="button">
          Cancelar
        </Button>
        <Button variant="primary" type="submit">
          {initialProduct ? 'Atualizar' : 'Cadastrar'}
        </Button>
      </div>
    </form>
  )
}