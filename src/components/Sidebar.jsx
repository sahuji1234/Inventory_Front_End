import {
    Drawer,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import AddBoxIcon from "@mui/icons-material/AddBox";
import ListAltIcon from "@mui/icons-material/ListAlt";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const drawerWidth = 240;

function Sidebar() {

    const navigate = useNavigate();

    const { user } = useAuth();

    return (

        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                "& .MuiDrawer-paper": {
                    width: drawerWidth,
                    boxSizing: "border-box"
                }
            }}
        >

            <Toolbar />

            <List>

                {
                    user?.role === "ROLE_CREATOR" && (
                        <>
                            <ListItemButton
                                onClick={() =>
                                    navigate("/creator/dashboard")
                                }
                            >
                                <ListItemIcon>
                                    <DashboardIcon />
                                </ListItemIcon>

                                <ListItemText primary="Dashboard" />
                            </ListItemButton>

                            <ListItemButton
                                onClick={() =>
                                    navigate("/creator/create-order")
                                }
                            >
                                <ListItemIcon>
                                    <AddBoxIcon />
                                </ListItemIcon>

                                <ListItemText primary="Create Order" />
                            </ListItemButton>

                            <ListItemButton
                                onClick={() =>
                                    navigate("/creator/orders")
                                }
                            >
                                <ListItemIcon>
                                    <ListAltIcon />
                                </ListItemIcon>

                                <ListItemText primary="My Orders" />
                            </ListItemButton>
                        </>
                    )
                }

                {
                    user?.role === "ROLE_PURCHASER" && (
                        <>
                            <ListItemButton
                                onClick={() =>
                                    navigate("/purchaser/dashboard")
                                }
                            >
                                <ListItemIcon>
                                    <DashboardIcon />
                                </ListItemIcon>

                                <ListItemText primary="Dashboard" />
                            </ListItemButton>

                            <ListItemButton
                                onClick={() =>
                                    navigate("/purchaser/orders")
                                }
                            >
                                <ListItemIcon>
                                    <ListAltIcon />
                                </ListItemIcon>

                                <ListItemText primary="Submitted Orders" />
                            </ListItemButton>
                        </>
                    )
                }

            </List>

        </Drawer>

    );

}

export default Sidebar;