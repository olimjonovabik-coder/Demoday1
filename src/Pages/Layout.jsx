  import React from 'react'
  import { Outlet } from 'react-router-dom'
  import Sidebar from '../Components/Navbar'

  const Layout = () => {
    return (
      <div className='flex'>
        <Sidebar/>
        <Outlet/>
      </div>
    )
  }

  export default Layout

// import React from "react";
// import { Outlet } from "react-router-dom";
// import Sidebar from "../Components/Navbar";

// const Layout = () => {
//   return (
//     <div className="flex min-h-screen">

//       {/* Sidebar */}
//       <Sidebar />

//       {/* Page Content */}
//       <main className="flex-1 p-4 lg:p-8">
//         <Outlet />
//       </main>

//     </div>
//   );
// };

// export default Layout;