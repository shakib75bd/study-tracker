"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { StudyRoutine } from "@/types"

interface RoutineListProps {
  onSelectRoutine: (routine: StudyRoutine) => void
  onViewReport: (routine: StudyRoutine) => void
  onCreateNew: () => void
}

export default function RoutineList({
  onSelectRoutine,
  onViewReport,
  onCreateNew,
}: RoutineListProps) {
  const [routines, setRoutines] = useState<StudyRoutine[]>([])

  useEffect(() => {
    const saved = localStorage.getItem("study-routines")
    if (saved) {
      const parsed = JSON.parse(saved)
      // Convert date strings back to Date objects
      const routinesWithDates = parsed.map((routine: any) => ({
        ...routine,
        startDate: new Date(routine.startDate),
        created: new Date(routine.created),
      }))
      setRoutines(routinesWithDates)
    }
  }, [])

  const deleteRoutine = (routineId: string) => {
    if (
      confirm(
        "Are you sure you want to delete this routine? This action cannot be undone."
      )
    ) {
      const updatedRoutines = routines.filter((r) => r.id !== routineId)
      setRoutines(updatedRoutines)
      localStorage.setItem("study-routines", JSON.stringify(updatedRoutines))
      localStorage.removeItem(`progress-${routineId}`)
    }
  }

  const getRoutineProgress = (routine: StudyRoutine) => {
    const saved = localStorage.getItem(`progress-${routine.id}`)
    if (!saved) return { completed: 0, total: 0, percentage: 0 }

    const progress = JSON.parse(saved)
    let totalCompleted = 0
    let totalTasks = 0

    progress.dailyProgress.forEach((day: any) => {
      Object.values(day.subjects).forEach((completed: any) => {
        if (completed) totalCompleted++
        totalTasks++
      })
    })

    return {
      completed: totalCompleted,
      total: totalTasks,
      percentage: totalTasks > 0 ? (totalCompleted / totalTasks) * 100 : 0,
    }
  }

  const getDaysRemaining = (routine: StudyRoutine) => {
    const startDate = new Date(routine.startDate)
    const endDate = new Date(startDate)
    endDate.setDate(startDate.getDate() + routine.duration)

    const today = new Date()
    const timeDiff = endDate.getTime() - today.getTime()
    const daysRemaining = Math.ceil(timeDiff / (1000 * 3600 * 24))

    return Math.max(0, daysRemaining)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-start justify-between mb-8 gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <Image
              src="/images/logo.png"
              alt="Study Tracker Logo"
              width={40}
              height={40}
              className="w-8 h-8 md:w-10 md:h-10 object-contain"
            />
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Study Tracker
            </h1>
          </div>
          <p className="text-gray-600 mt-2 text-sm md:text-base">
            Manage your study routines and track your progress
          </p>
        </div>
        <button
          onClick={onCreateNew}
          className="bg-blue-600 text-white px-3 py-2 md:px-6 md:py-3 rounded-md hover:bg-blue-700 transition-colors font-medium text-sm md:text-base whitespace-nowrap flex-shrink-0"
        >
          <span className="hidden sm:inline">Create New Routine</span>
          <span className="sm:hidden">+ Create</span>
        </button>
      </div>

      {routines.length === 0 ? (
        <div className="bg-white p-12 rounded-lg shadow-sm border text-center">
          <div className="text-gray-400 text-6xl mb-4">📚</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No Study Routines Yet
          </h3>
          <p className="text-gray-600 mb-6">
            Create your first study routine to start tracking your progress
          </p>
          <button
            onClick={onCreateNew}
            className="bg-blue-600 text-white px-4 py-2 md:px-6 md:py-3 rounded-md hover:bg-blue-700 transition-colors font-medium text-sm md:text-base"
          >
            Create Your First Routine
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {routines.map((routine) => {
            const progress = getRoutineProgress(routine)
            const daysRemaining = getDaysRemaining(routine)
            const isCompleted = progress.percentage === 100
            const isExpired = daysRemaining === 0 && !isCompleted

            return (
              <div
                key={routine.id}
                className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {routine.name}
                    </h3>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>
                        {routine.subjects?.length || 0} subjects •{" "}
                        {routine.duration} days
                      </p>
                      <p>Started: {routine.startDate.toLocaleDateString()}</p>
                      {isCompleted ? (
                        <p className="text-green-600 font-medium">
                          ✅ Completed!
                        </p>
                      ) : isExpired ? (
                        <p className="text-red-600 font-medium">⏰ Expired</p>
                      ) : (
                        <p>{daysRemaining} days remaining</p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => deleteRoutine(routine.id)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Delete
                  </button>
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium">
                      {progress.completed} / {progress.total} (
                      {Math.round(progress.percentage)}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        isCompleted ? "bg-green-500" : "bg-blue-600"
                      }`}
                      style={{ width: `${progress.percentage}%` }}
                    ></div>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">Subjects:</p>
                  <div className="flex flex-wrap gap-2">
                    {routine.subjects?.map((subject) => (
                      <span
                        key={subject.name}
                        className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                      >
                        {subject.name} ({subject.timeAllocation}h)
                      </span>
                    )) || (
                      <span className="text-gray-500 text-xs">No subjects</span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => onSelectRoutine(routine)}
                    className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-sm"
                  >
                    Track Progress
                  </button>
                  <button
                    onClick={() => onViewReport(routine)}
                    className="flex-1 bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 transition-colors text-sm"
                  >
                    View Report
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
