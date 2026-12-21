import { Link } from "react-router-dom";
import {Dumbbell} from "lucide-react";

export default function Navbar(){
  return (
    <header>
      <div>
        <Link to="/">
         <Dumbbell/>
         <span>GymAI</span>
        </Link>
      </div>
    </header>
  )
}