import PageHeader from "../components/PageHeader";
import routine from "../data/routine";
import exercises from "../data/exercises";

import {
  ArrowLeft,
  Dumbbell,
  Image,
  BookOpen,
  TriangleAlert,
  Repeat,
  Play,
  Wrench
} from "lucide-react";


export default function RoutineViewer({ day, routineId, setPage }) {


  const workout = routine[routineId];


  if (!workout) {

    return (
      <div className="p-6 text-white">
        Rutina no encontrada
      </div>
    );

  }



  return (

    <div className="min-h-screen bg-zinc-950 text-white p-6">


      <div className="max-w-md mx-auto">



        <button

          onClick={() => setPage("trainings")}

          className="flex items-center gap-2 text-zinc-400 hover:text-white transition mb-6"

        >

          <ArrowLeft size={18}/>

          Volver

        </button>





        <PageHeader

          title={day}

          subtitle={workout.name}

          icon={<Dumbbell size={30}/>}

        />





        {workout.exercises.map((item,index)=>{


          const exercise = exercises[item.id];



          if(!exercise) return null;



          return (


            <div

              key={index}

              className="bg-zinc-900 rounded-3xl p-6 mt-6"

            >



              <h2 className="text-2xl font-bold">

                {exercise.name}

              </h2>



              <p className="text-green-400 mt-2">

                {exercise.primaryMuscle}

              </p>





              <p className="text-zinc-400 mt-2">

                {item.sets} series · {item.reps} reps

              </p>





              <div className="mt-6 h-52 rounded-2xl bg-zinc-800 flex flex-col items-center justify-center">


                <Image size={42} className="text-zinc-500"/>


                <p className="text-zinc-500 mt-3">

                  {exercise.image}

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

                  {exercise.explanation}

                </p>


              </div>







              <div className="mt-6">


                <div className="flex items-center gap-2 mb-2">


                  <TriangleAlert size={18} className="text-yellow-500"/>


                  <h3 className="font-bold">
                    Errores comunes
                  </h3>


                </div>




                <ul className="text-zinc-400 space-y-2">


                  {exercise.mistakes.map((error,i)=>(

                    <li key={i}>
                      • {error}
                    </li>

                  ))}


                </ul>


              </div>






              <div className="mt-6">


                <div className="flex items-center gap-2 mb-2">


                  <Wrench size={18} className="text-blue-400"/>


                  <h3 className="font-bold">
                    Consejos
                  </h3>


                </div>




                <ul className="text-zinc-400 space-y-2">


                  {exercise.tips.map((tip,i)=>(

                    <li key={i}>
                      • {tip}
                    </li>

                  ))}


                </ul>


              </div>



            </div>


          );


        })}






        <button

          onClick={() => setPage("workout")}

          className="w-full mt-8 bg-green-500 rounded-2xl py-4 font-bold flex justify-center items-center gap-2 hover:bg-green-600 transition"

        >

          <Play size={20}/>

          Empezar entrenamiento

        </button>



      </div>


    </div>

  );

}