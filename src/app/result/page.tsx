'use client'

import { Heart, MapPin, Calendar, Clock, Music, Shirt, Utensils, Share2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ResultPage() {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Meu Date Perfeito - Datefy',
        text: 'Descobri o meu date perfeito! 😏',
        url: window.location.href
      })
    }
  }

  const handleUpgrade = () => {
    window.location.href = '/premium'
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
        {/* Success Message */}
        <div className="text-center mb-8 space-y-3">
          <div className="w-20 h-20 bg-gradient-to-br from-rose-500 to-purple-600 rounded-full flex items-center justify-center mx-auto shadow-2xl animate-pulse">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
            O Teu Date Perfeito! 🎉
          </h1>
          <p className="text-gray-600">
            Criado especialmente para ti com base nas tuas preferências
          </p>
        </div>

        {/* Date Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 mb-8 space-y-6">
          {/* Title */}
          <div className="text-center space-y-2 pb-6 border-b border-gray-100">
            <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
              Jantar Romântico ao Pôr do Sol
            </h2>
            <p className="text-gray-600 text-sm">
              Um encontro inesquecível que combina perfeitamente contigo
            </p>
          </div>

          {/* Details Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {/* Location */}
            <div className="flex items-start gap-4 p-5 bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl border border-rose-100">
              <div className="w-12 h-12 bg-rose-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-800 mb-1">Local</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Restaurante "Vista do Mar" - Terraço com vista panorâmica para o oceano, ambiente intimista com velas
                </p>
              </div>
            </div>

            {/* Time */}
            <div className="flex items-start gap-4 p-5 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl border border-purple-100">
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-800 mb-1">Horário</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  19h30 - Chegada perfeita para apanhar o pôr do sol às 20h15. Duração estimada: 3 horas
                </p>
              </div>
            </div>

            {/* Date */}
            <div className="flex items-start gap-4 p-5 bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl border border-pink-100">
              <div className="w-12 h-12 bg-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-800 mb-1">Melhor Dia</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Sexta ou Sábado à noite - Ambiente mais descontraído e romântico no fim de semana
                </p>
              </div>
            </div>

            {/* Food */}
            <div className="flex items-start gap-4 p-5 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl border border-orange-100">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Utensils className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-800 mb-1">Gastronomia</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Menu italiano: Entrada de bruschetta, risotto de cogumelos, tiramisu de sobremesa. Vinho tinto suave
                </p>
              </div>
            </div>

            {/* Music */}
            <div className="flex items-start gap-4 p-5 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl border border-indigo-100">
              <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Music className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-800 mb-1">Playlist</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Jazz suave e bossa nova - "Fly Me to the Moon", "Girl from Ipanema", "La Vie en Rose"
                </p>
              </div>
            </div>

            {/* Dress Code */}
            <div className="flex items-start gap-4 p-5 bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl border border-violet-100">
              <div className="w-12 h-12 bg-violet-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Shirt className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-800 mb-1">Dress Code</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Elegante casual - Camisa/blusa elegante com calças ou vestido leve. Sapatos confortáveis mas sofisticados
                </p>
              </div>
            </div>
          </div>

          {/* Tips Section */}
          <div className="mt-6 p-5 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-2xl border border-amber-100">
            <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-600" />
              Dicas Especiais
            </h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">•</span>
                <span>Reserva com antecedência e pede mesa junto à janela</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">•</span>
                <span>Chega 10 minutos mais cedo para escolher o melhor lugar</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">•</span>
                <span>Leva um pequeno presente simbólico (flor ou chocolate)</span>
              </li>
            </ul>
          </div>

          {/* Share Button */}
          <Button
            onClick={handleShare}
            variant="outline"
            size="lg"
            className="w-full rounded-full border-2 border-gray-300 hover:border-rose-400 hover:bg-rose-50"
          >
            <Share2 className="w-5 h-5 mr-2" />
            Partilhar nas Redes Sociais
          </Button>
        </div>

        {/* Upgrade CTA */}
        <div className="bg-gradient-to-r from-rose-500 to-purple-600 rounded-3xl shadow-2xl p-6 sm:p-8 text-white text-center space-y-6">
          <div className="space-y-3">
            <h3 className="text-2xl sm:text-3xl font-bold">
              Queres desbloquear todos os teus dates perfeitos? 😏
            </h3>
            <p className="text-white/90 text-sm sm:text-base">
              Este é apenas o começo! Com o Premium tens acesso a dates ilimitados, histórico completo e muito mais
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-center gap-2 text-sm">
              <Check className="w-5 h-5" />
              <span>Dates ilimitados personalizados</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm">
              <Check className="w-5 h-5" />
              <span>Histórico completo de todos os dates</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm">
              <Check className="w-5 h-5" />
              <span>Novos recursos mensais</span>
            </div>
          </div>

          <Button
            onClick={handleUpgrade}
            size="lg"
            className="w-full bg-white text-rose-600 hover:bg-gray-50 py-6 text-lg rounded-full shadow-xl font-bold"
          >
            Quero todos os meus Dates Perfeitos →
          </Button>

          <p className="text-xs text-white/80">
            A partir de €7,99/mês • Cancela quando quiseres
          </p>
        </div>
      </main>
    </div>
  )
}
