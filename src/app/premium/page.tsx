'use client'

import { useState, useEffect } from 'react'
import { Heart, Check, Clock, Sparkles, Calendar, History, Share2, Music, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function PremiumPage() {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'annual'>('monthly')
  const [timeLeft, setTimeLeft] = useState(600) // 10 minutos

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const handleSubscribe = () => {
    localStorage.setItem('premiumPlan', selectedPlan)
    window.location.href = '/signup'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50">
      {/* Header */}
      <header className="p-4 sm:p-6">
        <div className="max-w-6xl mx-auto flex items-center justify-center">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-rose-500 fill-rose-500" />
            <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent">
              Datefy Premium
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Timer Alert */}
        <div className="bg-gradient-to-r from-rose-500 to-purple-600 text-white rounded-3xl p-4 sm:p-6 mb-8 shadow-2xl">
          <div className="flex items-center justify-center gap-3">
            <Clock className="w-6 h-6 sm:w-8 sm:h-8 animate-pulse" />
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold font-mono">
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </div>
              <p className="text-xs sm:text-sm mt-1">
                ⚡ Preço promocional termina em breve!
              </p>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-block px-6 py-2 bg-gradient-to-r from-amber-100 to-yellow-100 rounded-full mb-4">
            <span className="text-sm font-bold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">
              ✨ ACESSO ILIMITADO
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800">
            Desbloqueia Todos os Teus
            <span className="block bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
              Dates Perfeitos
            </span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Cria dates ilimitados, guarda o teu histórico e acede a recursos exclusivos
          </p>
        </div>

        {/* Plan Toggle */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-full p-2 shadow-lg inline-flex gap-2">
            <button
              onClick={() => setSelectedPlan('monthly')}
              className={`px-6 sm:px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedPlan === 'monthly'
                  ? 'bg-gradient-to-r from-rose-500 to-purple-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Mensal
            </button>
            <button
              onClick={() => setSelectedPlan('annual')}
              className={`px-6 sm:px-8 py-3 rounded-full font-semibold transition-all duration-300 relative ${
                selectedPlan === 'annual'
                  ? 'bg-gradient-to-r from-rose-500 to-purple-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Anual
              <span className="absolute -top-2 -right-2 bg-amber-400 text-amber-900 text-xs font-bold px-2 py-0.5 rounded-full">
                -33%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Monthly Plan */}
          <div
            className={`bg-white rounded-3xl shadow-2xl p-6 sm:p-8 transition-all duration-300 ${
              selectedPlan === 'monthly' ? 'ring-4 ring-rose-500 scale-105' : 'opacity-60'
            }`}
          >
            <div className="text-center space-y-4 mb-6">
              <div className="inline-block px-4 py-2 bg-rose-100 rounded-full">
                <span className="text-sm font-bold text-rose-600">PLANO MENSAL</span>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-3">
                  <span className="text-5xl font-bold text-rose-600">€7,99</span>
                  <div className="text-left">
                    <div className="text-2xl text-gray-400 line-through">€9,99</div>
                    <div className="text-xs text-gray-500">/mês</div>
                  </div>
                </div>
                <p className="text-sm text-gray-600">Preço promocional válido por 10 minutos</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-rose-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Dates ilimitados personalizados</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-rose-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Histórico completo de dates</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-rose-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Partilhamento social</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-rose-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Novos recursos mensais</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-rose-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Suporte prioritário</span>
              </div>
            </div>

            {selectedPlan === 'monthly' && (
              <Button
                onClick={handleSubscribe}
                size="lg"
                className="w-full bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white py-6 text-lg rounded-full shadow-2xl"
              >
                Assinar Premium Mensal →
              </Button>
            )}
          </div>

          {/* Annual Plan */}
          <div
            className={`bg-white rounded-3xl shadow-2xl p-6 sm:p-8 transition-all duration-300 relative ${
              selectedPlan === 'annual' ? 'ring-4 ring-purple-500 scale-105' : 'opacity-60'
            }`}
          >
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-yellow-400 text-amber-900 px-6 py-2 rounded-full font-bold text-sm shadow-lg">
              🔥 MELHOR VALOR
            </div>

            <div className="text-center space-y-4 mb-6 mt-4">
              <div className="inline-block px-4 py-2 bg-purple-100 rounded-full">
                <span className="text-sm font-bold text-purple-600">PLANO ANUAL</span>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-3">
                  <span className="text-5xl font-bold text-purple-600">€79,99</span>
                  <div className="text-left">
                    <div className="text-2xl text-gray-400 line-through">€119,88</div>
                    <div className="text-xs text-gray-500">/ano</div>
                  </div>
                </div>
                <div className="inline-block px-3 py-1 bg-green-100 rounded-full">
                  <span className="text-sm font-bold text-green-700">Economiza €39,89 (33%)</span>
                </div>
                <p className="text-sm text-gray-600">Apenas €6,67/mês</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 font-semibold">Tudo do plano mensal +</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">12 meses de acesso completo</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Economiza 33% vs mensal</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Recursos exclusivos anuais</span>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Badge de membro fundador</span>
              </div>
            </div>

            {selectedPlan === 'annual' && (
              <Button
                onClick={handleSubscribe}
                size="lg"
                className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white py-6 text-lg rounded-full shadow-2xl"
              >
                Assinar Premium Anual →
              </Button>
            )}
          </div>
        </div>

        {/* Features Showcase */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 text-gray-800">
            O que está incluído no Premium?
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-400 to-pink-500 rounded-2xl flex items-center justify-center mx-auto">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-800">Dates Ilimitados</h3>
              <p className="text-sm text-gray-600">
                Cria quantos dates personalizados quiseres, sem limites
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center mx-auto">
                <History className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-800">Histórico Completo</h3>
              <p className="text-sm text-gray-600">
                Acede a todos os teus dates anteriores a qualquer momento
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl flex items-center justify-center mx-auto">
                <Share2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-800">Partilha Social</h3>
              <p className="text-sm text-gray-600">
                Partilha os teus dates favoritos nas redes sociais
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto">
                <Music className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-800">Playlists Personalizadas</h3>
              <p className="text-sm text-gray-600">
                Recebe playlists do Spotify para cada date
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-800">Calendário Integrado</h3>
              <p className="text-sm text-gray-600">
                Adiciona os teus dates ao calendário automaticamente
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-gray-800">Novos Recursos</h3>
              <p className="text-sm text-gray-600">
                Acesso prioritário a todas as novidades mensais
              </p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-3xl p-6 sm:p-8 text-center">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            💡 Perguntas Frequentes
          </h3>
          <div className="space-y-3 text-sm text-gray-700 text-left max-w-2xl mx-auto">
            <div>
              <p className="font-semibold">Posso cancelar a qualquer momento?</p>
              <p className="text-gray-600">Sim! Cancela quando quiseres, sem taxas ou penalizações.</p>
            </div>
            <div>
              <p className="font-semibold">O que acontece após o período promocional?</p>
              <p className="text-gray-600">O preço mantém-se fixo enquanto mantiveres a subscrição ativa.</p>
            </div>
            <div>
              <p className="font-semibold">Posso mudar de plano depois?</p>
              <p className="text-gray-600">Sim! Podes fazer upgrade ou downgrade a qualquer momento.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
