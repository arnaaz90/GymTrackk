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



  if (page === "workout") {

    content = <Workout setPage={setPage} />;

  }


  else if (page === "free") {

    content = <FreeWorkout setPage={setPage} />;

  }


  else if (page === "trainings") {

    content = <Trainings setPage={setPage} />;

  }


  else if (page.startsWith("routine-")) {


    const id = page.replace("routine-", "");


    const names = {

      monday: "Lunes",
      tuesday: "Martes",
      wednesday: "Miércoles",
      thursday: "Jueves",
      friday: "Viernes",

    };


    content = (

      <RoutineViewer

        day={names[id]}

        routineId={id}

        setPage={setPage}

      />

    );


  }


  else {

    content = <Home setPage={setPage} />;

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