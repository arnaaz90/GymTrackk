import {
  House,
  Dumbbell,
  ChartColumn,
  User
} from "lucide-react";


export default function BottomNav({ setPage, page }) {

  return (

    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-md z-50">

      <div className="bg-zinc-900 rounded-3xl px-6 py-4 flex justify-around shadow-2xl border border-zinc-800">


        <button
          onClick={() => setPage("home")}
          className={page === "home" ? "text-green-400" : "text-zinc-500"}
        >
          <House size={24}/>
        </button>


        <button
          onClick={() => setPage("trainings")}
          className={page === "trainings" ? "text-green-400" : "text-zinc-500"}
        >
          <Dumbbell size={24}/>
        </button>


        <button
          className="text-zinc-500"
        >
          <ChartColumn size={24}/>
        </button>


        <button
          className="text-zinc-500"
        >
          <User size={24}/>
        </button>


      </div>

    </div>

  );
}