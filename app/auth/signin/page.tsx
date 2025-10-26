'use client'

import { SigninForm } from '@/app/components/login-form'
import { redirect } from 'next/navigation'
import { toast, Toaster } from 'sonner'

export default function SigninPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission logic here

    const form = e.target as HTMLFormElement
    const email = (form.elements.namedItem('email') as HTMLInputElement).value
    const password = (form.elements.namedItem('password') as HTMLInputElement).value

    if (email && password) {
      toast.success('Signed in successfully!', {
        description: `Welcome back, ${email}!`,
        position: 'top-center',
        icon: '👏',
      })

      redirect('/dashboard')
    }
  }

  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <SigninForm onSubmit={handleSubmit} />
      </div>

      <Toaster />
    </div>
  )
}
