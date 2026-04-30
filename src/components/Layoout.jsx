import { Outlet } from "react-router-dom";
import Navbar from "./layouts/Navbar";
export default function Layout(){
    return (<>
        <Navbar />
        <Outlet />
    </>
    )
}