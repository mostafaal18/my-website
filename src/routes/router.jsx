import { createBrowserRouter } from "react-router-dom";
import App from "../App"
import AboutMe from "../pages/AboutMe";
import ContactMe from "../pages/ContactMe";
import Resume from "../pages/Resume";
import Portfolio from "../pages/Portfolio";
import MainLayout from "../mainLayout/MainLayout";
import NotFound from "../pages/NotFound";
export const router = createBrowserRouter([{
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
        {
            path: "/",
            element: <App />
        },
        {
            path: "/about-me",
            element: <AboutMe />
        },
        {
            path: "/contact-me",
            element: <ContactMe />
        },
        {
            path: "/resome",
            element: <Resume />
        },
        {
            path: "/protfolio",
            element: <Portfolio />
        },
    ]
}])