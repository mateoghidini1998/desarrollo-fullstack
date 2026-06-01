import Link from 'next/link'
import { Zap } from 'lucide-react'
import type { Metadata } from 'next'
import RegisterForm from '@/components/auth/RegisterForm'

export const metadata: Metadata = {
  title: 'Create Account',
}

export default function RegisterPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
      {/* Brand panel */}
      <div className="hidden lg:flex flex-col justify-between bg-primary text-primary-foreground p-12">
        <Link href="/" className="flex items-center gap-2">
          <Zap className="h-7 w-7" aria-hidden="true" />
          <span className="text-2xl font-bold tracking-tight">NexCore</span>
        </Link>

        <div>
          <blockquote className="text-3xl font-bold leading-snug">
            &ldquo;Join thousands of builders.&rdquo;
          </blockquote>
          <p className="mt-4 text-primary-foreground/70">Premium PC components for every build.</p>
        </div>

        <p className="text-xs text-primary-foreground/50">
          &copy; {new Date().getFullYear()} NexCore. All rights reserved.
        </p>
      </div>

      {/* Form panel */}
      <div className="flex flex-col items-center justify-center p-8">
        <div className="max-w-sm w-full space-y-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold">Create account</h1>
            <p className="mt-1 text-sm text-muted-foreground">Join NexCore today</p>
          </div>
          <RegisterForm />
        </div>
      </div>
    </div>
  )
}
