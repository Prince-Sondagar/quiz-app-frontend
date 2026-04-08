import { Navigate } from "react-router";
import { getStore } from "../../services";
import type { IUser } from "../../types/common";
import type { JSX } from "react";
import Layout from "../../Layout";


const ProtectedRoutes = ({ children }: { children?: JSX.Element }) => {
    const loggedInUser: IUser | null = getStore('loggedInUser') || null;

    console.log("loggedInUser ===>", loggedInUser)

    if (!loggedInUser) {
        return <Navigate to="/signin" />
    }

    return (
        <Layout>
            {children}
        </Layout>
    )
}
export default ProtectedRoutes;



