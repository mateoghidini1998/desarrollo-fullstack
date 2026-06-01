'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { adminCreateCategory, adminUpdateCategory, type CreateCategoryPayload } from '@/lib/api/admin'
import type { Category } from '@/lib/types'
import { toast } from 'sonner'

interface CategoryFormModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  category: Category | null
  token: string
  onSaved: (category: Category) => void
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
  imageUrl: '',
  isActive: true,
}

type FormState = typeof emptyForm & { isActive: boolean }

export default function CategoryFormModal({
  open,
  onOpenChange,
  category,
  token,
  onSaved,
}: CategoryFormModalProps) {
  const [form, setForm] = useState<FormState>(emptyForm)
  const [saving, setSaving] = useState(false)
  const [slugTouched, setSlugTouched] = useState(false)

  useEffect(() => {
    if (!open) return
    if (category) {
      setForm({
        name: category.name,
        slug: category.slug,
        description: category.description ?? '',
        imageUrl: category.imageUrl ?? '',
        isActive: category.isActive,
      })
      setSlugTouched(true)
    } else {
      setForm(emptyForm)
      setSlugTouched(false)
    }
  }, [open, category])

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
    if (!form.name.trim() || !form.slug.trim()) {
      toast.error('Name and slug are required')
      return
    }
    setSaving(true)
    try {
      const payload: CreateCategoryPayload = {
        name: form.name.trim(),
        slug: form.slug.trim(),
        description: form.description.trim() || undefined,
        imageUrl: form.imageUrl.trim() || undefined,
        isActive: form.isActive,
      }

      const saved = category
        ? await adminUpdateCategory(token, category.id, payload)
        : await adminCreateCategory(token, payload)

      toast.success(category ? 'Category updated' : 'Category created')
      onSaved(saved)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save category')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="sm:max-w-md max-h-[90vh] p-0 gap-0 flex flex-col"
      >
        {/* Header */}
        <div className="px-5 pt-5 pb-4 border-b border-border/60">
          <DialogTitle>{category ? 'Edit Category' : 'New Category'}</DialogTitle>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 px-5 py-4 space-y-4">
          {/* Name + Slug */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="cf-name">Name *</Label>
              <Input
                id="cf-name"
                value={form.name}
                onChange={e => handleNameChange(e.target.value)}
                placeholder="Category name"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="cf-slug">Slug *</Label>
              <Input
                id="cf-slug"
                value={form.slug}
                onChange={e => {
                  setSlugTouched(true)
                  set('slug', e.target.value)
                }}
                placeholder="category-slug"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="cf-desc">Description</Label>
            <textarea
              id="cf-desc"
              value={form.description}
              onChange={e => set('description', e.target.value)}
              rows={3}
              placeholder="Category description"
              className="w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 resize-none"
            />
          </div>

          {/* Image URL */}
          <div className="space-y-1.5">
            <Label htmlFor="cf-image">Image URL</Label>
            <Input
              id="cf-image"
              value={form.imageUrl}
              onChange={e => set('imageUrl', e.target.value)}
              placeholder="https://..."
            />
          </div>

          {/* Active toggle */}
          <label className="flex items-center gap-2 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={e => set('isActive', e.target.checked)}
              className="h-4 w-4 rounded accent-primary"
            />
            <span className="text-sm font-medium">Active</span>
          </label>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 px-5 py-4 border-t border-border/60 bg-muted/30 rounded-b-xl">
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={saving}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={saving}>
            {saving ? 'Saving…' : category ? 'Save changes' : 'Create category'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
