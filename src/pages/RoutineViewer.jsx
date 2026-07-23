import PageHeader from "../components/PageHeader";
import {
  ArrowLeft,
  Dumbbell,
  Image,
  BookOpen,
  TriangleAlert,
  Repeat,
  Play,
} from "lucide-react";

export default function RoutineViewer({ day, setPage }) {

  return (

    <div className="min-h-screen bg-zinc-950 text-white p-6">

      <div className="max-w-md mx-auto">

        <button
          onClick={() => setPage("trainings")}
          className="flex items-center gap-2 text-zinc-400 hover:text-white transition mb-6"
        >
          <ArrowLeft size={18} />
          Volver
        </button>

        <PageHeader
          title={day}
          subtitle="Rutina del día"
          icon={<Dumbbell size={30} />}
        />

        <div className="bg-zinc-900 rounded-3xl p-6 mt-6">

          <h2 className="text-2xl font-bold">
            Jalón al pecho
          </h2>

          <p className="text-green-400 mt-2">
            Espalda
          </p>

          <div className="mt-6 h-52 rounded-2xl bg-zinc-800 flex flex-col items-center justify-center">

            <Image size={42} className="text-zinc-500" />

            <p className="text-zinc-500 mt-3">
              Aquí irá la imagen
            </p>

          </div>

          <div className="mt-6">

            <div className="flex items-center gap-2 mb-2">

              <BookOpen size={18} className="text-green-500"/>

              <h3 className="font-bold">
                Técnica
              </h3>

            </div>

            <p className="text-zinc-400">
              Mantén el pecho arriba y lleva la barra
              hacia la parte superior del pecho sin
              balancear el cuerpo.
            </p>

          </div>

          <div className="mt-6">

            <div className="flex items-center gap-2 mb-2">

              <TriangleAlert
                size={18}
                className="text-yellow-500"
              />

              <h3 className="font-bold">
                Errores comunes
              </h3>

            </div>

            <p className="text-zinc-400">
              No tires con impulso ni encorves la
              espalda durante el movimiento.
            </p>

          </div>

          <button
            className="w-full mt-8 bg-zinc-800 rounded-2xl py-4 font-bold flex justify-center items-center gap-2 hover:bg-zinc-700 transition"
          >

            <Repeat size={20} />

            Cambiar ejercicio

          </button>

          <button
            onClick={() => setPage("workout")}
            className="w-full mt-4 bg-green-500 rounded-2xl py-4 font-bold flex justify-center items-center gap-2 hover:bg-green-600 transition"
          >

            <Play size={20} />

            Empezar entrenamiento

          </button>

        </div>

      </div>

    </div>

  );

}