import React from 'react'
import { Input } from '../common/Input'

export const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="mb-6">
      <Input
        label="Buscar produto"
        placeholder="Por nome, categoria ou fornecedor..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  )
}