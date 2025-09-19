"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Star, Trophy, RotateCcw } from "lucide-react"

interface FoodItem {
  id: number
  name: string
  emoji: string
  isHealthy: boolean
  description: string
}

const foodItems: FoodItem[] = [
  { id: 1, name: "Manzana", emoji: "🍎", isHealthy: true, description: "¡Llena de vitaminas!" },
  { id: 2, name: "Hamburguesa", emoji: "🍔", isHealthy: false, description: "Mucha grasa y sal" },
  { id: 3, name: "Brócoli", emoji: "🥦", isHealthy: true, description: "¡Súper nutritivo!" },
  { id: 4, name: "Donas", emoji: "🍩", isHealthy: false, description: "Mucha azúcar" },
  { id: 5, name: "Zanahoria", emoji: "🥕", isHealthy: true, description: "¡Buena para los ojos!" },
  { id: 6, name: "Pizza", emoji: "🍕", isHealthy: false, description: "Mucha grasa" },
  { id: 7, name: "Plátano", emoji: "🍌", isHealthy: true, description: "¡Energía natural!" },
  { id: 8, name: "Helado", emoji: "🍦", isHealthy: false, description: "Mucha azúcar y grasa" },
  { id: 9, name: "Pescado", emoji: "🐟", isHealthy: true, description: "¡Proteína saludable!" },
  { id: 10, name: "Papas fritas", emoji: "🍟", isHealthy: false, description: "Mucha grasa y sal" },
  { id: 11, name: "Uvas", emoji: "🍇", isHealthy: true, description: "¡Dulces naturales!" },
  { id: 12, name: "Dulces", emoji: "🍬", isHealthy: false, description: "Solo azúcar" },
]

