"use client"

import { useState, useEffect } from "react"
import { StudyRoutine, RoutineProgress, DayProgress } from "@/types"

interface ProgressTrackerProps {
  routine: StudyRoutine
  onBack: () => void
}

export default function ProgressTracker({
  routine,
  onBack,
}: ProgressTrackerProps) {
  const [progress, setProgress] = useState<RoutineProgress | null>(null)

  useEffect(() => {
    // Load existing progress or create new one
    const saved = localStorage.getItem(`progress-${routine.id}`)
    if (saved) {
      const parsed = JSON.parse(saved)
      // Convert date strings back to Date objects
      parsed.dailyProgress = parsed.dailyProgress.map((day: any) => ({
        ...day,
        date: new Date(day.date),
      }))
      setProgress(parsed)
    } else {
      // Create initial progress structure
      const dailyProgress: DayProgress[] = []
      const startDate = new Date(routine.startDate)

      for (let i = 0; i < routine.duration; i++) {
        const date = new Date(startDate)
        date.setDate(startDate.getDate() + i)

        const subjects: { [key: string]: boolean } = {}
        routine.subjects.forEach((subject) => {
          subjects[subject.name] = false
        })

        dailyProgress.push({
          day: i + 1,
          date,
          subjects,
        })
      }

      const newProgress: RoutineProgress = {
        routineId: routine.id,
        dailyProgress,
      }

      setProgress(newProgress)
    }
  }, [routine])

  const updateProgress = (
    dayIndex: number,
    subjectName: string,
    completed: boolean
  ) => {
    if (!progress) return

    const updatedProgress = {
      ...progress,
      dailyProgress: progress.dailyProgress.map((day, index) =>
        index === dayIndex
          ? { ...day, subjects: { ...day.subjects, [subjectName]: completed } }
          : day
      ),
    }

    setProgress(updatedProgress)
    localStorage.setItem(
      `progress-${routine.id}`,
      JSON.stringify(updatedProgress)
    )
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const getDayProgress = (day: DayProgress) => {
    const completed = Object.values(day.subjects).filter(Boolean).length
    const total = Object.keys(day.subjects).length
    return { completed, total, percentage: (completed / total) * 100 }
  }

  const getOverallProgress = () => {
    if (!progress) return { completed: 0, total: 0, percentage: 0 }

    let totalCompleted = 0
    let totalTasks = 0

    progress.dailyProgress.forEach((day) => {
      const dayStats = getDayProgress(day)
      totalCompleted += dayStats.completed
      totalTasks += dayStats.total
    })

    return {
      completed: totalCompleted,
      total: totalTasks,
      percentage: totalTasks > 0 ? (totalCompleted / totalTasks) * 100 : 0,
    }
  }

  if (!progress) {
    return <div>Loading...</div>
  }

  const overallStats = getOverallProgress()

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{routine.name}</h2>
          <p className="text-gray-600">
            Progress: {overallStats.completed} / {overallStats.total} tasks
            completed ({Math.round(overallStats.percentage)}%)
          </p>
        </div>
        <button
          onClick={onBack}
          className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
        >
          Back to Home
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  Day
                </th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  Date
                </th>
                {routine.subjects.map((subject) => (
                  <th
                    key={subject.name}
                    className="px-4 py-3 text-center text-sm font-medium text-gray-700"
                  >
                    {subject.name}
                    <div className="text-xs text-gray-500">
                      ({subject.timeAllocation}h)
                    </div>
                  </th>
                ))}
                <th className="px-4 py-3 text-center text-sm font-medium text-gray-700">
                  Progress
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {progress.dailyProgress.map((day, dayIndex) => {
                const dayStats = getDayProgress(day)
                const isToday =
                  new Date().toDateString() === day.date.toDateString()

                return (
                  <tr key={day.day} className={isToday ? "bg-blue-50" : ""}>
                    <td className="px-4 py-3 font-medium text-gray-900">
                      Day {day.day}
                      {isToday && (
                        <span className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          Today
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {formatDate(day.date)}
                    </td>
                    {routine.subjects.map((subject) => (
                      <td key={subject.name} className="px-4 py-3 text-center">
                        <input
                          type="checkbox"
                          checked={day.subjects[subject.name] || false}
                          onChange={(e) =>
                            updateProgress(
                              dayIndex,
                              subject.name,
                              e.target.checked
                            )
                          }
                          className="w-5 h-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                      </td>
                    ))}
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-600 h-2 rounded-full transition-all"
                            style={{ width: `${dayStats.percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600">
                          {dayStats.completed}/{dayStats.total}
                        </span>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 bg-white p-4 rounded-lg shadow-sm border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              Overall Progress
            </h3>
            <p className="text-gray-600">
              {overallStats.completed} out of {overallStats.total} tasks
              completed
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-32 bg-gray-200 rounded-full h-4">
              <div
                className="bg-blue-600 h-4 rounded-full transition-all"
                style={{ width: `${overallStats.percentage}%` }}
              ></div>
            </div>
            <span className="text-xl font-bold text-gray-900">
              {Math.round(overallStats.percentage)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
