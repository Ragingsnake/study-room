import { onAuthStateChanged } from "firebase/auth";
import { useUserStore } from "../components/dblibs/userStore";
import { auth } from "../components/dblibs/firebase-config";
import React, {useEffect} from 'react';
import { Navigate } from "react-router-dom";

export const PrivRoutes = (props) => {
    const {currentUser, isLoading, fetchUserInfo, resetUserInfo} = useUserStore();
  
    useEffect( ()=>{
      const unSub = onAuthStateChanged(auth, (user)=> {
        if (!user)
        {
          resetUserInfo();
          return;
        }
        fetchUserInfo(user.uid);
      });
  
      return () => {
          if (typeof unSub === 'function') {
            unSub();
          }
      }
    },[fetchUserInfo, resetUserInfo]);
  
    if (isLoading) return <div>Checking session...</div>;
  
    return (
      (currentUser
      ? props.targetComponent
      : <Navigate to="/login" replace={true} />
      )
    )
  }
  