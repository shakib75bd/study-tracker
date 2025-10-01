export interface Subject {
  name: string
  timeAllocation: number // in hours
}

export interface StudyRoutine {
  id: string
  name: string
  subjects: Subject[]
  duration: number // number of days
  startDate: Date
  created: Date
}

export interface DayProgress {
  day: number
  date: Date
  subjects: {
    [subjectName: string]: boolean // completed or not
  }
}

export interface RoutineProgress {
  routineId: string
  dailyProgress: DayProgress[]
}
