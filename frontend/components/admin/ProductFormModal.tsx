'use client'

import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  adminCreateProduct,
  adminUpdateProduct,
  type CreateProductPayload,
} from '@/lib/api/admin'
import type { Product, Category } from '@/lib/types'
import { toast } from 'sonner'

interface ProductFormModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  product: Product | null
  categories: Category[]
  token: string
  onSaved: (product: Product) => void
}

const toSlug = (name: string) =>
  name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const emptyForm = {
  name: '',
  slug: '',
  description: '',
  price: '',
  salePrice: '',
  stock: '0',
  sku: '',
  brand: '',
  imageUrl: '',
  categoryId: '',
  isActive: true,
  isFeatured: false,
}

type FormState = typeof emptyForm & { isActive: boolean; isFeatured: boolean }

export default function ProductFormModal({
  open,
  onOpenChange,
  product,
  categories,
  token,
  onSaved,
}: ProductFormModalProps) {
  const [form, setForm] = useState<FormState>(emptyForm)
  const [saving, setSaving] = useState(false)
  const [slugTouched, setSlugTouched] = useState(false)

  useEffect(() => {
    if (!open) return
    if (product) {
      setForm({
        name: product.name,
        slug: product.slug,
        description: product.description,
        price: String(product.price),
        salePrice: product.salePrice != null ? String(product.salePrice) : '',
        stock: String(product.stock),
        sku: product.sku ?? '',
        brand: product.brand ?? '',
        imageUrl: product.imageUrl ?? '',
        categoryId: product.categoryId ?? '',
        isActive: product.isActive,
        isFeatured: product.isFeatured,
      })
      setSlugTouched(true)
    } else {
      setForm(emptyForm)
      setSlugTouched(false)
    }
  }, [open, product])

  const set = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleNameChange = (name: string) => {
    setForm(prev => ({
      ...prev,
      name,
      slug: slugTouched ? prev.slug : toSlug(name),
    }))
  }

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.slug.trim() || !form.description.trim() || !form.price) {
      toast.error('Name, slug, description and price are required')
      return
    }
    setSaving(true)
    try {
      const payload: CreateProductPayload = {
        name: form.name.trim(),
        slug: form.slug.trim(),
        description: form.description.trim(),
        price: parseFloat(form.price),
        salePrice: form.salePrice ? parseFloat(form.salePrice) : null,
        stock: parseInt(form.stock) || 0,
        sku: form.sku.trim() || undefined,
        brand: form.brand.trim() || undefined,
        imageUrl: form.imageUrl.trim() || undefined,
        categoryId: form.categoryId || null,
        isActive: form.isActive,
        isFeatured: form.isFeatured,
      }

      const saved = product
        ? await adminUpdateProduct(token, product.id, payload)
        : await adminCreateProduct(token, payload)

      toast.success(product ? 'Product updated' : 'Product created')
      onSaved(saved)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save product')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="sm:max-w-xl max-h-[90vh] p-0 gap-0 flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-border/60">
          <DialogTitle>{product ? 'Edit Product' : 'New Product'}</DialogTitle>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto flex-1 px-5 py-4 space-y-4">
          {/* Name + Slug */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="pf-name">Name *</Label>
              <Input
                id="pf-name"
                value={form.name}
                onChange={e => handleNameChange(e.target.value)}
                placeholder="Product name"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="pf-slug">Slug *</Label>
              <Input
                id="pf-slug"
                value={form.slug}
                onChange={e => {
                  setSlugTouched(true)
                  set('slug', e.target.value)
                }}
                placeholder="product-slug"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="pf-desc">Description *</Label>
            <textarea
              id="pf-desc"
              value={form.description}
              onChange={e => set('description', e.target.value)}
              rows={3}
              placeholder="Product description"
              className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 resize-none"
            />
          </div>

          {/* Price + Sale Price + Stock */}
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="pf-price">Price *</Label>
              <Input
                id="pf-price"
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={e => set('price', e.target.value)}
                placeholder="0.00"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="pf-sale">Sale Price</Label>
              <Input
                id="pf-sale"
                type="number"
                min="0"
                step="0.01"
                value={form.salePrice}
                onChange={e => set('salePrice', e.target.value)}
                placeholder="0.00"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="pf-stock">Stock</Label>
              <Input
                id="pf-stock"
                type="number"
                min="0"
                value={form.stock}
                onChange={e => set('stock', e.target.value)}
                placeholder="0"
              />
            </div>
          </div>

          {/* Brand + SKU */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="pf-brand">Brand</Label>
              <Input
                id="pf-brand"
                value={form.brand}
                onChange={e => set('brand', e.target.value)}
                placeholder="Brand name"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="pf-sku">SKU</Label>
              <Input
                id="pf-sku"
                value={form.sku}
                onChange={e => set('sku', e.target.value)}
                placeholder="SKU-001"
              />
            </div>
          </div>

          {/* Category + Image URL */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Category</Label>
              <Select
                value={form.categoryId || '__none__'}
                onValueChange={v => set('categoryId', v == null || v === '__none__' ? '' : v)}
              >
                <SelectTrigger className="w-full h-8">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="__none__">No category</SelectItem>
                  {categories.map(cat => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="pf-image">Image URL</Label>
              <Input
                id="pf-image"
                value={form.imageUrl}
                onChange={e => set('imageUrl', e.target.value)}
                placeholder="https://..."
              />
            </div>
          </div>

          {/* Toggles */}
          <div className="flex items-center gap-6 pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={e => set('isActive', e.target.checked)}
                className="h-4 w-4 rounded accent-primary"
              />
              <span className="text-sm font-medium">Active</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={e => set('isFeatured', e.target.checked)}
                className="h-4 w-4 rounded accent-primary"
              />
              <span className="text-sm font-medium">Featured</span>
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 px-5 py-4 border-t border-border/60 bg-muted/30 rounded-b-xl">
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={saving}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={saving}>
            {saving ? 'Saving…' : product ? 'Save changes' : 'Create product'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
