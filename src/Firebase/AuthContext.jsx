import React, { createContext, useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import app from './Firebase.config';

export const Auth = createContext(null);

const auth = getAuth(app);

export default function AuthContext({ children }) {
  const [user, setUser] = useState(null);

  const createUser = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const login =(email,password)=>{
    return signInWithEmailAndPassword(auth,email,password)
  }

const logOut = ()=>{
  return signOut(auth)
}


  useEffect(()=>{
 const unsub=  onAuthStateChanged(auth,(current)=>{
  setUser(current)

 })
 return()=>{
   unsub()
 }
  },[])

  const authData = {
    user,
    setUser,
    createUser,
    logOut,
    login
  };

  return (
    <Auth.Provider value={authData}>
      {children}
    </Auth.Provider>
  );
}
