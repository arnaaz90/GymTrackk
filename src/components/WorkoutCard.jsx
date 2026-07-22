export default function WorkoutCard({ workout, setPage }) {
  return (
    <div className="bg-zinc-900 rounded-3xl p-6 mt-8 shadow-xl">
      <p className="text-zinc-400 text-sm">
        Entrenamiento de hoy
      </p>

      <h2 className="text-3xl font-bold mt-2">
        {workout.name}
      </h2>

      <p className="text-zinc-400 mt-2">
        {workout.exercises.length} ejercicios
      </p>

      <button
  onClick={() => setPage("workout")}
  className="w-full mt-6 bg-green-500 hover:bg-green-400 transition rounded-2xl py-4 text-xl font-semibold"
>
  Empezar entrenamiento
</button>
    </div>
  );
}