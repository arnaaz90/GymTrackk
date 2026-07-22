<h1>ESTOY EN ENTRENOS</h1>
import { Dumbbell } from "lucide-react";

export default function Trainings({ setPage }) {

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">

      <div className="max-w-md mx-auto">

        <h1 className="text-3xl font-bold">
          Entrenos
        </h1>

        <div className="mt-8 bg-zinc-900 rounded-3xl p-6">

          <div className="flex items-center gap-3">
            <Dumbbell size={28}/>
            <h2 className="text-xl font-bold">
              Entrenamiento libre
            </h2>
          </div>

          <p className="text-zinc-400 mt-3">
            Fullbody en casa con pesas y garrafas.
          </p>

          <button
            onClick={() => setPage("free")}
            className="w-full mt-6 bg-green-500 rounded-xl py-4 font-bold"
          >
            Empezar
          </button>

        </div>

      </div>

    </div>
  );
}