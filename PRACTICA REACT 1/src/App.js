import React, { lazy, Suspense, useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
// import About from "./components/About";
import Contact from "./components/Contact";
import Error from "./Error";
import RestaurantMenu from "./components/RestaurantMenu";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom"; // Removed unused 'Route' import
import useOnlineStatus from "./utils/useOnlineStatus";
import OfflineGame from "./components/OfflineGame";

// import Grocery from "./components/Grocery";
import UserContext from "../utils/UserContext";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";

// Lazy load components
const Grocery = lazy(() => import("./components/Grocery"));
const About = lazy(() => import("./components/About"));

const AppLayout = () => {
  const [userName, setUserName] = useState(null); // Initialize with null

  //authentication
  useEffect(() => {
    //make an api call and send username and password
    // Simulating API call
    const data = {
      name: "TANISH TANDON",
    };
    setUserName(data.name);
  }, []); // Empty dependency array runs this effect only once

  return (
    // 1. Redux Provider should be the outermost wrapper
    <Provider store={appStore}>
      {/* 2. UserContext Provider goes inside Redux Provider */}
      {/* Any component can now access both Redux store and UserContext */}
      <UserContext.Provider value={{ loggedInUser: userName, setUserName }}>
        <div className="app">
          <Header />
          {/* The Outlet renders the active child route (Body, About, Contact, etc.) */}
          <Outlet />
        </div>
      </UserContext.Provider>
    </Provider>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      // 3. Removed duplicate "/" route
      {
        path: "/about",
        element: (
          <Suspense fallback={<h1>Loading.....</h1>}>
            <About />
          </Suspense>
        ),
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/Grocery",
        element: (
          <Suspense fallback={<h1>Loading....</h1>}>
            {" "}
            <Grocery />{" "}
          </Suspense>
        ),
      },
      {
        path: "/restaurants/:resId",
        element: <RestaurantMenu />,
      },
      {
        path: "/offlinegame",
        element: <OfflineGame />,
      },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));

// This component checks online status and renders the correct view
const MainApp = () => {
  const onlineStatus = useOnlineStatus();

  return (
    <>
      {/* If online, show the app. If offline, show the game. */}
      {onlineStatus ? <RouterProvider router={appRouter} /> : <OfflineGame />}
    </>
  );
};

// Render the main app
root.render(<MainApp />);

// 4. Removed stray <Route ... /> tag that was here