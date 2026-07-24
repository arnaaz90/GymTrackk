import { useState, useEffect } from "react";
import routine from "../data/routine";
import { Clock, CheckCircle } from "lucide-react";

export default function Workout({ setPage }) {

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


  const [exercise, setExercise] = useState(0);
  const [series, setSeries] = useState(1);

  const [weight, setWeight] = useState("");
  const [reps, setReps] = useState("");

  const [resting, setResting] = useState(false);
  const [time, setTime] = useState(60);


  import exercises from "../data/exercises";

const currentData = exercises[workout.exercises[exercise].id];
const current = {
  ...workout.exercises[exercise],
  ...currentData,
};


  const totalSets = workout.exercises.reduce(
    (sum, ex) => sum + ex.sets,
    0
  );


  const completed =
    workout.exercises
      .slice(0, exercise)
      .reduce((sum, ex) => sum + ex.sets, 0)
    +
    (series - 1);


  const progress = Math.round(
    (completed / totalSets) * 100
  );



  useEffect(() => {

    setWeight(
      localStorage.getItem(current.name + "weight") || ""
    );

    setReps(
      localStorage.getItem(current.name + "reps") || ""
    );

  }, [exercise]);




  // DESCANSO QUE SIGUE AL SALIR DE LA APP

  useEffect(() => {

    if (!resting) return;


    const interval = setInterval(() => {

      const end =
        Number(localStorage.getItem("restEnd"));


      const remaining =
        Math.ceil((end - Date.now()) / 1000);


      if (remaining <= 0) {

        setResting(false);
        setTime(60);
        localStorage.removeItem("restEnd");

      } else {

        setTime(remaining);

      }


    },1000);


    return () => clearInterval(interval);


  }, [resting]);





  function startRest(){

    localStorage.setItem(
      "restEnd",
      Date.now() + 60000
    );

    setTime(60);
    setResting(true);

  }





  function completeSet(){


    if(resting) return;



    if(series < current.sets){

      setSeries(series + 1);

      startRest();

    }


    else if(exercise < workout.exercises.length - 1){


      setExercise(exercise + 1);

      setSeries(1);

      startRest();


    }


    else{


      const today =
        new Date().toDateString();


      localStorage.setItem(
        "lastWorkout",
        today
      );


      let workouts =
        Number(localStorage.getItem("workouts")) || 0;


      localStorage.setItem(
        "workouts",
        workouts + 1
      );


      alert("🔥 Entrenamiento completado");


      setPage("home");


    }


  }





  return (

    <div className="min-h-screen bg-zinc-950 text-white p-6">

      <div className="max-w-md mx-auto">


        <h1 className="text-3xl font-black">
          {workout.name}
        </h1>


        <p className="text-zinc-400 mt-2">
          {completed} / {totalSets} series
        </p>


        <div className="mt-4 bg-zinc-800 rounded-full h-3">

          <div
            className="bg-green-500 h-3 rounded-full"
            style={{
              width:`${progress}%`
            }}
          />

        </div>




        <div className="bg-zinc-900 rounded-3xl p-6 mt-8">


          <h2 className="text-2xl font-bold">
            {current.name}
          </h2>


          <p className="text-green-400 mt-2">
            {current.muscle}
          </p>



          <p className="mt-5">
            Serie {series}/{current.sets}
          </p>


          <p className="text-zinc-400">
            Reps objetivo: {current.reps}
          </p>




          <input
            className="w-full mt-5 bg-zinc-800 p-3 rounded-xl"
            placeholder="Peso utilizado"
            value={weight}
            onChange={(e)=>{

              setWeight(e.target.value);

              localStorage.setItem(
                current.name+"weight",
                e.target.value
              );

            }}
          />



          <input
            className="w-full mt-3 bg-zinc-800 p-3 rounded-xl"
            placeholder="Repeticiones"
            value={reps}
            onChange={(e)=>{

              setReps(e.target.value);

              localStorage.setItem(
                current.name+"reps",
                e.target.value
              );

            }}
          />





          {resting && (

            <div className="mt-6 bg-zinc-800 rounded-2xl p-5 text-center">


              <Clock className="mx-auto text-green-400"/>


              <h3 className="text-5xl font-black mt-3">
                {time}
              </h3>



              <button
                onClick={()=>{

                  setResting(false);
                  setTime(60);
                  localStorage.removeItem("restEnd");

                }}
                className="mt-4 bg-green-500 px-5 py-3 rounded-xl font-bold"
              >
                Saltar descanso
              </button>


            </div>

          )}






          <button
            onClick={completeSet}
            disabled={resting}
            className="w-full mt-6 bg-green-500 py-4 rounded-2xl font-bold disabled:opacity-40 flex justify-center gap-2"
          >

            <CheckCircle size={22}/>

            {resting
            ? "Descansando..."
            : "Completar serie"}

          </button>



        </div>


      </div>


    </div>

  );


}