import PageHeader from "../components/PageHeader";
import {
  Dumbbell,
  Play,
  Eye,
  ChevronRight,
  House,
} from "lucide-react";


export default function Trainings({ setPage }) {


  const todayWorkout = {
    id: "thursday",
    day: "Jueves",
    workout: "Espalda + Hombro",
    exercises: 7,
    sets: 24,
  };


  const gymDays = [
    {
      id: "monday",
      day: "Lunes",
      workout: "Espalda + Bíceps",
      color: "bg-green-500",
    },
    {
      id: "tuesday",
      day: "Martes",
      workout: "Pecho + Hombro + Tríceps",
      color: "bg-blue-500",
    },
    {
      id: "wednesday",
      day: "Miércoles",
      workout: "Pierna",
      color: "bg-red-500",
    },
    {
      id: "thursday",
      day: "Jueves",
      workout: "Espalda + Hombro",
      color: "bg-purple-500",
    },
    {
      id: "friday",
      day: "Viernes",
      workout: "Brazos + Pecho",
      color: "bg-orange-500",
    },
  ];


  return (

    <div className="min-h-screen bg-zinc-950 text-white p-6">

      <div className="max-w-md mx-auto">


        <PageHeader
          title="Entrenos"
          subtitle="Todo listo para entrenar"
          icon={<Dumbbell size={30} />}
        />



        <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-[32px] p-7 shadow-xl">


          <p className="text-sm uppercase opacity-80 font-semibold">
            Hoy
          </p>


          <h2 className="text-3xl font-black mt-3">
            {todayWorkout.workout}
          </h2>


          <p className="mt-5">
            💪 {todayWorkout.exercises} ejercicios
          </p>


          <p className="mt-1">
            🏋️ {todayWorkout.sets} series
          </p>



          <div className="grid grid-cols-2 gap-3 mt-7">


            <button
              onClick={() => setPage("workout")}
              className="bg-white text-green-700 rounded-2xl py-3 font-bold flex justify-center items-center gap-2"
            >
              <Play size={18}/>
              Empezar
            </button>



            <button
              onClick={() => setPage(`routine-${todayWorkout.id}`)}
              className="bg-white/20 rounded-2xl py-3 font-bold flex justify-center items-center gap-2"
            >
              <Eye size={18}/>
              Ver rutina
            </button>


          </div>


        </div>




        <h2 className="text-xl font-bold mt-8 mb-4">
          Gimnasio
        </h2>




        {gymDays.map((item)=>(


          <button

            key={item.id}

            onClick={() => setPage(`routine-${item.id}`)}

            className="w-full bg-zinc-900 rounded-3xl p-5 mb-4 hover:bg-zinc-800 transition"

          >


            <div className="flex items-center justify-between">


              <div className="flex items-center gap-4">


                <div className={`w-3 h-14 rounded-full ${item.color}`} />


                <div>


                  <h3 className="text-xl font-bold">
                    {item.day}
                  </h3>


                  <p className="text-zinc-400">
                    {item.workout}
                  </p>


                </div>


              </div>



              <ChevronRight className="text-zinc-500"/>


            </div>


          </button>


        ))}




        <h2 className="text-xl font-bold mt-8 mb-4">
          Casa
        </h2>




        <button
          className="w-full bg-zinc-900 rounded-3xl p-5 hover:bg-zinc-800 transition"
        >


          <div className="flex items-center justify-between">


            <div className="flex items-center gap-4">


              <House className="text-green-500"/>


              <div>


                <h3 className="text-xl font-bold">
                  Full Body
                </h3>


                <p className="text-zinc-400">
                  Sin material
                </p>


              </div>


            </div>


            <ChevronRight className="text-zinc-500"/>


          </div>


        </button>



      </div>

    </div>

  );

}