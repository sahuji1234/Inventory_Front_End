import { Box, Toolbar } from "@mui/material";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function CreatorLayout({ children }) {

    return (

        <Box sx={{ display: "flex" }}>

            <Navbar />

            <Sidebar />

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3
                }}
            >

                <Toolbar />

                {children}

            </Box>

        </Box>

    );

}

export default CreatorLayout;