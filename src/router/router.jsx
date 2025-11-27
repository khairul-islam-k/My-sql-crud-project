import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../Pages/Home";
import Admission from "../Pages/Admission";
import Apply from "../Pages/Apply";
import ManageAdmission from "../Pages/ManageAdmission";
import UpdateAdmission from "../Pages/UpdateAdmission";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
        {
            index: true,
            Component: Home
        },
        {
            path: 'admission',
            Component: Admission
        },
        {
            path:'apply',
            Component: Apply
        },
        {
            path: 'manage',
            Component: ManageAdmission
        },
        {
            path: 'update/:roll',
            Component: UpdateAdmission
        }
    ]
  },
]);