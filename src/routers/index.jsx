import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout.jsx";

import Homepage from "../pages/index.jsx";
import About from "../pages/About.jsx";
import Blogs from "../pages/blogs";
import SingleBlog from "../pages/blogs/_id.jsx";
import ErrorPages from "../pages/ErrorPages.jsx";

import { blog, blogById } from "../apis/louders.jsx";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        errorElement: <ErrorPages />,
        children: [
            {
                path: "/",
                element: <Homepage />
            },
            {
                path: "/about",
                element: <About />
            },
            {
                path: "/blogs",
                element: <Blogs />,
                loader: blog
            },
            {
                path: "/blogs/:id",
                element: <SingleBlog />,
                loader: blogById
            }
        ]
    }
]);