import { useState } from "react";
import freeWorkout from "../data/freeWorkout";


export default function FreeWorkout({ setPage }) {

  const [exercise, setExercise] = useState(0);
  const [series, setSeries] = useState(1);

  const current = freeWorkout.exercises[exercise];


  function nextSet(){

    if(series < current.sets){

      setSeries(series + 1);

    } else {

      if(exercise < freeWorkout.exercises.length - 1){

        setExercise(exercise + 1);
        setSeries(1);

      } else {

        alert("🎉 Entrenamiento completado");
        setPage("home");

      }

    }

  }


  return (

    <div className="min-h-screen bg-zinc-950 text-white p-6">

      <div className="max-w-md mx-auto">

        <h1 className="text-3xl font-bold">
          💪 {freeWorkout.name}
        </h1>


        <p className="text-zinc-400 mt-2">
          Ejercicio {exercise + 1} de {freeWorkout.exercises.length}
        </p>


        <div className="mt-8 bg-zinc-900 rounded-3xl p-6">


          <h2 className="text-2xl font-bold">
            {current.name}
          </h2>


          <p className="text-green-400 mt-3">
            {current.muscle}
          </p>


          <p className="text-zinc-300 mt-4">
            {current.description}
          </p>


          <div className="mt-5">

            <p>
              Serie {series} / {current.sets}
            </p>

            <p className="text-zinc-400">
              Repeticiones: {current.reps}
            </p>

          </div>


          <button
            onClick={nextSet}
            className="w-full mt-8 bg-green-500 rounded-2xl py-4 font-bold"
          >
            Completar serie
          </button>


        </div>


      </div>

    </div>

  );

}