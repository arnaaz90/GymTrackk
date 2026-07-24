import { useState } from "react";
import PageHeader from "../components/PageHeader";
import exercises from "../data/exercises";

import {
  ArrowLeft,
  Dumbbell,
  BookOpen,
  TriangleAlert,
  Repeat,
  Play,
  Wrench,
  Cpu,
  Target,
  Hand,
  ShieldCheck,
} from "lucide-react";

export default function RoutineViewer({ day, setPage }) {

  const initialExercise = exercises[day];
console.log(day);
console.log(exercises[day]);
  const [currentExercise, setCurrentExercise] = useState(initialExercise);
  const [showModal, setShowModal] = useState(false);

  if (!currentExercise) {

    return (
      <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">
        <h1 className="text-2xl font-bold">
          Rutina no encontrada
        </h1>
      </div>
    );

  }

  return (

    <div className="min-h-screen bg-zinc-950 text-white p-6">

      <div className="max-w-md mx-auto">

        <button
          onClick={() => setPage("trainings")}
          className="flex items-center gap-2 text-zinc-400 hover:text-white mb-6"
        >
          <ArrowLeft size={18}/>
          Volver
        </button>

        <PageHeader
          title={currentExercise.name}
          subtitle={currentExercise.primaryMuscle}
          icon={<Dumbbell size={30}/>}
        />

        <div className="bg-zinc-900 rounded-3xl p-6 mt-6">

          <div className="flex items-center justify-between">

            <span className="text-green-400 font-semibold">
              {currentExercise.primaryMuscle}
            </span>

            <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
              {currentExercise.difficulty}
            </span>

          </div>

          <div className="mt-6 h-56 rounded-2xl bg-zinc-800 flex flex-col items-center justify-center">

            <Dumbbell
              size={55}
              className="text-zinc-600"
            />

            <p className="text-zinc-500 mt-3">
              {currentExercise.image}
            </p>

          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">

            <div className="bg-zinc-800 rounded-2xl p-4">

              <div className="flex items-center gap-2 mb-2">
                <Cpu size={18}/>
                <span className="font-semibold">Equipo</span>
              </div>

              <p className="text-zinc-400">
                {currentExercise.equipment}
              </p>

            </div>

            <div className="bg-zinc-800 rounded-2xl p-4">

              <div className="flex items-center gap-2 mb-2">
                <Wrench size={18}/>
                <span className="font-semibold">Máquina</span>
              </div>

              <p className="text-zinc-400">
                {currentExercise.machine}
              </p>

            </div>

            <div className="bg-zinc-800 rounded-2xl p-4">

              <div className="flex items-center gap-2 mb-2">
                <Hand size={18}/>
                <span className="font-semibold">Agarre</span>
              </div>

              <p className="text-zinc-400">
                {currentExercise.grip}
              </p>

            </div>

            <div className="bg-zinc-800 rounded-2xl p-4">

              <div className="flex items-center gap-2 mb-2">
                <Target size={18}/>
                <span className="font-semibold">Secundario</span>
              </div>

              <p className="text-zinc-400">
                {currentExercise.secondaryMuscle}
              </p>

            </div>

          </div>
                    <div className="mt-7">

            <div className="flex items-center gap-2 mb-3">

              <BookOpen
                size={18}
                className="text-green-500"
              />

              <h3 className="font-bold">
                Técnica
              </h3>

            </div>

            <p className="text-zinc-400 leading-7">
              {currentExercise.explanation}
            </p>

          </div>

          <div className="mt-7">

            <div className="flex items-center gap-2 mb-3">

              <TriangleAlert
                size={18}
                className="text-yellow-500"
              />

              <h3 className="font-bold">
                Errores comunes
              </h3>

            </div>

            <ul className="space-y-2 text-zinc-400">

              {currentExercise.mistakes.map((error,index)=>(

                <li key={index}>
                  • {error}
                </li>

              ))}

            </ul>

          </div>

          <div className="mt-7">

            <div className="flex items-center gap-2 mb-3">

              <ShieldCheck
                size={18}
                className="text-blue-400"
              />

              <h3 className="font-bold">
                Consejos
              </h3>

            </div>

            <ul className="space-y-2 text-zinc-400">

              {currentExercise.tips.map((tip,index)=>(

                <li key={index}>
                  • {tip}
                </li>

              ))}

            </ul>

          </div>

          <button
            onClick={() => setShowModal(true)}
            className="w-full mt-8 bg-zinc-800 rounded-2xl py-4 font-bold flex justify-center items-center gap-2 hover:bg-zinc-700 transition"
          >

            <Repeat size={20}/>

            Cambiar ejercicio

          </button>

          <button
            onClick={() => setPage("workout")}
            className="w-full mt-4 bg-green-500 rounded-2xl py-4 font-bold flex justify-center items-center gap-2 hover:bg-green-600 transition"
          >

            <Play size={20}/>

            Empezar entrenamiento

          </button>
                    {showModal && (

            <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-6 z-50">

              <div className="bg-zinc-900 rounded-3xl p-6 w-full max-w-sm">

                <h2 className="text-2xl font-bold mb-5">
                  Cambiar ejercicio
                </h2>

                {currentExercise.alternatives.map((id) => (

                  <button
                    key={id}
                    onClick={() => {

                      setCurrentExercise(exercises[id]);
                      setShowModal(false);

                    }}
                    className="w-full bg-zinc-800 rounded-2xl p-4 mb-3 text-left hover:bg-zinc-700 transition"
                  >

                    <p className="font-bold">
                      {exercises[id].name}
                    </p>

                    <p className="text-zinc-400 text-sm mt-1">
                      {exercises[id].primaryMuscle}
                    </p>

                  </button>

                ))}

                <button
                  onClick={() => setShowModal(false)}
                  className="w-full bg-red-500 rounded-2xl py-4 font-bold mt-2 hover:bg-red-600 transition"
                >
                  Cancelar
                </button>

              </div>

            </div>

          )}

        </div>

      </div>

    </div>

  );

}