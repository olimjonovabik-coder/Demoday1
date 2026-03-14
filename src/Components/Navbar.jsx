// import React from "react";
// import {
//   Card,
//   List,
//   ListItem,
//   ListItemPrefix,
//   ListItemSuffix,
//   Chip,
//   Accordion,
//   AccordionHeader,
//   AccordionBody,
// } from "@material-tailwind/react";

// import {
//   PresentationChartBarIcon,
//   ShoppingBagIcon,
//   UserCircleIcon,
//   Cog6ToothIcon,
//   InboxIcon,
//   PowerIcon,
//   PlusCircleIcon,
//   Bars3Icon
// } from "@heroicons/react/24/solid";

// import { ChevronRightIcon, ChevronDownIcon, XMarkIcon } from "@heroicons/react/24/outline";
// import { Link } from "react-router-dom";

// export default function Sidebar() {
//   const [open, setOpen] = React.useState(0);
//   const [sidebarOpen, setSidebarOpen] = React.useState(false);

//   const handleOpen = (value) => setOpen(open === value ? 0 : value);

//   return (
//     <>
//       {/* MOBILE TOP BAR */}
//       <div className="lg:hidden p-3 bg-black text-white flex justify-between items-center">
//         <button onClick={() => setSidebarOpen(true)}>
//           <Bars3Icon className="h-6 w-6 text-orange-400" />
//         </button>
//         <span className="font-bold">Dashboard</span>
//       </div>

//       {/* SIDEBAR */}
//       <div
//         className={`fixed lg:static top-0 left-0 h-screen z-50 transform 
//         ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
//         lg:translate-x-0 transition-transform duration-300`}
//       >
//         <Card className="h-full w-72 p-4 shadow-xl bg-gradient-to-b from-black via-gray-900 to-orange-600 text-white">

//           {/* CLOSE BUTTON MOBILE */}
//           <div className="lg:hidden flex justify-end mb-2">
//             <button onClick={() => setSidebarOpen(false)}>
//               <XMarkIcon className="h-6 w-6 text-orange-400" />
//             </button>
//           </div>

//           <List>

//             {/* DASHBOARD */}
//             <Accordion
//               open={open === 1}
//               icon={
//                 <ChevronDownIcon
//                   className={`h-4 w-4 text-orange-400 ${
//                     open === 1 ? "rotate-180" : ""
//                   }`}
//                 />
//               }
//             >
//               <ListItem className="p-0">
//                 <AccordionHeader
//                   onClick={() => handleOpen(1)}
//                   className="border-b-0 p-3 hover:bg-black/50 rounded-md cursor-pointer"
//                 >
//                   <ListItemPrefix>
//                     <PresentationChartBarIcon className="h-5 w-5 text-orange-400" />
//                   </ListItemPrefix>
//                   Dashboard
//                 </AccordionHeader>
//               </ListItem>

//               <AccordionBody className="bg-black/30 rounded-md mt-1 p-1">
//                 <List>
//                   <ListItem className="hover:text-orange-400 cursor-pointer">
//                     Analytics
//                   </ListItem>
//                   <ListItem className="hover:text-orange-400 cursor-pointer">
//                     Reporting
//                   </ListItem>
//                   <ListItem className="hover:text-orange-400 cursor-pointer">
//                     Projects
//                   </ListItem>
//                 </List>
//               </AccordionBody>
//             </Accordion>

//             {/* ECOMMERCE */}
//             <Accordion
//               open={open === 2}
//               icon={
//                 <ChevronDownIcon
//                   className={`h-4 w-4 text-orange-400 ${
//                     open === 2 ? "rotate-180" : ""
//                   }`}
//                 />
//               }
//             >
//               <ListItem className="p-0">
//                 <AccordionHeader
//                   onClick={() => handleOpen(2)}
//                   className="border-b-0 p-3 hover:bg-black/50 rounded-md cursor-pointer"
//                 >
//                   <ListItemPrefix>
//                     <ShoppingBagIcon className="h-5 w-5 text-orange-400" />
//                   </ListItemPrefix>
//                   E-Commerce
//                 </AccordionHeader>
//               </ListItem>

