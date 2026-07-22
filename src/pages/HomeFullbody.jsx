import customWorkouts from "../data/customWorkouts";

export default function HomeFullbody({ setPage }) {

  const workout = customWorkouts.homeFullbody;

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">

      <div className="max-w-md mx-auto">

        <h1 className="text-3xl font-black">
          {workout.name}
        </h1>

        <p className="text-zinc-400 mt-2">
          Entrenamiento en casa
        </p>


        <div className="bg-zinc-900 rounded-3xl p-6 mt-6">

          {workout.exercises.map((exercise, index) => (

            <div key={index} className="mb-5">

              <h2 className="text-xl font-bold">
                {exercise.name}
              </h2>

              <p className="text-zinc-400">
                {exercise.sets} series · {exercise.reps}
              </p>

            </div>

          ))}

        </div>


        <button
          onClick={() => setPage("home")}
          className="w-full mt-6 bg-green-500 rounded-2xl py-4 font-bold"
        >
          Terminar entrenamiento
        </button>

      </div>

    </div>
  );
}