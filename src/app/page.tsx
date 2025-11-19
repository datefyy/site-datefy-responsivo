'use client'

import { useState, useEffect } from 'react'
import { Heart, Sparkles, Clock, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Home() {
  const [timeLeft, setTimeLeft] = useState(600) // 10 minutos em segundos

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const handleStartQuiz = () => {
    window.location.href = '/quiz'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50">
      {/* Header */}
      <header className="p-4 sm:p-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
            <span className="text-2xl font-bold bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent">
              Datefy
            </span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-16">
        <div className="text-center space-y-6 sm:space-y-8">
          {/* Headline */}
          <div className="space-y-3 sm:space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
              Descobre o teu primeiro
              <span className="block bg-gradient-to-r from-rose-500 via-purple-500 to-pink-600 bg-clip-text text-transparent">
                date perfeito em minutos 😏
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
              Responde ao quiz e vê a magia acontecer!
            </p>
          </div>

          {/* Timer Promo Box */}
          <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 max-w-md mx-auto border-4 border-rose-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gradient-to-br from-rose-500 to-purple-600 text-white px-4 py-2 rounded-bl-2xl font-bold text-sm">
              OFERTA LIMITADA
            </div>
            
            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-center gap-2 text-rose-600">
                <Clock className="w-6 h-6 animate-pulse" />
                <span className="text-3xl font-bold font-mono">
                  {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                </span>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-3">
                  <span className="text-4xl font-bold text-rose-600">€2,99</span>
                  <span className="text-2xl text-gray-400 line-through">€4,99</span>
                </div>
                <p className="text-sm text-gray-500">Trial de 10 minutos - 1 date personalizado</p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <Button
            onClick={handleStartQuiz}
            size="lg"
            className="bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white px-8 sm:px-12 py-6 sm:py-8 text-lg sm:text-xl rounded-full shadow-2xl hover:shadow-rose-300 transition-all duration-300 hover:scale-105"
          >
            Começar Quiz →
          </Button>

          {/* How it Works */}
          <div className="mt-12 sm:mt-16 bg-white/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-xl">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-gray-800">
              Como funciona?
            </h2>
            
            <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
              <div className="space-y-3 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-rose-400 to-pink-500 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-800">1. Quiz Rápido</h3>
                <p className="text-gray-600 text-sm">
                  Responde a 10 perguntas sobre a tua personalidade e preferências
                </p>
              </div>

              <div className="space-y-3 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                  <Heart className="w-8 h-8 text-white fill-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-800">2. Trial Pago</h3>
                <p className="text-gray-600 text-sm">
                  Desbloqueia o teu primeiro date perfeito por apenas €2,99
                </p>
              </div>

              <div className="space-y-3 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                  <Check className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-800">3. Premium Ilimitado</h3>
                <p className="text-gray-600 text-sm">
                  Acesso a dates ilimitados, histórico e muito mais
                </p>
              </div>
            </div>
          </div>

          {/* Social Proof */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 border-2 border-white"></div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-white"></div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 border-2 border-white"></div>
              </div>
              <span className="font-semibold">+1.500 dates criados hoje</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
