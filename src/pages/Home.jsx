import StatCard from "../components/StatCard";
import PageHeader from "../components/PageHeader";
import routine from "../data/routine";
import {
  Dumbbell,
  Flame,
  Trophy,
  Target,
  Calendar,
} from "lucide-react";

export default function Home() {

  const days = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];

  const todayIndex = new Date().getDay();
  const today = days[todayIndex];

  const workout = routine[today] || routine.monday;

  const tomorrow =
    days[(todayIndex + 1) % 7];

  const tomorrowWorkout =
    routine[tomorrow] || routine.monday;

  const totalSets = workout.exercises.reduce(
    (total, ex) => total + ex.sets,
    0
  );

  const streak =
    Number(localStorage.getItem("streak")) || 0;

  const workouts =
    Number(localStorage.getItem("workouts")) || 0;

  const todayDate =
    new Date().toDateString();

  const trainedToday =
    localStorage.getItem("lastWorkout") === todayDate;

  const hour =
    new Date().getHours();

  let greeting = "Buenas noches";

  if (hour < 12) greeting = "Buenos días";
  else if (hour < 20) greeting = "Buenas tardes";

  return (
    <div className="px-6 py-8">

      <div className="max-w-md mx-auto">

        <PageHeader
          title="Arnaaz 💪"
          subtitle={greeting}
          icon={<Dumbbell size={30} />}
        />

        <div className="mt-8 bg-gradient-to-br from-green-500 to-green-700 rounded-[32px] p-7 shadow-xl">

          <div className="flex items-center gap-2 opacity-90">

            <Dumbbell size={18} />

            <p className="text-sm font-semibold uppercase">
              Hoy toca
            </p>

          </div>

          <h2 className="text-3xl font-black mt-4">
            {workout.name}
          </h2>

          <div className="mt-6 space-y-3">

            <div className="flex items-center gap-3">
              <Dumbbell size={18} />
              <span>
                {workout.exercises.length} ejercicios
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Target size={18} />
              <span>
                {totalSets} series
              </span>
            </div>

          </div>

          <div className="mt-8 pt-5 border-t border-white/20">

            <p className="text-lg font-semibold">

              {trainedToday
                ? "✅ Ya has entrenado hoy"
                : "💪 Aún no has entrenado hoy"}

            </p>

          </div>

        </div>

        <div className="grid grid-cols-2 gap-4 mt-6">

          <StatCard
            icon={<Flame size={18} />}
            title="Racha"
            value={streak}
            subtitle="días"
          />

          <StatCard
            icon={<Trophy size={18} />}
            title="Entrenos"
            value={workouts}
            subtitle="completados"
          />

        </div>

        <div className="bg-zinc-900 rounded-3xl p-6 mt-6">

          <div className="flex items-center gap-2">

            <Calendar
              size={20}
              className="text-green-500"
            />

            <h3 className="font-bold text-xl">
              Mañana
            </h3>

          </div>

          <p className="text-zinc-400 mt-3">
            {tomorrowWorkout.name}
          </p>

        </div>

        <div className="bg-zinc-900 rounded-3xl p-6 mt-6">

          <div className="flex items-center gap-2">

            <Target
              size={20}
              className="text-green-500"
            />

            <h3 className="font-bold text-xl">
              Objetivo
            </h3>

          </div>

          <p className="text-zinc-400 mt-3">
            Perder grasa y ganar músculo.
          </p>

        </div>

      </div>

    </div>
  );

}