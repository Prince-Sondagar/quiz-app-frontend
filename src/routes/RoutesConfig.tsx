
import { lazy, } from "react";
import type { RoutesType } from "@/types/route";


const Home = lazy(() => import("../pages/Home"));
const Admin = lazy(() => import("../pages/Admin"));
const Login = lazy(() => import("../pages/auth/Login"));
const Signup = lazy(() => import("../pages/auth/SignUp"));
const User = lazy(() => import("../pages/User"));
const Quiz = lazy(() => import("../pages/Quiz"));
const ManageQuestions = lazy(() => import("../components/admin/ManageQuestions "));


export const ROUTE_LIST: RoutesType[] = [
    {
        isProtected: false,
        path: '/',
        component: <Home />,
    },
    {
        isProtected: false,
        path: '/signin',
        component: <Login />,
    },
    {
        isProtected: false,
        path: '/signUp',
        component: <Signup />,
    },
    {
        isProtected: false,
        path: '/admin',
        component: <Admin />,
    },
    {
        isProtected: false,
        path: '/admin/manage-questions',
        component: <ManageQuestions />,
    },
    {
        isProtected: false,
        path: '/user',
        component: <User />,
    },
    {
        isProtected: true,
        path: '/quiz',
        component: <Quiz />,
    },
]



