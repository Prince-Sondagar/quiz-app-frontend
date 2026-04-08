import { Outlet } from "react-router";
import AdminDashboard from "../components/admin/AdminDashboard";

const Admin = () => {
    return (
        <>
            <AdminDashboard />
            <Outlet />
        </>
    );
};

export default Admin;