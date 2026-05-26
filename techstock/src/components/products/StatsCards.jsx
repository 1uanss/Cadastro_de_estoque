import React from 'react'
import { Card } from '../common/Card'
import { formatCurrency } from '../../utils/formatCurrency'

export const StatsCards = ({ products }) => {
  const totalProdutos = products.length
  const quantidadeTotal = products.reduce((acc, p) => acc + p.quantidade, 0)
  const valorTotal = products.reduce((acc, p) => acc + p.preco * p.quantidade, 0)

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
      <Card className="text-center">
        <h3 className="text-gray-500 dark:text-gray-400 text-sm uppercase">Total de Produtos</h3>
        <p className="text-3xl font-bold text-gray-800 dark:text-white">{totalProdutos}</p>
      </Card>
      <Card className="text-center">
        <h3 className="text-gray-500 dark:text-gray-400 text-sm uppercase">Quantidade em Estoque</h3>
        <p className="text-3xl font-bold text-gray-800 dark:text-white">{quantidadeTotal}</p>
      </Card>
      <Card className="text-center">
        <h3 className="text-gray-500 dark:text-gray-400 text-sm uppercase">Valor Total</h3>
        <p className="text-3xl font-bold text-gray-800 dark:text-white">{formatCurrency(valorTotal)}</p>
      </Card>
    </div>
  )
}