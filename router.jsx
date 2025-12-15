import { createBrowserRouter } from "react-router";
import MainLayouts from "./src/layouts/MainLayouts";
import Home from "./src/pages/Home";
import Uabout from "./src/pages/Uabout";
import Uskills from "./src/pages/Uskills";
import Uprojects from "./src/pages/Uprojects";
import Uexperiences from "./src/pages/Uexperiences";
import Ucontact from "./src/pages/Ucontact";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayouts/>,
    children:[
        {
            path:"/",
            element:<Home/>
        },
        {
            path:"/about",
            element:<Uabout/>
        },
        {
            path:"/skills",
            element:<Uskills/>
        },
        {
            path:"/projects",
            element:<Uprojects/>
        },
        {
            path:"/experience",
            element:<Uexperiences/>
        },
        {
            path:"/contact",
            element:<Ucontact/>
        },
    ]
  },
]);

export default router
