// import React from 'react';
// import { Bell, HelpCircle, CreditCard, Gift, BookOpen } from 'lucide-react';

// const Sidebar = () => {
//   return (
//     <div className="w-full max-w-sm mx-auto p-4 bg-white shadow rounded-xl">
//       <h2 className="text-xl font-bold mb-4">Hey!</h2>

//       <div className="bg-pink-100 p-3 rounded-lg flex justify-between items-center mb-4">
//         <div>
//           <p className="text-sm font-medium text-pink-800">Unlock special offers & great benefits</p>
//         </div>
//         <button className="text-pink-600 border border-pink-600 px-3 py-1 rounded-md text-sm hover:bg-pink-50">Login / Register</button>
//       </div>

//       <ul className="space-y-3">
//         <li className="flex items-center justify-between text-gray-800 font-medium">
//           <div className="flex items-center gap-2">
//             <Bell size={18} />
//             Notifications
//           </div>
//         </li>

//         <li className="flex items-center justify-between text-gray-400 cursor-not-allowed">
//           <div className="flex items-center gap-2">
//             📦
//             <span>Your Orders</span>
//           </div>
//         </li>

//         <li className="flex items-center justify-between text-gray-400 cursor-not-allowed">
//           <div className="flex items-center gap-2">
//             🎬
//             <span>Stream Library</span>
//           </div>
//         </li>

//         <li className="flex items-center justify-between text-gray-800 hover:text-black cursor-pointer">
//           <div className="flex items-center gap-2">
//             <CreditCard size={18} />
//             <span>Play Credit Card</span>
//           </div>
//           <span className="text-xs bg-green-200 text-green-800 px-1 rounded">NEW</span>
//         </li>

//         <li className="flex items-center justify-between text-gray-800 hover:text-black cursor-pointer">
//           <div className="flex items-center gap-2">
//             <HelpCircle size={18} />
//             Help & Support
//           </div>
//         </li>

//         <li className="flex items-center justify-between text-gray-400 cursor-not-allowed">
//           <div className="flex items-center gap-2">
//             ⚙️
//             <span>Accounts & Settings</span>
//           </div>
//         </li>

//         <li className="flex items-center justify-between text-gray-800 hover:text-black cursor-pointer">
//           <div className="flex items-center gap-2">
//             <Gift size={18} />
//             Rewards
//           </div>
//         </li>

//         <li className="flex items-center justify-between text-gray-800 hover:text-black cursor-pointer">
//           <div className="flex items-center gap-2">
//             <BookOpen size={18} />
//             BookAChange
//           </div>
//         </li>
//       </ul>
//     </div>
//   );
// };

// export default Sidebar;


// import React from "react";
// import "./Side.css"; 
// import {
//     AppBar, Toolbar, Container, Typography, Table, TableHead, TableRow,
//     TableCell, TableBody, Paper, TableContainer, Button, Box
//   } from '@mui/material';// External CSS file

// const Sidebar = () => {
//   return (
    
// const useStyles = makeStyles((theme) => ({
//   root: {
//     flexGrow: 1,
//   },
//   menuButton: {
//     marginRight: theme.spacing(2),
//   },
// }));

// export default function DenseAppBar() {
//   const classes = useStyles();

//   return (
//     <div className={classes.root}>
//       <AppBar position="static">
//         <Toolbar variant="dense">
//           <IconButton edge="start" className={classes.menuButton} color="inherit" aria-label="menu">
//             <MenuIcon />
//           </IconButton>
//           <Typography variant="h6" color="inherit">
//             Photos
//           </Typography>
//         </Toolbar>
//       </AppBar>
//     </div>
//   );
// }


//     <div className="container">
//       <div className="header">Hey!</div>
//       <div className="profile">
//         <img src="./logo192.png" alt="Profile" />
//         <a href="#">Edit Profile</a>
//       </div>
//       <div className="menu-item highlight">
//         <strong>Get tickets on Whatsapp/SMS!</strong>
//         <span>Add your Mobile Number</span>
//       </div>
//       <div className="menu-item">
//         <strong>Notifications</strong>
//       </div>
//       <div className="menu-item">
//         <strong>Your Orders</strong>
//         <span>View all your bookings & purchases</span>
//       </div>
//       <div className="menu-item">
//         <strong>Stream Library</strong>
//         <span>Rented & Purchased Movies</span>
//       </div>
//       <div className="menu-item">
//         <strong>Play Credit Card</strong>
//         <span>View your Play Credit Card details and offers</span>
//       </div>
//       <div className="menu-item">
//         <strong>Help & Support</strong>
//         <span>View commonly asked queries and Chat</span>
//       </div>
//       <div className="menu-item">
//         <strong>Accounts & Settings</strong>
//         <span>Location, Payments, Permissions & More</span>
//       </div>
//       <div className="menu-item">
//         <strong>Rewards</strong>
//         <span>View your rewards & unlock new ones</span>
//       </div>
//       <div className="menu-item">
//         <strong>BookAChange</strong>
//       </div>
//       <div className="signout">Sign out</div>
//     </div>
//   );
// };

// export default Sidebar;


// import React from "react";

// const Sidebar = () => {
//   return (
//     <div className="container">
//       <div className="header">Hey!</div>
    //   <div className="profile">
    //     <img src="./logo192.png" alt="Profile" />
    //     <a href="#">Edit Profile</a>
    //   </div>
