'use client'

import { useState } from 'react'
import { Heart, ArrowRight, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'

const questions = [
  {
    id: 1,
    category: 'Personalidade',
    question: 'Se tivesse que escolher, preferes:',
    options: [
      { text: '🌙 Noite tranquila em casa', value: 'calm' },
      { text: '🏔️ Aventura ao ar livre', value: 'adventure' }
    ]
  },
  {
    id: 2,
    category: 'Interesses',
    question: 'O que te faz mais feliz num fim de semana?',
    options: [
      { text: '📚 Ler um bom livro', value: 'reading' },
      { text: '🎉 Sair com amigos', value: 'social' },
      { text: '🎨 Criar algo novo', value: 'creative' },
      { text: '🏃 Praticar desporto', value: 'sports' }
    ]
  },
  {
    id: 3,
    category: 'Preferências de Encontro',
    question: 'Qual é mais importante num encontro perfeito?',
    options: [
      { text: '💬 Conversa profunda', value: 'conversation' },
      { text: '😄 Diversão e risos', value: 'fun' },
      { text: '🌟 Experiência única', value: 'unique' },
      { text: '💕 Conexão romântica', value: 'romantic' }
    ]
  },
  {
    id: 4,
    category: 'Gosto Gastronómico',
    question: 'Escolhe a refeição ideal para um date:',
    options: [
      { text: '🍕 Pizza casual', value: 'casual' },
      { text: '🍣 Sushi sofisticado', value: 'sophisticated' },
      { text: '🍝 Italiano romântico', value: 'italian' },
      { text: '🍔 Hambúrguer gourmet', value: 'gourmet' }
    ]
  },
  {
    id: 5,
    category: 'Estilo de Vida',
    question: 'Preferes encontros:',
    options: [
      { text: '⏰ Curtos e intensos (2-3h)', value: 'short' },
      { text: '🕐 Longos e relaxados (dia inteiro)', value: 'long' }
    ]
  },
  {
    id: 6,
    category: 'Ambiente',
    question: 'Qual ambiente te atrai mais?',
    options: [
      { text: '🌆 Cidade vibrante', value: 'city' },
      { text: '🌳 Natureza tranquila', value: 'nature' },
      { text: '🏖️ Praia relaxante', value: 'beach' },
      { text: '🏔️ Montanha aventureira', value: 'mountain' }
    ]
  },
  {
    id: 7,
    category: 'Música',
    question: 'Que tipo de música define o teu mood?',
    options: [
      { text: '🎸 Rock/Indie', value: 'rock' },
      { text: '🎵 Pop/Dance', value: 'pop' },
      { text: '🎹 Jazz/Blues', value: 'jazz' },
      { text: '🎧 Electrónica/Chill', value: 'electronic' }
    ]
  },
  {
    id: 8,
    category: 'Atividade',
    question: 'Num date perfeito, preferes:',
    options: [
      { text: '🎬 Cinema e jantar', value: 'cinema' },
      { text: '🎨 Museu ou galeria', value: 'culture' },
      { text: '🎪 Evento ao vivo', value: 'event' },
      { text: '🚶 Passeio e conversa', value: 'walk' }
    ]
  },
  {
    id: 9,
    category: 'Horário',
    question: 'Qual o melhor horário para um date?',
    options: [
      { text: '☕ Manhã (brunch)', value: 'morning' },
      { text: '🌅 Tarde (sunset)', value: 'afternoon' },
      { text: '🌙 Noite (jantar)', value: 'evening' },
      { text: '🌃 Noite tardia (drinks)', value: 'late' }
    ]
  },
  {
    id: 10,
    category: 'Estilo',
    question: 'Como descreves o teu estilo?',
    options: [
      { text: '👔 Clássico e elegante', value: 'classic' },
      { text: '👟 Casual e confortável', value: 'casual' },
      { text: '✨ Moderno e trendy', value: 'trendy' },
      { text: '🎨 Criativo e único', value: 'creative' }
    ]
  }
]

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [selectedOption, setSelectedOption] = useState<string | null>(null)

  const progress = ((currentQuestion + 1) / questions.length) * 100

  const handleAnswer = (value: string) => {
    setSelectedOption(value)
  }

  const handleNext = () => {
    if (selectedOption) {
      setAnswers({ ...answers, [questions[currentQuestion].id]: selectedOption })
      
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedOption(null)
      } else {
        // Salvar respostas e ir para trial
        localStorage.setItem('quizAnswers', JSON.stringify({ ...answers, [questions[currentQuestion].id]: selectedOption }))
        window.location.href = '/trial'
      }
    }
  }

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setSelectedOption(answers[questions[currentQuestion - 1].id] || null)
    }
  }

  const question = questions[currentQuestion]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50">
      {/* Header */}
      <header className="p-4 sm:p-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-rose-500 fill-rose-500" />
            <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent">
              Datefy
            </span>
          </div>
          <div className="text-sm sm:text-base font-semibold text-gray-600">
            {currentQuestion + 1} / {questions.length}
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-8">
        <Progress value={progress} className="h-3 bg-white/50" />
      </div>

      {/* Question */}
      <main className="max-w-2xl mx-auto px-4 sm:px-6 pb-8">
        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 sm:space-y-8">
          {/* Category Badge */}
          <div className="inline-block px-4 py-2 bg-gradient-to-r from-rose-100 to-purple-100 rounded-full">
            <span className="text-sm font-semibold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
              {question.category}
            </span>
          </div>

          {/* Question Text */}
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 leading-tight">
            {question.question}
          </h2>

          {/* Options */}
          <div className="space-y-3 sm:space-y-4">
            {question.options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleAnswer(option.value)}
                className={`w-full p-4 sm:p-6 rounded-2xl border-2 text-left transition-all duration-300 hover:scale-[1.02] ${
                  selectedOption === option.value
                    ? 'border-rose-500 bg-gradient-to-r from-rose-50 to-purple-50 shadow-lg'
                    : 'border-gray-200 bg-white hover:border-rose-300 hover:shadow-md'
                }`}
              >
                <span className="text-base sm:text-lg font-medium text-gray-800">
                  {option.text}
                </span>
              </button>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4 pt-4">
            {currentQuestion > 0 && (
              <Button
                onClick={handleBack}
                variant="outline"
                size="lg"
                className="flex-1 rounded-full border-2 border-gray-300 hover:border-gray-400"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Voltar
              </Button>
            )}
            <Button
              onClick={handleNext}
              disabled={!selectedOption}
              size="lg"
              className={`flex-1 rounded-full ${
                currentQuestion === 0 ? 'w-full' : ''
              } ${
                selectedOption
                  ? 'bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700'
                  : 'bg-gray-300'
              }`}
            >
              {currentQuestion === questions.length - 1 ? 'Finalizar' : 'Próxima'}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>

        {/* Motivational Text */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            {currentQuestion < 5
              ? '✨ Estás a ir muito bem! Continue...'
              : currentQuestion < 9
              ? '🔥 Quase lá! Mais algumas perguntas...'
              : '🎉 Última pergunta! O teu date perfeito está quase pronto...'}
          </p>
        </div>
      </main>
    </div>
  )
}
