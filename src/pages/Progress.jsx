import {
  ArrowLeft,
  Trophy,
  Flame,
  Dumbbell,
} from "lucide-react";

export default function Progress({ setPage }) {

  const workouts =
    Number(localStorage.getItem("workouts")) || 0;

  const streak =
    Number(localStorage.getItem("streak")) || 0;

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">

      <div className="max-w-md mx-auto">

        <button
          onClick={() => setPage("home")}
          className="mb-6 text-zinc-400"
        >
          <ArrowLeft size={28}/>
        </button>


        <h1 className="text-4xl font-black">
          Progreso 📈
        </h1>

        <p className="text-zinc-500 mt-2">
          Tu evolución en GymTrack
        </p>


        <div className="grid grid-cols-2 gap-4 mt-8">


          <div className="bg-zinc-900 rounded-3xl p-6">

            <Flame className="text-green-400"/>

            <h2 className="text-4xl font-black mt-3">
              {streak}
            </h2>

            <p className="text-zinc-500">
              días de racha
            </p>

          </div>


          <div className="bg-zinc-900 rounded-3xl p-6">

            <Trophy className="text-green-400"/>

            <h2 className="text-4xl font-black mt-3">
              {workouts}
            </h2>

            <p className="text-zinc-500">
              entrenos
            </p>

          </div>


        </div>


        <div className="bg-zinc-900 rounded-3xl p-6 mt-6">

          <Dumbbell className="text-green-400"/>

          <h2 className="text-xl font-bold mt-4">
            Próximamente
          </h2>

          <p className="text-zinc-400 mt-2">
            Peso, récords personales y calendario.
          </p>

        </div>


      </div>

    </div>
  );
}