//       <div className="menu-item highlight">
//         <strong>Get tickets on Whatsapp/SMS!</strong>
//         <span>Add your Mobile Number</span>
//       </div>
//       <div className="menu-item">
//         <strong>Notifications</strong>
//       </div>
//       <div className="menu-item">
//         <strong>Your Orders</strong>
//         <span>View all your bookings & purchases</span>
//       </div>
//       <div className="menu-item">
//         <strong>Stream Library</strong>
//         <span>Rented & Purchased Movies</span>
//       </div>
//       <div className="menu-item">
//         <strong>Play Credit Card</strong>
//         <span>View your Play Credit Card details and offers</span>
//       </div>
//       <div className="menu-item">
//         <strong>Help & Support</strong>
//         <span>View commonly asked queries and Chat</span>
//       </div>
//       <div className="menu-item">
//         <strong>Accounts & Settings</strong>
//         <span>Location, Payments, Permissions & More</span>
//       </div>
//       <div className="menu-item">
//         <strong>Rewards</strong>
//         <span>View your rewards & unlock new ones</span>
//       </div>
//       <div className="menu-item">
//         <strong>BookAChange</strong>
//       </div>
//       <div className="signout">Sign out</div>
//     </div>
//   );
// };

// export default Sidebar;


// import React from "react";
// import "./Side.css"; // External CSS file

// const Sidebar = () => {
//   return (
//     <div className="container">
//       <div className="header">HEY!</div>
//       <div className="profile">
//         <img src="../gift.png" alt="Profile" />
//       </div>

//       <div className="offer-text">
//       <span>Unlock special offers &<br />great benefits</span>
//       </div>
//       <button className="login-btn">Login / Register</button>
      
//       <div className="menu-item highlight">
//         <strong>Get tickets on Whatsapp/SMS!</strong>
//         <span>Add your Mobile Number</span>
//       </div>
//       <div className="menu-item">
//         <strong>Notifications</strong>
//       </div>
//       <div className="menu-item">
//         <strong>Your Orders</strong>
//         <span>View all your bookings & purchases</span>
//       </div>
      
//       <div className="menu-item">
//         <strong>Help & Support</strong>
//         <span>View commonly asked queries and Chat</span>
//       </div>
//       <div className="menu-item">
//         <strong>Accounts & Settings</strong>
//         <span>Location, Payments, Permissions & More</span>
//       </div>
    
    
//       <div className="signout">Sign out</div>
//     </div>
//   );
// };

// export default Sidebar;

// import React from "react";
// import "./Side.css"; // External CSS file

// const Sidebar = () => {
//   return (
//     <div className="container">
//       <div className="top-banner">
//         <div className="gift-icon">
//           <img src="D:\react-project\frontend\public\gift.png" alt="Gift" />
// //         </div>
//         <div className="offer-text">
//           <span>Unlock special offers &<br />great benefits</span>
//         </div>
//         <button className="login-btn">Login / Register</button>
//       </div>

//       <div className="menu-item">
//         <strong>Notifications</strong>
//       </div>

//       <div className="menu-item disabled">
//         <strong>Your Orders</strong>
//         <span>View all your bookings & purchases</span>
//       </div>

//       <div className="menu-item disabled">
//         <strong>Stream Library</strong>
//         <span>Rented & Purchased Movies</span>
//       </div>

//       <div className="menu-item">
//         <strong>Play Credit Card</strong>
//         <span>View your Play Credit Card details and offers</span>
//       </div>

//       <div className="menu-item">
//         <strong>Help & Support</strong>
//         <span>View commonly asked queries and Chat</span>
//       </div>

//       <div className="menu-item disabled">
//         <strong>Accounts & Settings</strong>
//         <span>Location, Payments, Permissions & More</span>
//       </div>

//       <div className="menu-item">
//         <strong>Rewards</strong>
//         <span>View your rewards & unlock new ones</span>
//       </div>

//       <div className="menu-item">
//         <strong>BookAChange</strong>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;


import React from "react";
import "./Side.css"; // External CSS file

const Sidebar = () => {
  return (
    <div className="container">
      <div className="header">HEY!</div>

      {/* Login/Register Section */}
      <div className="login-section">
        <div className="login-content">
          <img src="/gift.png" alt="Gift" className="gift-icon" />
          <div>
            <div className="login-text">Unlock special offers & great benefits</div>
          </div>
        </div>
        <button className="login-button">Login / Register</button>
      </div>

      <div className="menu-item highlight">
        <div className="menu-left">
          <strong>Get tickets on Whatsapp/SMS!</strong>
          <span>Add your Mobile Number</span>
        </div>
        <div className="menu-right">›</div>
      </div>

      <div className="menu-item">
        <div className="menu-left">
          <strong>Notifications</strong>
        </div>
        <div className="menu-right">›</div>
      </div>

      <div className="menu-item">
        <div className="menu-left">
          <strong>Your Orders</strong>
          <span>View all your bookings & purchases</span>
        </div>
        <div className="menu-right">›</div>
      </div>

      <div className="menu-item">
        <div className="menu-left">
          <strong>Help & Support</strong>
          <span>View commonly asked queries and Chat</span>
        </div>
        <div className="menu-right">›</div>
      </div>

      <div className="menu-item">
        <div className="menu-left">
          <strong>Accounts & Settings</strong>
          <span>Location, Payments, Permissions & More</span>
        </div>
        <div className="menu-right">›</div>
      </div>

      <div className="signout">Sign out</div>
    </div>
  );
};

export default Sidebar;

