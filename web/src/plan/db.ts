// Adapted from https://github.com/Basartemiz/workout-tracker (MIT, © 2026 Basartemiz).
import Dexie, { type EntityTable } from 'dexie'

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
  goal?: 'muscle' | 'strength' | 'fat'
  level?: 'new' | 'some' | 'much'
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
  exercises: ExerciseLog[]
}

class AppDB extends Dexie {
  programs!: EntityTable<Program, 'id'>
  sessions!: EntityTable<Session, 'id'>

  constructor() {
    super('fit3d')
    this.version(1).stores({ programs: '++id, status', sessions: '++id, programId, date' })
  }
}

export const db = new AppDB()
