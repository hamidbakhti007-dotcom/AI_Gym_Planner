import { Navigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

export default function Profile(){
  const {user , isLoading} = useAuth();
  const plan = false;

  if(!user && !isLoading){
   return <Navigate to="/auth/sing-in"/>;
  }

  if(!plan){
   return <Navigate to="/Onboarding" replace/>;
  }

 return
   
 
}