"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"

interface LoginProps {
  onLogin: () => void
}

export default function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Simple validation
    if (!username.trim()) {
      setError("Palun sisesta kasutajanimi")
      return
    }

    if (!password.trim()) {
      setError("Palun sisesta parool")
      return
    }

    // Mock authentication - in real app, this would call an API
    if (username && password) {
      onLogin()
    }
  }

  return (
    <div className="min-h-screen w-full relative bg-white flex items-center justify-center overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/images/login-bg.png"
          alt=""
          className="absolute w-full h-full object-cover opacity-40"
          aria-hidden="true"
        />
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md px-6">
        <Card className="border-0 shadow-2xl rounded-3xl bg-white/95 backdrop-blur-sm">
          <CardContent className="p-6 sm:p-8">
            <div className="text-center mb-4">
              <div className="flex items-center justify-center gap-2 mb-3">
                <img src="/images/new-logo.jpg" alt="Hoolduskompass logo" className="h-10 w-10" />
                <span className="text-xl font-bold text-[#227685]">HooldusKOMPASS</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-base font-semibold text-gray-900">
                  Kasutajanimi
                </Label>
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="h-12 rounded-xl border-gray-300 bg-white text-base px-4"
                  placeholder=""
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-base font-semibold text-gray-900">
                  Parool
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 rounded-xl border-gray-300 bg-white text-base px-4"
                  placeholder=""
                />
              </div>

              {error && (
                <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-200">{error}</div>
              )}

              <Button
                type="submit"
                className="w-full h-12 bg-[#227685] hover:bg-[#1a5f6c] text-white text-base font-medium rounded-xl shadow-lg"
              >
                Logi sisse
              </Button>

              <div className="text-center">
                <button
                  type="button"
                  className="text-sm text-[#227685] hover:text-[#1a5f6c] font-medium hover:underline"
                >
                  Unustasid parooli?
                </button>
              </div>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-gray-600 mt-6">© 2025 HooldusKOMPASS. Kõik õigused kaitstud.</p>
      </div>
    </div>
  )
}
