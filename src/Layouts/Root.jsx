import { Outlet } from "react-router";
import Navbar from "../Components/navbar";
const RootLayout = () =>{
    return(
<>
<Navbar />

<Outlet />
</>
    )
}
export default RootLayout;