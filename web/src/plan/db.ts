// Adapted from https://github.com/Basartemiz/workout-tracker (MIT, © 2026 Basartemiz).
import Dexie, { type EntityTable } from 'dexie'
import type { Goal } from './generate'

/** All data lives in the browser's IndexedDB. Nothing is sent to a server. */
export type Exercise = {
  /** Id in the 3D catalog. */
  id: string
  slot: string
  name: string
  startSets: number
  maxSets: number
  repMin: number
  repMax: number
  /** Seconds between sets. */
  rest: number
}
export type TrainingDay = { name: string; exercises: Exercise[] }
export type Program = {
  id?: number
  name: string
  weeks: number
  days: TrainingDay[]
  status: 'active' | 'done'
  /** Missing in plans made before December 28, 2026. */
  goal?: Goal
  /** Written by the assistant that the person connected. */
  ai?: boolean
  level?: 'new' | 'some' | 'much'
  /** The day of the week of each workout, 0 is Sunday. Missing in older plans, like the next one. */
  weekdays?: number[]
  sleep?: 'good' | 'poor'
  /** For people who should stay away from their limit. */
  careful?: boolean
  createdAt: string
}
export type SetLog = { weight: number | null; reps: number | null; rir: number | null; done: boolean }
export type ExerciseLog = Exercise & { targetWeight: number | null; targetReps: number; note: string; previous: SetLog[]; sets: SetLog[] }
export type Session = {
  id?: number
  programId: number
  week: number
  dayIndex: number
  date: string
  finished: boolean
  /** How the person felt before the workout, 0 is fine and 2 is bad. */
  check?: { sleep: number; sore: number; energy: number }
  exercises: ExerciseLog[]
}

export interface Eaten {
  id?: number
  /** The day, as YYYY-MM-DD in the time of the phone. */
  date: string
  meal: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  name: string
  grams: number
  kcal: number
  protein: number
  carbs: number
  fat: number
  /** Guessed from a photo. */
  guess?: boolean
}
export interface OwnFood {
  id?: number
  name: string
  /** kcal, protein, carbs and fat in 100 g. */
  per100: [number, number, number, number]
}

class AppDB extends Dexie {
  programs!: EntityTable<Program, 'id'>
  sessions!: EntityTable<Session, 'id'>
  eaten!: EntityTable<Eaten, 'id'>
  foods!: EntityTable<OwnFood, 'id'>
  weights!: EntityTable<{ date: string; kg: number }, 'date'>
  /** Results of jumps, sprints and runs. */
  tests!: EntityTable<{ id?: number; kind: string; date: string; value: number }, 'id'>

  constructor() {
    super('fit3d')
    this.version(1).stores({ programs: '++id, status', sessions: '++id, programId, date' })
    this.version(2).stores({ eaten: '++id, date', foods: '++id', weights: 'date' })
    this.version(3).stores({ tests: '++id, kind' })
  }
}

export const db = new AppDB()
