import PageHeader from "../components/PageHeader";
import routine from "../data/routine";

import {
  ArrowLeft,
  Dumbbell,
  Image,
  BookOpen,
  TriangleAlert,
  Wrench,
} from "lucide-react";


export default function RoutineViewer({ day, setPage }) {


  const days = {
    "Lunes": "monday",
    "Martes": "tuesday",
    "Miércoles": "wednesday",
    "Jueves": "thursday",
    "Viernes": "friday",
  };


  const workout = routine[days[day]];


  if (!workout) {

    return (

      <div className="min-h-screen bg-zinc-950 text-white p-6">

        Rutina no encontrada

      </div>

    );

  }



  return (

    <div className="min-h-screen bg-zinc-950 text-white p-6">


      <div className="max-w-md mx-auto">


        <button
          onClick={() => setPage("trainings")}
          className="flex items-center gap-2 text-zinc-400 hover:text-white mb-6"
        >

          <ArrowLeft size={18}/>

          Volver

        </button>



        <PageHeader
          title={workout.name}
          subtitle="Rutina del día"
          icon={<Dumbbell size={30}/>}
        />



        <div className="mt-8 space-y-5">



          {workout.exercises.map((exercise,index)=>(


            <div
              key={index}
              className="bg-zinc-900 rounded-3xl p-6"
            >


              <h2 className="text-2xl font-black">
                {exercise.name}
              </h2>



              <p className="text-green-400 mt-1">
                {exercise.muscle}
              </p>



              <p className="text-zinc-400 mt-2">
                {exercise.sets} series · {exercise.reps} reps
              </p>




              <div className="mt-5 h-44 rounded-2xl bg-zinc-800 flex flex-col items-center justify-center">

                <Image
                  size={42}
                  className="text-zinc-500"
                />

                <p className="text-zinc-500 mt-2">
                  Imagen del ejercicio
                </p>

              </div>





              <div className="mt-6">


                <div className="flex items-center gap-2">

                  <BookOpen
                    size={18}
                    className="text-green-500"
                  />

                  <h3 className="font-bold">
                    Técnica
                  </h3>

                </div>



                <p className="text-zinc-400 mt-2">

                  Mantén una postura correcta,
                  controla el movimiento y evita usar impulso.

                </p>


              </div>






              <div className="mt-6">


                <div className="flex items-center gap-2">

                  <TriangleAlert
                    size={18}
                    className="text-yellow-500"
                  />

                  <h3 className="font-bold">
                    Errores comunes
                  </h3>

                </div>



                <ul className="text-zinc-400 mt-2 space-y-1">

                  <li>• Usar demasiado impulso</li>

                  <li>• Perder la postura</li>

                  <li>• No controlar la bajada</li>

                </ul>


              </div>






              <div className="mt-6">


                <div className="flex items-center gap-2">

                  <Wrench
                    size={18}
                    className="text-blue-400"
                  />

                  <h3 className="font-bold">
                    Consejos
                  </h3>

                </div>



                <ul className="text-zinc-400 mt-2 space-y-1">

                  <li>• Haz el movimiento lento</li>

                  <li>• Aprieta el músculo objetivo</li>

                  <li>• Prioriza técnica antes que peso</li>

                </ul>


              </div>



            </div>


          ))}



        </div>



      </div>


    </div>

  );

}