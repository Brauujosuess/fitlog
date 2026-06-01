import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useStore = create(
  persist(
    (set) => ({
      // 1. Datos del usuario e historial
      activeSplit: null,
      
      // Estructura para guardar las rutinas de cada día. Ej: { 1: [ejercicios], 2: [ejercicios] }
      routinesByDay: {
        1: [] // El Día 1 inicia vacío por defecto
      },

      // Entrenamiento que está corriendo actualmente en el gimnasio
      activeWorkout: [],
      currentWorkoutDay: 1, // Qué día se está entrenando hoy

      setActiveSplit: (split) => set({ 
        activeSplit: split,
        // Al cambiar de split, reiniciamos las rutinas con solo el Día 1 limpio
        routinesByDay: { 1: [] } 
      }),

      // 2. Lógica para gestionar los días de la rutina estática
      addDayToSplit: () => set((state) => {
        const nextDay = Object.keys(state.routinesByDay).length + 1;
        return {
          routinesByDay: {
            ...state.routinesByDay,
            [nextDay]: [] // Creamos el nuevo día sin ejercicios aún
          }
        };
      }),

      addExerciseToDay: (day, exercise) => set((state) => {
        const currentDayExercises = state.routinesByDay[day] || [];
        return {
          routinesByDay: {
            ...state.routinesByDay,
            [day]: [
              ...currentDayExercises,
              {
                ...exercise,
                uniqueId: Date.now(),
                // Guardamos una estructura base de series recomendadas para ese día
                defaultSets: [{ id: 1, kg: '', reps: '', done: false }]
              }
            ]
          }
        };
      }),

      // 3. Lógica para cuando el usuario va a entrenar en el gimnasio
      startWorkoutFromDay: (day) => set((state) => {
        const templateExercises = state.routinesByDay[day] || [];
        // Clonamos los ejercicios de la plantilla del día hacia el entrenamiento activo
        const workoutExercises = templateExercises.map(ex => ({
          ...ex,
          uniqueId: Date.now() + Math.random(), // Evitar colisión de IDs
          sets: ex.defaultSets.map(s => ({ ...s, done: false })),
          notes: ''
        }));

        return {
          currentWorkoutDay: day,
          activeWorkout: workoutExercises
        };
      }),

      // Funciones del entrenamiento activo (las que ya tenías)
      addSetToExercise: (uniqueId) => set((state) => ({
        activeWorkout: state.activeWorkout.map(ex => 
          ex.uniqueId === uniqueId 
            ? { ...ex, sets: [...ex.sets, { id: ex.sets.length + 1, kg: '', reps: '', done: false }] }
            : ex
        )
      })),

      toggleSetInExercise: (uniqueId, setId) => set((state) => ({
        activeWorkout: state.activeWorkout.map(ex => 
          ex.uniqueId === uniqueId 
            ? { ...ex, sets: ex.sets.map(s => s.id === setId ? { ...s, done: !s.done } : s) }
            : ex
        )
      })),

      updateSetValues: (uniqueId, setId, field, value) => set((state) => ({
        activeWorkout: state.activeWorkout.map(ex => 
          ex.uniqueId === uniqueId 
            ? { ...ex, sets: ex.sets.map(s => s.id === setId ? { ...s, [field]: value } : s) }
            : ex
        )
      })),

      updateExerciseNotes: (uniqueId, notes) => set((state) => ({
        activeWorkout: state.activeWorkout.map(ex => 
          ex.uniqueId === uniqueId ? { ...ex, notes } : ex
        )
      })),

      clearWorkout: () => set({ activeWorkout: [] }),
    }),
    {
      name: 'fitlog-storage-v2', // Cambiamos el nombre de la memoria para evitar el error anterior
    }
  )
)