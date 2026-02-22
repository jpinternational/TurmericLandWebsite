"use client"
import React from 'react'
import { useRouter } from "next/navigation"
import { useState } from "react"

const JPAdmin = () => {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = () => {
    if (email === "sales@turmericland.com" && password === "JPADMIN123") {
      sessionStorage.setItem("jp_admin_auth", "true")
      router.push("/secure/jpadmin/dashboard")
    } else {
      alert("Invalid credentials")
    }
  }

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 p-2 gap-2">
      {/* Left Image Section */}
      <div
        className="hidden md:block bg-cover bg-center rounded-lg"
        style={{ backgroundImage: "url('/Images/login_screen.jpg')" }}
      ></div>

      {/* Right Login Section */}
      <div className="flex items-center justify-center p-8 bg-[#F7F7F8] rounded-lg">
        <div className="w-full max-w-lg space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Welcome Turmericland Admin</h1>
            <p className="text-sm text-muted-foreground">
              Login to access your dashboard and manage information
            </p>
          </div>

          <div className="space-y-4">
            <input
              type="text"
              autoComplete="off"
              placeholder="Username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#E7EAEC] bg-white px-4 py-3 text-sm focus:outline-none h-16"
            />
            <input
              type="password"
              autoComplete="new-password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-[#E7EAEC] bg-white px-4 py-3 text-sm focus:outline-none h-16"
            />

            <button
              onClick={handleLogin}
              className="bg-gradient-to-r from-[#AA7100] to-[#442D00] text-white rounded-lg py-4 font-medium flex items-center justify-center gap-2 transition-all mt-4 w-full h-16"
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default JPAdmin