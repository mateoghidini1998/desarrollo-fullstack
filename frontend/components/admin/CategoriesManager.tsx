'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/hooks/useAuth'
import type { Category } from '@/lib/types'
import {
  adminGetCategories,
  adminToggleCategoryActive,
  adminDeleteCategory,
} from '@/lib/api/admin'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, Pencil, Trash2, Eye, EyeOff, Search } from 'lucide-react'
import CategoryFormModal from './CategoryFormModal'
import { toast } from 'sonner'

export default function CategoriesManager() {
  const { token } = useAuth()
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const load = useCallback(async () => {
    if (!token) return
    setLoading(true)
    try {
      const cats = await adminGetCategories(token)
      setCategories(cats)
    } catch {
      toast.error('Failed to load categories')
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    load()
  }, [load])

  const handleToggleActive = async (category: Category) => {
    if (!token) return
    try {
      const updated = await adminToggleCategoryActive(token, category.id)
      setCategories(cs => cs.map(c => (c.id === updated.id ? updated : c)))
    } catch {
      toast.error('Failed to update category')
    }
  }

  const handleDelete = async (category: Category) => {
    if (!token || !confirm(`Delete "${category.name}"? Products in this category will be unlinked.`))
      return
    try {
      await adminDeleteCategory(token, category.id)
      setCategories(cs => cs.filter(c => c.id !== category.id))
      toast.success('Category deleted')
    } catch {
      toast.error('Failed to delete category')
    }
  }

  const openCreate = () => {
    setEditingCategory(null)
    setModalOpen(true)
  }

  const openEdit = (category: Category) => {
    setEditingCategory(category)
    setModalOpen(true)
  }

  const handleSaved = (saved: Category) => {
    setCategories(cs => {
      const exists = cs.some(c => c.id === saved.id)
      return exists ? cs.map(c => (c.id === saved.id ? saved : c)) : [saved, ...cs]
    })
    setModalOpen(false)
  }

  const query = search.trim().toLowerCase()
  const filtered = query
    ? categories.filter(
        c =>
          c.name.toLowerCase().includes(query) ||
          c.slug.toLowerCase().includes(query) ||
          (c.description ?? '').toLowerCase().includes(query),
      )
    : categories

  if (loading) {
    return <p className="text-sm text-muted-foreground">Loading categories…</p>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Categories</h1>
        <Button size="sm" onClick={openCreate}>
          <Plus className="h-4 w-4" />
          New category
        </Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by name, slug or description…"
          className="pl-8"
        />
      </div>

      <div className="rounded-xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left text-muted-foreground">
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium hidden sm:table-cell">Slug</th>
              <th className="px-4 py-3 font-medium hidden md:table-cell">Description</th>
              <th className="px-4 py-3 font-medium text-center">Active</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map(category => (
              <tr key={category.id} className="hover:bg-muted/20 transition-colors">
                <td className="px-4 py-3 font-medium">
                  {category.name}
                  {!category.isActive && (
                    <span className="ml-2 text-xs text-muted-foreground">(inactive)</span>
                  )}
                </td>
                <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell font-mono text-xs">
                  {category.slug}
                </td>
                <td className="px-4 py-3 text-muted-foreground hidden md:table-cell max-w-[220px] truncate">
                  {category.description ?? '—'}
                </td>
                <td className="px-4 py-3 text-center">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => handleToggleActive(category)}
                    aria-label={category.isActive ? 'Deactivate' : 'Activate'}
                    className={
                      category.isActive
                        ? 'text-green-600 hover:text-green-700 hover:bg-green-50'
                        : 'text-muted-foreground'
                    }
                  >
                    {category.isActive ? (
                      <Eye className="h-4 w-4" />
                    ) : (
                      <EyeOff className="h-4 w-4" />
                    )}
                  </Button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => openEdit(category)}
                      aria-label="Edit category"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => handleDelete(category)}
                      aria-label="Delete category"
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
                  colSpan={5}
                  className="px-4 py-10 text-center text-sm text-muted-foreground"
                >
                  {query ? `No categories match "${search}".` : 'No categories found. Create your first category.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <CategoryFormModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        category={editingCategory}
        token={token ?? ''}
        onSaved={handleSaved}
      />
    </div>
  )
}
