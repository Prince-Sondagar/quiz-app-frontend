import { Navigate } from "react-router";
import { getStore } from "../../services";
import type { IUser } from "../../types/common";
import type { JSX } from "react";
import Layout from "../../Layout";

const UnProtectedRoutes = ({ children }: { children?: JSX.Element }) => {
    const loggedInUser: IUser | null = getStore('loggedInUser') || null;

    if (loggedInUser) {
        return <Navigate to="/quiz" />
    }

    return (
        <Layout>
            {children}
        </Layout>
    )
}
export default UnProtectedRoutes;