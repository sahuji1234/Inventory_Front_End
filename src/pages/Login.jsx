import { useState } from "react";
import {
    Button,
    Paper,
    TextField,
    Typography,
    Box,
    Alert
} from "@mui/material";
import { useNavigate, Link } from "react-router-dom";
import AuthService from "../services/AuthService";
import { useAuth } from "../context/AuthContext";

function Login() {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await AuthService.login({

                email,

                password

            });

            login(response.data);

            if (response.data.role === "ROLE_CREATOR") {

                navigate("/creator/dashboard");

            } else {

                navigate("/purchaser/dashboard");

            }

        } catch (err) {

            setError("Invalid Email or Password");

        }

    };

    return (

        <Box
            sx={{
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                bgcolor: "#f5f5f5"
            }}
        >

            <Paper
                elevation={5}
                sx={{
                    width: 400,
                    p: 4
                }}
            >

                <Typography
                    variant="h4"
                    align="center"
                    gutterBottom
                >

                    Office Inventory

                </Typography>

                <Typography
                    align="center"
                    sx={{ mb: 3 }}
                >

                    Login

                </Typography>

                {error &&

                    <Alert severity="error">

                        {error}

                    </Alert>

                }

                <form onSubmit={handleLogin}>

                    <TextField
                        fullWidth
                        label="Email"
                        margin="normal"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)}
                    />

                    <TextField
                        fullWidth
                        type="password"
                        label="Password"
                        margin="normal"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)}
                    />

                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        sx={{
                            mt: 3,
                            height: 45
                        }}
                    >

                        Login

                    </Button>

                </form>

                <Typography
                    align="center"
                    sx={{ mt: 3 }}
                >

                    Don't have an account?{" "}

                    <Link
                        to="/register"
                        style={{
                            textDecoration: "none",
                            color: "#1976d2",
                            fontWeight: "bold"
                        }}
                    >

                        Register

                    </Link>

                </Typography>

            </Paper>

        </Box>

    );

}

export default Login;