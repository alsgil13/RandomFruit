import { useState } from 'react'
import './App.css'

interface Fruit {
  id: number
  name: string
}

function App() {
  const [fruits, setFruits] = useState<Fruit[]>([
    { id: 1, name: 'Maçã' },
    { id: 2, name: 'Banana' },
    { id: 3, name: 'Laranja' },
    { id: 4, name: 'Uva' },
    { id: 5, name: 'Morango' },
    { id: 6, name: 'Abacaxi' },
    { id: 7, name: 'Melancia' },
    { id: 8, name: 'Kiwi' }
  ])

  const [isAnimating, setIsAnimating] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1)
  const [newFruitName, setNewFruitName] = useState('')

  const addFruit = () => {
    if (newFruitName.trim()) {
      const newFruit: Fruit = {
        id: Date.now(),
        name: newFruitName.trim()
      }
      setFruits([...fruits, newFruit])
      setNewFruitName('')
    }
  }

  const removeFruit = (id: number) => {
    setFruits(fruits.filter(fruit => fruit.id !== id))
  }

  const drawFruit = () => {
    if (fruits.length > 0 && !isAnimating) {
      setIsAnimating(true)
      
      let currentIndex = 0
      const animationDuration = 2000 // 2 segundos
      const intervalTime = 150 // velocidade da animação
      
      const animationInterval = setInterval(() => {
        setHighlightedIndex(currentIndex)
        currentIndex = (currentIndex + 1) % fruits.length
      }, intervalTime)
      
      setTimeout(() => {
        clearInterval(animationInterval)
        const randomIndex = Math.floor(Math.random() * fruits.length)
        setHighlightedIndex(randomIndex)
        setIsAnimating(false)
        
        // Remove o destaque após 2 segundos
        setTimeout(() => {
          setHighlightedIndex(-1)
        }, 5000)
      }, animationDuration)
    }
  }

  return (
    <div className="app">
      <header>
        <h1>Sorteador de Frutas</h1>
      </header>

      <main>
        <div className="add-fruit">
          <input
            type="text"
            value={newFruitName}
            onChange={(e) => setNewFruitName(e.target.value)}
            placeholder="Digite o nome da fruta"
            onKeyPress={(e) => e.key === 'Enter' && addFruit()}
          />
          <button onClick={addFruit}>Adicionar Fruta</button>
        </div>

        <div className="fruits-grid">
          {fruits.map((fruit, index) => (
            <FruitCard
              key={fruit.id}
              fruit={fruit}
              onRemove={removeFruit}
              isHighlighted={highlightedIndex === index}
            />
          ))}
        </div>

        <div className="draw-section">
          <button className="draw-button" onClick={drawFruit}>
            SORTEAR
          </button>
        </div>
      </main>
    </div>
  )
}

interface FruitCardProps {
  fruit: Fruit
  onRemove: (id: number) => void
  isHighlighted: boolean
}

function FruitCard({ fruit, onRemove, isHighlighted }: FruitCardProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [currentX, setCurrentX] = useState(0)

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setStartX(e.clientX)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    setCurrentX(e.clientX - startX)
  }

  const handleMouseUp = () => {
    if (!isDragging) return
    setIsDragging(false)

    // Se arrastou mais de 100px para qualquer lado, remove
    if (Math.abs(currentX) > 100) {
      onRemove(fruit.id)
    }
    setCurrentX(0)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true)
    setStartX(e.touches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return
    setCurrentX(e.touches[0].clientX - startX)
  }

  const handleTouchEnd = () => {
    if (!isDragging) return
    setIsDragging(false)

    // Se arrastou mais de 100px para qualquer lado, remove
    if (Math.abs(currentX) > 100) {
      onRemove(fruit.id)
    }
    setCurrentX(0)
  }

  return (
    <div
      className={`fruit-card ${isDragging ? 'dragging' : ''} ${isHighlighted ? 'highlighted' : ''}`}
      style={{ transform: `translateX(${currentX}px)` }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <span className="fruit-name">{fruit.name}</span>
    </div>
  )
}

export default App
