export interface Riddle {
  id: number
  questionLines: string[]
  answer: string
}

export interface Question {
  id: number
  question: string
  answers: Answer[]
}

interface Answer {
  text: string
  isCorrect: boolean
}

export interface GeoQuestion {
  id: number
  embedUrl: string
  location: string
  answers: GeoAnswer[]
}

export interface GeoAnswer {
  text: string
  isCorrect: boolean
}
