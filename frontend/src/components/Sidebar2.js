import React, { useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import AppBar from "@material-ui/core/AppBar";
import Toolbar from "@material-ui/core/Toolbar";
import Typography from "@material-ui/core/Typography";
import IconButton from "@material-ui/core/IconButton";
import MenuIcon from "@material-ui/icons/Menu";
import AccountCircle from "@material-ui/icons/AccountCircle";
import MenuItem from "@material-ui/core/MenuItem";
import Menu from "@material-ui/core/Menu";
import "./Side.css"; // Your CSS file for sidebar styling

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
  },
  menuButton: {
    marginRight: theme.spacing(2),
  },
  title: {
    flexGrow: 1,
  },
}));

const Sidebar = () => {
  const classes = useStyles();
  const [anchorEl, setAnchorEl] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const open = Boolean(anchorEl);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className={classes.root}>
      {/* Top App Bar */}
      <AppBar position="static">
        <Toolbar>
          <IconButton edge="start" className={classes.menuButton} color="inherit" onClick={toggleSidebar}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" className={classes.title}>
            BookMyShow
          </Typography>
          <IconButton color="inherit" onClick={handleMenu}>
            <AccountCircle />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            anchorOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
          >
            <MenuItem onClick={handleClose}>Profile</MenuItem>
            <MenuItem onClick={handleClose}>My account</MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Sidebar Toggle */}
      {sidebarOpen && (
        <div className="container">
          <div className="header">Hey!</div>
          <div className="profile">
            <img src="./logo192.png" alt="Profile" />
            <a href="#">Edit Profile</a>
          </div>
          <div className="menu-item highlight">
            <strong>Get tickets on Whatsapp/SMS!</strong>
            <span>Add your Mobile Number</span>
          </div>
          <div className="menu-item"><strong>Notifications</strong></div>
          <div className="menu-item"><strong>Your Orders</strong><span>View all your bookings & purchases</span></div>
          <div className="menu-item"><strong>Stream Library</strong><span>Rented & Purchased Movies</span></div>
          <div className="menu-item"><strong>Play Credit Card</strong><span>View your Play Credit Card details and offers</span></div>
          <div className="menu-item"><strong>Help & Support</strong><span>View commonly asked queries and Chat</span></div>
          <div className="menu-item"><strong>Accounts & Settings</strong><span>Location, Payments, Permissions & More</span></div>
          <div className="menu-item"><strong>Rewards</strong><span>View your rewards & unlock new ones</span></div>
          <div className="menu-item"><strong>BookAChange</strong></div>
          <div className="signout">Sign out</div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