//               <AccordionBody className="bg-black/30 rounded-md mt-1 p-1">
//                 <List>
//                   <ListItem className="hover:text-orange-400 cursor-pointer">
//                     <ListItemPrefix>
//                       <ChevronRightIcon className="h-4 w-4 text-orange-400" />
//                     </ListItemPrefix>
//                     Orders
//                   </ListItem>

//                   <Link to="/">
//                     <ListItem className="hover:text-orange-400 cursor-pointer">
//                       <ListItemPrefix>
//                         <ChevronRightIcon className="h-4 w-4 text-orange-400" />
//                       </ListItemPrefix>
//                       Products
//                     </ListItem>
//                   </Link>

//                   <Link to="/Addproduct">
//                     <ListItem className="hover:text-orange-400 cursor-pointer">
//                       <ListItemPrefix>
//                         <PlusCircleIcon className="h-5 w-5 text-orange-400" />
//                       </ListItemPrefix>
//                       Add Product
//                     </ListItem>
//                   </Link>
//                 </List>
//               </AccordionBody>
//             </Accordion>

//             <ListItem className="hover:text-orange-400 cursor-pointer">
//               <ListItemPrefix>
//                 <InboxIcon className="h-5 w-5 text-orange-400" />
//               </ListItemPrefix>
//               Inbox
//               <ListItemSuffix>
//                 <Chip value="" size="sm" className="rounded-full bg-orange-500" />
//               </ListItemSuffix>
//             </ListItem>

//             <ListItem className="hover:text-orange-400 cursor-pointer">
//               <ListItemPrefix>
//                 <UserCircleIcon className="h-5 w-5 text-orange-400" />
//               </ListItemPrefix>
//               Profile
//             </ListItem>

//             <ListItem className="hover:text-orange-400 cursor-pointer">
//               <ListItemPrefix>
//                 <Cog6ToothIcon className="h-5 w-5 text-orange-400" />
//               </ListItemPrefix>
//               Settings
//             </ListItem>

//             <ListItem className="hover:text-orange-400 cursor-pointer">
//               <ListItemPrefix>
//                 <PowerIcon className="h-5 w-5 text-orange-400" />
//               </ListItemPrefix>
//               Log Out
//             </ListItem>

//           </List>
//         </Card>
//       </div>
//     </>
//   );
// }

import React from "react";
import {
  Card,
  List,
  ListItem,
  ListItemPrefix,
  ListItemSuffix,
  Chip,
  Accordion,
  AccordionHeader,
  AccordionBody,
} from "@material-tailwind/react";

import {
  PresentationChartBarIcon,
  ShoppingBagIcon,
  UserCircleIcon,
  Cog6ToothIcon,
  InboxIcon,
  PowerIcon,
  PlusCircleIcon,
  Bars3Icon
} from "@heroicons/react/24/solid";

