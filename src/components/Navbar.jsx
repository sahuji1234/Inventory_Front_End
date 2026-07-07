import {
    AppBar,
    Toolbar,
    Typography,
    Button
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Navbar() {

    const navigate = useNavigate();

    const { logout } = useAuth();

    const handleLogout = () => {

        logout();

        navigate("/");

    };

    return (

        <AppBar
            position="fixed"
            sx={{
                zIndex: 1201
            }}
        >

            <Toolbar>

                <Typography
                    variant="h6"
                    sx={{
                        flexGrow: 1
                    }}
                >

                    Office Inventory Management

                </Typography>

                <Button
                    color="inherit"
                    onClick={handleLogout}
                >

                    Logout

                </Button>

            </Toolbar>

        </AppBar>

    );

}

export default Navbar;