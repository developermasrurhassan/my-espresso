import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'




import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainLayout from './Components/MainLayout/MainLayout.jsx';
import Home from './Home.jsx';
import AddCoffee from './AddCoffee.jsx';
import UpdateCoffee from './UpdateCoffee.jsx';
import CoffeeDetails from './CoffeeDetails.jsx';
import SignIn from './Components/auth/Signin.jsx';
import SignUp from './Components/auth/Signup.jsx';
import AuthProvider from './Components/context/AuthProvider.jsx';
import Users from './Components/Users.jsx';

const router = createBrowserRouter([

  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, loader: () => fetch('http://localhost:5000/coffees'), Component: Home },
      { path: "add-coffee", Component: AddCoffee },
      { path: "update-coffee/:id", loader: ({ params }) => fetch(`http://localhost:5000/coffees/${params.id}`), Component: UpdateCoffee },
      { path: "coffee-details/:id", loader: ({ params }) => fetch(`http://localhost:5000/coffees/${params.id}`), Component: CoffeeDetails },


    ],
  },

  {
    path: "auth/signin", Component: SignIn
  },
  {
    path: '/auth/signup', Component: SignUp
  },
  {
    path: '/users', loader: () => fetch('http://localhost:5000/users'), Component: Users
  },

]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