import { ChevronRightIcon, ChevronDownIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";

export default function Sidebar() {
  const [open, setOpen] = React.useState(0);
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const handleOpen = (value) => setOpen(open === value ? 0 : value);

  return (
    <>
      {/* MOBILE TOP BAR */}
      <div className="lg:hidden p-4 bg-black text-white flex items-center justify-between">
        <button onClick={() => setSidebarOpen(true)}>
          <Bars3Icon className="h-6 w-6 text-orange-400" />
        </button>
        <span className="font-bold text-sm sm:text-base">Dashboard</span>
      </div>

      {/* OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`fixed lg:static top-0 left-0 h-screen z-50 transform 
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:translate-x-0 transition-transform duration-300`}
      >
        <Card className="h-full w-64 sm:w-72 p-4 shadow-xl bg-gradient-to-b from-black via-gray-900 to-orange-600 text-white overflow-y-auto">

          {/* CLOSE BUTTON MOBILE */}
          <div className="lg:hidden flex justify-end mb-2">
            <button onClick={() => setSidebarOpen(false)}>
              <XMarkIcon className="h-6 w-6 text-orange-400" />
            </button>
          </div>

          <List>

            {/* DASHBOARD */}
            <Accordion
              open={open === 1}
              icon={
                <ChevronDownIcon
                  className={`h-4 w-4 text-orange-400 ${
                    open === 1 ? "rotate-180" : ""
                  }`}
                />
              }
            >
              <ListItem className="p-0">
                <AccordionHeader
                  onClick={() => handleOpen(1)}
                  className="border-b-0 p-3 hover:bg-black/50 rounded-md cursor-pointer"
                >
                  <ListItemPrefix>
                    <PresentationChartBarIcon className="h-5 w-5 text-orange-400" />
                  </ListItemPrefix>
                  Dashboard
                </AccordionHeader>
              </ListItem>

              <AccordionBody className="bg-black/30 rounded-md mt-1 p-1">
                <List>
                  <ListItem className="hover:text-orange-400 cursor-pointer">
                    Analytics
                  </ListItem>
                  <ListItem className="hover:text-orange-400 cursor-pointer">
                    Reporting
                  </ListItem>
                  <ListItem className="hover:text-orange-400 cursor-pointer">
                    Projects
                  </ListItem>
                </List>
              </AccordionBody>
            </Accordion>

            {/* ECOMMERCE */}
            <Accordion
              open={open === 2}
              icon={
                <ChevronDownIcon
                  className={`h-4 w-4 text-orange-400 ${
                    open === 2 ? "rotate-180" : ""
                  }`}
                />
              }
            >
              <ListItem className="p-0">
                <AccordionHeader
                  onClick={() => handleOpen(2)}
                  className="border-b-0 p-3 hover:bg-black/50 rounded-md cursor-pointer"
                >
                  <ListItemPrefix>
                    <ShoppingBagIcon className="h-5 w-5 text-orange-400" />
                  </ListItemPrefix>
                  E-Commerce
                </AccordionHeader>
              </ListItem>

              <AccordionBody className="bg-black/30 rounded-md mt-1 p-1">
                <List>
                  <ListItem className="hover:text-orange-400 cursor-pointer">
                    <ListItemPrefix>
                      <ChevronRightIcon className="h-4 w-4 text-orange-400" />
                    </ListItemPrefix>
                    Orders
                  </ListItem>

                  <Link to="/">
                    <ListItem className="hover:text-orange-400 cursor-pointer">
                      <ListItemPrefix>
                        <ChevronRightIcon className="h-4 w-4 text-orange-400" />
                      </ListItemPrefix>
                      Products
                    </ListItem>
                  </Link>

                  <Link to="/Addproduct">
                    <ListItem className="hover:text-orange-400 cursor-pointer">
                      <ListItemPrefix>
                        <PlusCircleIcon className="h-5 w-5 text-orange-400" />
                      </ListItemPrefix>
                      Add Product
                    </ListItem>
                  </Link>
                </List>
              </AccordionBody>
            </Accordion>

            <ListItem className="hover:text-orange-400 cursor-pointer">
              <ListItemPrefix>
                <InboxIcon className="h-5 w-5 text-orange-400" />
              </ListItemPrefix>
              Inbox
              <ListItemSuffix>
                <Chip value="" size="sm" className="rounded-full bg-orange-500" />
              </ListItemSuffix>
            </ListItem>

            <ListItem className="hover:text-orange-400 cursor-pointer">
              <ListItemPrefix>
                <UserCircleIcon className="h-5 w-5 text-orange-400" />
              </ListItemPrefix>
              Profile
            </ListItem>

            <ListItem className="hover:text-orange-400 cursor-pointer">
              <ListItemPrefix>
                <Cog6ToothIcon className="h-5 w-5 text-orange-400" />
              </ListItemPrefix>
              Settings
            </ListItem>

            <ListItem className="hover:text-orange-400 cursor-pointer">
              <ListItemPrefix>
                <PowerIcon className="h-5 w-5 text-orange-400" />
              </ListItemPrefix>
              Log Out
            </ListItem>

          </List>
        </Card>
      </div>
    </>
  );
}