import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./pages/login";
import AppLayput from "./layout/appLayout";
import Signup from "./pages/signup";
import Post from "./pages/post";
import Posts from "./pages/posts";
import Home from "./pages/home";
import Auth from "./pages/auth";
import ProtectPage from "./components/protected";

function App() {
  const router = createBrowserRouter([
    {
      element: <AppLayput />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/auth",
          element: <Auth />,
          children: [
            {
              path: "login",
              element: <Login />,
            },
            {
              path: "signup",
              element: <Signup />,
            },
          ],
        },

        {
          path: "/posts",
          element: (
            <ProtectPage>
              <Posts />
            </ProtectPage>
          ),
        },
        {
          path: "/post/:id",
          element: <Post />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
}

export default App;
