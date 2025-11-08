import React from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseAuth/firebase.init';
import { AuthContext } from './AuthContext';

const AuthProvider = ({ children }) => {


    //create new user with email and password
    const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password)

    }

    const signinUser = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)
    }


    const userInfo = {

        signinUser,
        createUser,
        hello: "world"
    }
    return (
        <AuthContext.Provider value={{ userInfo }}>{children}</AuthContext.Provider>
    );
};

export default AuthProvider;