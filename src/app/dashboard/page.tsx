'use client'

import { useState } from 'react'
import { Heart, Plus, History, Settings, LogOut, Sparkles, Calendar, Share2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function DashboardPage() {
  const [dates] = useState([
    {
      id: 1,
      title: 'Jantar Romântico ao Pôr do Sol',
      type: 'Romântico',
      date: '2024-01-15',
      color: 'from-rose-400 to-pink-500'
    },
    {
      id: 2,
      title: 'Aventura na Montanha',
      type: 'Aventura',
      date: '2024-01-20',
      color: 'from-green-400 to-emerald-500'
    },
    {
      id: 3,
      title: 'Noite de Cinema e Jantar',
      type: 'Casual',
      date: '2024-01-25',
      color: 'from-purple-400 to-indigo-500'
    }
  ])

  const handleNewDate = () => {
    window.location.href = '/quiz'
  }

  const handleLogout = () => {
    localStorage.clear()
    window.location.href = '/'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
              <span className="text-2xl font-bold bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent">
                Datefy
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                className="rounded-full border-2 border-gray-300 hover:border-rose-400"
              >
                <Settings className="w-4 h-4 mr-2" />
                Definições
              </Button>
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="rounded-full border-2 border-gray-300 hover:border-red-400 hover:text-red-600"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
            Bem-vindo(a) de volta! 👋
          </h1>
          <p className="text-gray-600">
            Pronto(a) para criar o teu próximo date perfeito?
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-pink-500 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{dates.length}</p>
                <p className="text-sm text-gray-600">Dates Criados</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">2</p>
                <p className="text-sm text-gray-600">Próximos Dates</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-rose-500 rounded-xl flex items-center justify-center">
                <Share2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">5</p>
                <p className="text-sm text-gray-600">Partilhados</p>
              </div>
            </div>
          </div>
        </div>

        {/* Create New Date CTA */}
        <div className="bg-gradient-to-r from-rose-500 to-purple-600 rounded-3xl shadow-2xl p-6 sm:p-8 mb-8 text-white">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                Cria um Novo Date Perfeito ✨
              </h2>
              <p className="text-white/90">
                Responde ao quiz e descobre o teu próximo encontro ideal
              </p>
            </div>
            <Button
              onClick={handleNewDate}
              size="lg"
              className="bg-white text-rose-600 hover:bg-gray-50 px-8 py-6 text-lg rounded-full shadow-xl font-bold whitespace-nowrap"
            >
              <Plus className="w-6 h-6 mr-2" />
              Novo Date
            </Button>
          </div>
        </div>

        {/* Dates History */}
        <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <History className="w-6 h-6 text-rose-600" />
              Histórico de Dates
            </h2>
          </div>

          <div className="space-y-4">
            {dates.map((date) => (
              <div
                key={date.id}
                className="group p-5 rounded-2xl border-2 border-gray-100 hover:border-rose-300 transition-all duration-300 hover:shadow-lg cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`w-12 h-12 bg-gradient-to-br ${date.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <Heart className="w-6 h-6 text-white fill-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-gray-800 mb-1 group-hover:text-rose-600 transition-colors">
                        {date.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(date.date).toLocaleDateString('pt-PT', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </span>
                        <span className="px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-xs font-semibold">
                          {date.type}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full border-2 border-gray-300 hover:border-rose-400 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Ver Detalhes
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {dates.length === 0 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <History className="w-10 h-10 text-gray-400" />
              </div>
              <p className="text-gray-600 mb-4">Ainda não tens dates criados</p>
              <Button
                onClick={handleNewDate}
                className="bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white rounded-full"
              >
                Criar Primeiro Date
              </Button>
            </div>
          )}
        </div>

        {/* Premium Badge */}
        <div className="mt-8 bg-gradient-to-r from-amber-100 to-yellow-100 rounded-2xl p-4 border-2 border-amber-200">
          <div className="flex items-center justify-center gap-2 text-amber-800">
            <Sparkles className="w-5 h-5" />
            <span className="font-semibold">Membro Premium Ativo</span>
          </div>
        </div>
      </main>
    </div>
  )
}
