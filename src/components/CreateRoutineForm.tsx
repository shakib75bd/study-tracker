"use client"

import { useState } from "react"
import { StudyRoutine, Subject } from "@/types"

interface CreateRoutineFormProps {
  onCreateRoutine: (routine: StudyRoutine) => void
  onCancel: () => void
}

export default function CreateRoutineForm({
  onCreateRoutine,
  onCancel,
}: CreateRoutineFormProps) {
  const [routineName, setRoutineName] = useState("")
  const [duration, setDuration] = useState(7)
  const [subjects, setSubjects] = useState<Subject[]>([
    { name: "", timeAllocation: 1 },
  ])

  const addSubject = () => {
    setSubjects([...subjects, { name: "", timeAllocation: 1 }])
  }

  const removeSubject = (index: number) => {
    setSubjects(subjects.filter((_, i) => i !== index))
  }

  const updateSubject = (
    index: number,
    field: keyof Subject,
    value: string | number
  ) => {
    const updatedSubjects = subjects.map((subject, i) =>
      i === index ? { ...subject, [field]: value } : subject
    )
    setSubjects(updatedSubjects)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const validSubjects = subjects.filter((s) => s.name.trim() !== "")

    if (!routineName.trim() || validSubjects.length === 0) {
      alert("Please fill in the routine name and at least one subject")
      return
    }

    const newRoutine: StudyRoutine = {
      id: Date.now().toString(),
      name: routineName,
      subjects: validSubjects,
      duration,
      startDate: new Date(),
      created: new Date(),
    }

    onCreateRoutine(newRoutine)
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Create Study Routine
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="routineName"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Routine Name
          </label>
          <input
            type="text"
            id="routineName"
            value={routineName}
            onChange={(e) => setRoutineName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900 placeholder-gray-500"
            placeholder="e.g., Daily Study Plan"
            required
          />
        </div>

        <div>
          <label
            htmlFor="duration"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Duration (days)
          </label>
          <input
            type="number"
            id="duration"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900 placeholder-gray-500"
            min="1"
            max="365"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Subjects
          </label>
          <div className="space-y-3">
            {subjects.map((subject, index) => (
              <div key={index} className="flex gap-3 items-end">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Subject name"
                    value={subject.name}
                    onChange={(e) =>
                      updateSubject(index, "name", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900 placeholder-gray-500"
                  />
                </div>
                <div className="w-24">
                  <input
                    type="number"
                    placeholder="Hours"
                    value={subject.timeAllocation}
                    onChange={(e) =>
                      updateSubject(
                        index,
                        "timeAllocation",
                        Number(e.target.value)
                      )
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900 placeholder-gray-500"
                    min="0.5"
                    max="12"
                    step="0.5"
                  />
                </div>
                {subjects.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSubject(index)}
                    className="px-3 py-2 text-red-600 hover:text-red-800"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addSubject}
            className="mt-3 text-blue-600 hover:text-blue-800 text-sm"
          >
            + Add Subject
          </button>
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
          >
            Create Routine
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
