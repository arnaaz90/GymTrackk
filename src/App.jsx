import { useState } from "react";

import Home from "./pages/Home";
import Workout from "./pages/Workout";
import FreeWorkout from "./pages/FreeWorkout";
import Trainings from "./pages/Trainings";
import RoutineViewer from "./pages/RoutineViewer";

import BottomNav from "./components/BottomNav";


export default function App() {

  const [page, setPage] = useState("home");


  let content;


  switch(page) {


    case "workout":

      content = <Workout setPage={setPage}/>;

      break;



    case "free":

      content = <FreeWorkout setPage={setPage}/>;

      break;



    case "trainings":

      content = <Trainings setPage={setPage}/>;

      break;



    case "routine-monday":

      content = (
        <RoutineViewer
          day="Lunes"
          setPage={setPage}
        />
      );

      break;



    case "routine-tuesday":

      content = (
        <RoutineViewer
          day="Martes"
          setPage={setPage}
        />
      );

      break;



    case "routine-wednesday":

      content = (
        <RoutineViewer
          day="Miércoles"
          setPage={setPage}
        />
      );

      break;



    case "routine-thursday":

      content = (
        <RoutineViewer
          day="Jueves"
          setPage={setPage}
        />
      );

      break;



    case "routine-friday":

      content = (
        <RoutineViewer
          day="Viernes"
          setPage={setPage}
        />
      );

      break;



    default:

      content = (
        <Home setPage={setPage}/>
      );

  }



  return (

    <div className="min-h-screen bg-zinc-950 text-white pb-28">


      {content}



      {page !== "workout" && page !== "free" && (

        <BottomNav
          setPage={setPage}
          page={page}
        />

      )}


    </div>

  );

}