import { useState } from "react";

import Home from "./pages/Home";
import Workout from "./pages/Workout";
import FreeWorkout from "./pages/FreeWorkout";
import Trainings from "./pages/Trainings";

import BottomNav from "./components/BottomNav";


export default function App() {

  const [page, setPage] = useState("home");


  let content;


  switch(page){

    case "workout":
      content = <Workout setPage={setPage}/>;
      break;


    case "free":
      content = <FreeWorkout setPage={setPage}/>;
      break;


    case "trainings":
      content = <Trainings setPage={setPage}/>;
      break;


    default:
      content = <Home setPage={setPage}/>;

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