export function FoodHealthGame() {
  const [currentFood, setCurrentFood] = useState<FoodItem | null>(null)
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(3)
  const [gameOver, setGameOver] = useState(false)
  const [showFeedback, setShowFeedback] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [usedFoods, setUsedFoods] = useState<number[]>([])
  const [showConfetti, setShowConfetti] = useState(false)
  const [gameWon, setGameWon] = useState(false)

  const getRandomFood = () => {
    const availableFoods = foodItems.filter((food) => !usedFoods.includes(food.id))
    if (availableFoods.length === 0) {
      setGameWon(true)
      return null
    }
    const randomIndex = Math.floor(Math.random() * availableFoods.length)
    return availableFoods[randomIndex]
  }

  const startNewRound = () => {
    const newFood = getRandomFood()
    setCurrentFood(newFood)
    setShowFeedback(false)
  }

  const handleChoice = (playerChoice: boolean) => {
    if (!currentFood || showFeedback) return

    const correct = playerChoice === currentFood.isHealthy
    setIsCorrect(correct)
    setShowFeedback(true)

    if (correct) {
      setScore(score + 10)
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 1000)
    } else {
      setLives(lives - 1)
      if (lives <= 1) {
        setGameOver(true)
        return
      }
    }

    setUsedFoods([...usedFoods, currentFood.id])

    setTimeout(() => {
      startNewRound()
    }, 2000)
  }

  const resetGame = () => {
    setScore(0)
    setLives(3)
    setGameOver(false)
    setGameWon(false)
    setUsedFoods([])
    setShowFeedback(false)
    startNewRound()
  }

  useEffect(() => {
    startNewRound()
  }, [])

  if (gameOver) {
    return (
      <div className="min-h-screen flex items-center justify-center p-2 sm:p-4">
        <Card className="p-4 sm:p-8 text-center w-full max-w-sm sm:max-w-md mx-auto bg-card border-2 border-destructive">
          <div className="text-4xl sm:text-6xl mb-4">😢</div>
          <h2 className="text-xl sm:text-2xl font-bold mb-4 text-destructive">¡Juego Terminado!</h2>
          <p className="text-base sm:text-lg mb-4">
            Tu puntuación final: <span className="font-bold text-primary">{score}</span>
          </p>
          <p className="text-sm sm:text-base text-muted-foreground mb-6">
            ¡Sigue practicando para aprender más sobre comida saludable!
          </p>
          <Button
            onClick={resetGame}
            className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Jugar de Nuevo
          </Button>
        </Card>
      </div>
    )
  }

  if (gameWon) {
    return (
      <div className="min-h-screen flex items-center justify-center p-2 sm:p-4">
        <Card className="p-4 sm:p-8 text-center w-full max-w-sm sm:max-w-md mx-auto bg-card border-2 border-primary">
          <div className="text-4xl sm:text-6xl mb-4">🎉</div>
          <h2 className="text-xl sm:text-2xl font-bold mb-4 text-primary">¡Felicitaciones!</h2>
          <p className="text-base sm:text-lg mb-4">¡Completaste todos los alimentos!</p>
          <p className="text-base sm:text-lg mb-4">
            Puntuación final: <span className="font-bold text-primary">{score}</span>
          </p>
          <div className="flex justify-center mb-6">
            <Trophy className="w-8 h-8 sm:w-12 sm:h-12 text-yellow-500" />
          </div>
          <p className="text-sm sm:text-base text-muted-foreground mb-6">¡Eres un experto en comida saludable!</p>
          <Button
            onClick={resetGame}
            className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Jugar de Nuevo
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-2 sm:p-4">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                backgroundColor: ["#10b981", "#059669", "#f59e0b", "#ef4444"][Math.floor(Math.random() * 4)],
                width: "10px",
                height: "10px",
                borderRadius: "50%",
              }}
            />
          ))}
        </div>
      )}

      {/* Header */}
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-2">🥗 ¿Saludable o No? 🍔</h1>
          <p className="text-sm sm:text-base lg:text-lg text-muted-foreground">
            ¡Aprende sobre comida saludable jugando!
          </p>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 lg:gap-6 mb-6 sm:mb-8 px-2">
          <Badge variant="secondary" className="text-sm sm:text-base lg:text-lg px-2 sm:px-4 py-1 sm:py-2">
            <Star className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 mr-1 sm:mr-2 text-yellow-500" />
            Puntos: {score}
          </Badge>
          <Badge variant="secondary" className="text-sm sm:text-base lg:text-lg px-2 sm:px-4 py-1 sm:py-2">
            <Heart className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 mr-1 sm:mr-2 text-red-500" />
            Vidas: {lives}
          </Badge>
          <Badge variant="secondary" className="text-sm sm:text-base lg:text-lg px-2 sm:px-4 py-1 sm:py-2">
            Progreso: {usedFoods.length}/{foodItems.length}
          </Badge>
        </div>

        {/* Game Area */}
        <div className="max-w-2xl mx-auto px-2">
          {currentFood && (
            <Card className="p-4 sm:p-6 lg:p-8 text-center bg-card border-2 border-border">
              <div className={`text-5xl sm:text-6xl lg:text-8xl mb-4 sm:mb-6 ${showFeedback ? "" : "bounce-in"}`}>
                {currentFood.emoji}
              </div>

              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4 text-card-foreground">
                {currentFood.name}
              </h2>

              {!showFeedback ? (
                <>
                  <p className="text-sm sm:text-base lg:text-lg text-muted-foreground mb-6 sm:mb-8">
                    ¿Esta comida es saludable o no saludable?
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                    <Button
                      onClick={() => handleChoice(true)}
                      className="text-base sm:text-lg lg:text-xl px-4 sm:px-6 lg:px-8 py-3 sm:py-4 bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto"
                      size="lg"
                    >
                      😊 ¡Saludable!
                    </Button>
                    <Button
                      onClick={() => handleChoice(false)}
                      className="text-base sm:text-lg lg:text-xl px-4 sm:px-6 lg:px-8 py-3 sm:py-4 bg-destructive hover:bg-destructive/90 text-destructive-foreground w-full sm:w-auto"
                      size="lg"
                    >
                      😔 No Saludable
                    </Button>
                  </div>
                </>
              ) : (
                <div className={`${isCorrect ? "bounce-in" : "wiggle"}`}>
                  {isCorrect ? (
                    <div>
                      <div className="text-4xl sm:text-5xl lg:text-6xl mb-3 sm:mb-4">🎉</div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-primary mb-2">¡Correcto!</h3>
                      <p className="text-sm sm:text-base lg:text-lg text-muted-foreground">{currentFood.description}</p>
                    </div>
                  ) : (
                    <div>
                      <div className="text-4xl sm:text-5xl lg:text-6xl mb-3 sm:mb-4">😅</div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-destructive mb-2">
                        ¡Ups! Inténtalo de nuevo
                      </h3>
                      <p className="text-sm sm:text-base lg:text-lg text-muted-foreground">
                        {currentFood.name} es {currentFood.isHealthy ? "saludable" : "no saludable"}.{" "}
                        {currentFood.description}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </Card>
          )}
        </div>

        {/* Instructions */}
        <div className="max-w-2xl mx-auto mt-6 sm:mt-8 px-2">
          <Card className="p-4 sm:p-6 bg-muted">
            <h3 className="text-base sm:text-lg font-semibold mb-3 text-center">📚 ¿Cómo jugar?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <span className="text-primary">✅</span>
                <span>Elige si la comida es saludable o no</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-yellow-500">⭐</span>
                <span>Gana 10 puntos por respuesta correcta</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-red-500">❤️</span>
                <span>Pierdes una vida por error</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary">🏆</span>
                <span>¡Completa todos los alimentos para ganar!</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
