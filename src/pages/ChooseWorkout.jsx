import { Dumbbell, House, Flame } from "lucide-react";

export default function ChooseWorkout({ setPage }) {

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">

      <div className="max-w-md mx-auto">

        <h1 className="text-3xl font-black">
          Elige entrenamiento
        </h1>

        <p className="text-zinc-500 mt-2">
          Cada esfuerzo cuenta 💪
        </p>


        <button
          onClick={() => setPage("workout")}
          className="w-full mt-8 bg-green-500 rounded-3xl p-6 text-left"
        >

          <Dumbbell size={30}/>

          <h2 className="text-2xl font-bold mt-3">
            Rutina del gym
          </h2>

          <p>
            Entrenamiento programado
          </p>

        </button>


        <button
  onClick={() => setPage("homeFullbody")}
  className="w-full mt-4 bg-zinc-900 rounded-3xl p-6 text-left"
>

          <House size={30}/>

          <h2 className="text-2xl font-bold mt-3">
            Fullbody casa
          </h2>

          <p className="text-zinc-400">
            Entrenamiento en casa
          </p>

        </button>


        <button
          className="w-full mt-4 bg-zinc-900 rounded-3xl p-6 text-left"
        >

          <Flame size={30}/>

          <h2 className="text-2xl font-bold mt-3">
            Cardio
          </h2>

          <p className="text-zinc-400">
            Próximamente
          </p>

        </button>

      </div>

    </div>
  );
}