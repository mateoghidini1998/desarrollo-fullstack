'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/hooks/useAuth'
import type { Product, Category } from '@/lib/types'
import {
  adminGetProducts,
  adminGetCategories,
  adminToggleProductActive,
  adminToggleProductFeatured,
  adminDeleteProduct,
} from '@/lib/api/admin'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, Pencil, Trash2, Star, Eye, EyeOff, Search } from 'lucide-react'
import ProductFormModal from './ProductFormModal'
import { toast } from 'sonner'

export default function ProductsManager() {
  const { token } = useAuth()
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const load = useCallback(async () => {
    if (!token) return
    setLoading(true)
    try {
      const [result, cats] = await Promise.all([
        adminGetProducts(token),
        adminGetCategories(token),
      ])
      setProducts(result.data)
      setCategories(cats)
    } catch {
      toast.error('Failed to load products')
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    load()
  }, [load])

  const handleToggleActive = async (product: Product) => {
    if (!token) return
    try {
      const updated = await adminToggleProductActive(token, product.id)
      setProducts(ps => ps.map(p => (p.id === updated.id ? updated : p)))
    } catch {
      toast.error('Failed to update product')
    }
  }

  const handleToggleFeatured = async (product: Product) => {
    if (!token) return
    try {
      const updated = await adminToggleProductFeatured(token, product.id)
      setProducts(ps => ps.map(p => (p.id === updated.id ? updated : p)))
    } catch {
      toast.error('Failed to update product')
    }
  }

  const handleDelete = async (product: Product) => {
    if (!token || !confirm(`Delete "${product.name}"?`)) return
    try {
      await adminDeleteProduct(token, product.id)
      setProducts(ps => ps.filter(p => p.id !== product.id))
      toast.success('Product deleted')
    } catch {
      toast.error('Failed to delete product')
    }
  }

  const openCreate = () => {
    setEditingProduct(null)
    setModalOpen(true)
  }

  const openEdit = (product: Product) => {
    setEditingProduct(product)
    setModalOpen(true)
  }

  const handleSaved = (saved: Product) => {
    setProducts(ps => {
      const exists = ps.some(p => p.id === saved.id)
      return exists ? ps.map(p => (p.id === saved.id ? saved : p)) : [saved, ...ps]
    })
    setModalOpen(false)
  }

  const query = search.trim().toLowerCase()
  const filtered = query
    ? products.filter(
        p =>
          p.name.toLowerCase().includes(query) ||
          (p.brand ?? '').toLowerCase().includes(query) ||
          (p.sku ?? '').toLowerCase().includes(query) ||
          (p.category?.name ?? '').toLowerCase().includes(query),
      )
    : products

  if (loading) {
    return <p className="text-sm text-muted-foreground">Loading products…</p>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Products</h1>
        <Button size="sm" onClick={openCreate}>
          <Plus className="h-4 w-4" />
          New product
        </Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by name, brand, SKU or category…"
          className="pl-8"
        />
      </div>

      <div className="rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left text-muted-foreground">
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium hidden sm:table-cell">Brand</th>
                <th className="px-4 py-3 font-medium">Price</th>
                <th className="px-4 py-3 font-medium hidden md:table-cell">Stock</th>
                <th className="px-4 py-3 font-medium text-center">Active</th>
                <th className="px-4 py-3 font-medium text-center">Featured</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(product => (
                <tr key={product.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3 font-medium max-w-[180px] truncate">
                    {product.name}
                    {!product.isActive && (
                      <span className="ml-2 text-xs text-muted-foreground">(inactive)</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">
                    {product.brand ?? '—'}
                  </td>
                  <td className="px-4 py-3">
                    ${Number(product.price).toFixed(2)}
                    {product.salePrice != null && (
                      <span className="ml-1 text-xs text-muted-foreground line-through">
                        ${Number(product.salePrice).toFixed(2)}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">{product.stock}</td>
                  <td className="px-4 py-3 text-center">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => handleToggleActive(product)}
                      aria-label={product.isActive ? 'Deactivate' : 'Activate'}
                      className={
                        product.isActive
                          ? 'text-green-600 hover:text-green-700 hover:bg-green-50'
                          : 'text-muted-foreground'
                      }
                    >
                      {product.isActive ? (
                        <Eye className="h-4 w-4" />
                      ) : (
                        <EyeOff className="h-4 w-4" />
                      )}
                    </Button>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => handleToggleFeatured(product)}
                      aria-label={product.isFeatured ? 'Remove from featured' : 'Mark as featured'}
                      className={
                        product.isFeatured
                          ? 'text-amber-500 hover:text-amber-600 hover:bg-amber-50'
                          : 'text-muted-foreground'
                      }
                    >
                      <Star
                        className="h-4 w-4"
                        fill={product.isFeatured ? 'currentColor' : 'none'}
                      />
                    </Button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => openEdit(product)}
                        aria-label="Edit product"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => handleDelete(product)}
                        aria-label="Delete product"
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-10 text-center text-sm text-muted-foreground"
                  >
                    {query ? `No products match "${search}".` : 'No products found. Create your first product.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ProductFormModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        product={editingProduct}
        categories={categories}
        token={token ?? ''}
        onSaved={handleSaved}
      />
    </div>
  )
}
