"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from 'next/navigation' // Use next/navigation
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Mail, Lock, User } from "lucide-react"
import apiClient from '@/lib/api' // Import the API client

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // --- REAL API CALL ---
      await apiClient.post('/signup', {
        email: formData.email,
        password: formData.password
      })
      alert("Registration successful! Please proceed to login.")
      router.push('/login') // Redirect to login page
    } catch (error) {
      console.error(error)
      alert("Registration failed. The email might already be in use.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center py-12">
      <Card className="w-full max-w-md mx-auto border-emerald-100">
         <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl text-emerald-900">Create an Account</CardTitle>
            <CardDescription>Join to start using our AI skin analysis</CardDescription>
         </CardHeader>
         <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
               <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                     <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                     <Input id="email" name="email" type="email" placeholder="john@example.com" value={formData.email} onChange={handleInputChange} className="pl-10" required/>
                  </div>
               </div>
               <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                     <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                     <Input id="password" name="password" type="password" placeholder="Create a strong password" value={formData.password} onChange={handleInputChange} className="pl-10" required/>
                  </div>
               </div>
               <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700" disabled={isLoading}>
                  {isLoading ? "Creating Account..." : "Create Account"}
               </Button>
            </form>
            <div className="mt-6 text-center">
               <p className="text-sm text-gray-600">
                  Already have an account?{" "}
                  <Link href="/login" className="text-emerald-600 hover:text-emerald-700 font-medium">
                     Sign in
                  </Link>
               </p>
            </div>
         </CardContent>
      </Card>
    </div>
  )
}