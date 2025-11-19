'use client'

import { useState, useEffect } from 'react'
import { Heart, Clock, Check, Sparkles, Calendar, MapPin, Music, Shirt } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function TrialPage() {
  const [timeLeft, setTimeLeft] = useState(600) // 10 minutos
  const [showPayment, setShowPayment] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const handleUnlock = () => {
    setShowPayment(true)
  }

  const handlePayment = () => {
    // Simular pagamento
    localStorage.setItem('trialPaid', 'true')
    window.location.href = '/result'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50">
      {/* Header */}
      <header className="p-4 sm:p-6">
        <div className="max-w-4xl mx-auto flex items-center justify-center">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-rose-500 fill-rose-500" />
            <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent">
              Datefy
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {/* Timer Alert */}
        <div className="bg-gradient-to-r from-rose-500 to-purple-600 text-white rounded-3xl p-6 mb-8 shadow-2xl">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Clock className="w-8 h-8 animate-pulse" />
            <span className="text-4xl font-bold font-mono">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
          </div>
          <p className="text-center text-sm sm:text-base">
            ⚡ Oferta especial termina em breve!
          </p>
        </div>

        {/* Date Preview Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 mb-8 relative overflow-hidden">
          {/* Blur Overlay */}
          <div className="absolute inset-0 backdrop-blur-md bg-white/30 z-10 flex items-center justify-center">
            <div className="text-center space-y-4 p-6">
              <div className="w-20 h-20 bg-gradient-to-br from-rose-500 to-purple-600 rounded-full flex items-center justify-center mx-auto shadow-2xl">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">
                O teu date perfeito está pronto! 🎉
              </h3>
              <p className="text-gray-600">
                Desbloqueia agora por apenas €2,99
              </p>
            </div>
          </div>

          {/* Preview Content (Blurred) */}
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
                Jantar Romântico ao Pôr do Sol
              </h2>
              <p className="text-gray-600">Baseado nas tuas respostas</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 bg-rose-50 rounded-2xl">
                <MapPin className="w-6 h-6 text-rose-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800">Local</h4>
                  <p className="text-sm text-gray-600">Restaurante italiano com vista...</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-purple-50 rounded-2xl">
                <Calendar className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800">Horário</h4>
                  <p className="text-sm text-gray-600">19h30 - Pôr do sol perfeito...</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-pink-50 rounded-2xl">
                <Music className="w-6 h-6 text-pink-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800">Playlist</h4>
                  <p className="text-sm text-gray-600">Jazz suave e romântico...</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-rose-50 rounded-2xl">
                <Shirt className="w-6 h-6 text-rose-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800">Dress Code</h4>
                  <p className="text-sm text-gray-600">Elegante casual...</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Card */}
        {!showPayment ? (
          <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6">
            <div className="text-center space-y-4">
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-rose-100 to-purple-100 rounded-full">
                <span className="text-sm font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
                  OFERTA ESPECIAL
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-center gap-4">
                  <span className="text-5xl font-bold text-rose-600">€2,99</span>
                  <span className="text-3xl text-gray-400 line-through">€4,99</span>
                </div>
                <p className="text-gray-600">Desbloqueia o teu primeiro date perfeito</p>
              </div>
            </div>

            {/* Features Preview */}
            <div className="space-y-3 py-4">
              <h3 className="font-bold text-lg text-gray-800 mb-4">O que vais receber:</h3>
              
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-rose-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-800">1 Date Perfeito Personalizado</p>
                  <p className="text-sm text-gray-600">Baseado nas tuas preferências</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-rose-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-800">Detalhes Completos</p>
                  <p className="text-sm text-gray-600">Local, horário, playlist e dress code</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-rose-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-800">Partilhável</p>
                  <p className="text-sm text-gray-600">Guarda e partilha nas redes sociais</p>
                </div>
              </div>
            </div>

            <Button
              onClick={handleUnlock}
              size="lg"
              className="w-full bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white py-6 text-lg rounded-full shadow-2xl hover:shadow-rose-300 transition-all duration-300 hover:scale-105"
            >
              Desbloquear meu 1º Date →
            </Button>

            <p className="text-center text-xs text-gray-500">
              💳 Pagamento seguro • Acesso imediato
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6">
            <h3 className="text-2xl font-bold text-center text-gray-800">
              Finalizar Pagamento
            </h3>

            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-2xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Trial - 1 Date Perfeito</span>
                  <span className="font-bold text-gray-800">€2,99</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">Desconto aplicado</span>
                  <span className="text-rose-600 font-semibold">-€2,00</span>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-800">Total</span>
                  <span className="text-2xl font-bold text-rose-600">€2,99</span>
                </div>
              </div>
            </div>

            <Button
              onClick={handlePayment}
              size="lg"
              className="w-full bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white py-6 text-lg rounded-full shadow-2xl"
            >
              Confirmar Pagamento €2,99
            </Button>

            <p className="text-center text-xs text-gray-500">
              🔒 Pagamento 100% seguro e encriptado
            </p>
          </div>
        )}

        {/* Premium Teaser */}
        <div className="mt-8 bg-gradient-to-r from-purple-100 to-pink-100 rounded-3xl p-6 text-center">
          <p className="text-sm text-gray-700 mb-2">
            💡 <span className="font-semibold">Gostaste?</span> Desbloqueia dates ilimitados com o Premium!
          </p>
          <p className="text-xs text-gray-600">
            A partir de €7,99/mês
          </p>
        </div>
      </main>
    </div>
  )
}
