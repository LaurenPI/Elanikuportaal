"use client"

import { useState } from "react"
import Login from "@/components/login"
import Component from "../portal"

export default function Page() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />
  }

  return <Component />
}
