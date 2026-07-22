import routine from "../data/routine";
import {
  Dumbbell,
  Flame,
  Trophy,
  Target,
  Play
} from "lucide-react";


export default function Home({ setPage }) {


  const days = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];


  const today = days[new Date().getDay()];

  const workout = routine[today] || routine.monday;


  const totalSets = workout.exercises.reduce(
    (total, ex)=> total + ex.sets,
    0
  );


  const completedSets =
    Number(localStorage.getItem("completedSets")) || 0;


  const progress = Math.min(
    Math.round((completedSets / totalSets) * 100),
    100
  );


  const streak =
    Number(localStorage.getItem("streak")) || 0;


  const workouts =
    Number(localStorage.getItem("workouts")) || 0;


  const todayDate = new Date().toDateString();


  const trainedToday =
    localStorage.getItem("lastWorkout") === todayDate;



  const hour = new Date().getHours();


  let greeting = "Buenas noches";


  if(hour < 12) greeting = "Buenos días";
  else if(hour < 20) greeting = "Buenas tardes";



  return (

    <div className="px-6 py-8">

      <div className="max-w-md mx-auto">


        <div className="flex justify-between items-center">


          <div>

            <p className="text-green-400 text-xs tracking-[5px] font-bold">
              GYMTRACK
            </p>


            <p className="text-zinc-500 mt-2">
              {greeting}
            </p>


            <h1 className="text-3xl font-black mt-1">
              Arnaaz 💪
            </h1>

          </div>



          <div className="bg-green-500 rounded-full p-4">

            <Dumbbell size={30}/>

          </div>


        </div>




        <div className="mt-8 bg-gradient-to-br from-green-500 to-green-700 rounded-[32px] p-7">


          <p className="text-xs uppercase opacity-80">
            Entrenamiento de hoy
          </p>


          <h2 className="text-3xl font-black mt-3">
            {workout.name}
          </h2>


          <p className="mt-2">
            {workout.exercises.length} ejercicios · {totalSets} series
          </p>



          <div className="mt-6">


            <div className="flex justify-between text-sm">
              <span>Progreso</span>
              <span>{progress}%</span>
            </div>


            <div className="h-3 bg-green-900/40 rounded-full mt-2 overflow-hidden">

              <div
                className="h-full bg-white transition-all"
                style={{
                  width:`${progress}%`
                }}
              />

            </div>


          </div>




          <button
            onClick={()=>setPage("workout")}
            disabled={trainedToday}
            className={`w-full mt-7 py-4 rounded-2xl font-bold flex justify-center items-center gap-2 ${
              trainedToday
              ? "bg-zinc-200 text-zinc-500"
              : "bg-white text-green-700"
            }`}
          >

            {trainedToday
            ?
            "✅ Ya has entrenado hoy"
            :
            <>
              <Play size={20}/>
              Empezar entrenamiento
            </>
            }


          </button>



        </div>





        <div className="grid grid-cols-2 gap-4 mt-6">


          <div className="bg-zinc-900 rounded-3xl p-5">

            <div className="flex gap-2 text-zinc-400">
              <Flame size={18}/>
              Racha
            </div>


            <p className="text-4xl font-black mt-3">
              {streak}
            </p>


            <span className="text-zinc-500">
              días
            </span>


          </div>




          <div className="bg-zinc-900 rounded-3xl p-5">


            <div className="flex gap-2 text-zinc-400">
              <Trophy size={18}/>
              Entrenos
            </div>


            <p className="text-4xl font-black mt-3">
              {workouts}
            </p>


            <span className="text-zinc-500">
              completados
            </span>


          </div>


        </div>




        <div className="bg-zinc-900 rounded-3xl p-6 mt-6">


          <h3 className="font-bold text-xl flex gap-2">
            <Target size={20}/>
            Objetivo
          </h3>


          <p className="text-zinc-400 mt-3">
            Perder grasa y ganar músculo.
          </p>


        </div>


      </div>

    </div>

  );

}