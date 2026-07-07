import { useState } from "react";
import {
    Box,
    Button,
    Container,
    MenuItem,
    Paper,
    TextField,
    Typography
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({

        fullName: "",

        email: "",

        password: "",

        role: "ROLE_CREATOR"

    });

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const register = async () => {

        try {

            await axios.post(

                "http://localhost:9090/api/auth/register",

                form

            );

            alert("Registration Successful");

            navigate("/");

        }

        catch (error) {

            console.error(error);

            alert(error.response?.data || "Registration Failed");

        }

    };

    return (

        <Container maxWidth="sm">

            <Paper sx={{ p:5, mt:10 }}>

                <Typography
                    variant="h4"
                    mb={3}
                    align="center"
                >

                    Register

                </Typography>

                <TextField
                    fullWidth
                    margin="normal"
                    label="Full Name"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                />

                <TextField
                    fullWidth
                    margin="normal"
                    label="Email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                />

                <TextField
                    fullWidth
                    margin="normal"
                    type="password"
                    label="Password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                />

                <TextField
                    select
                    fullWidth
                    margin="normal"
                    label="Role"
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                >

                    <MenuItem value="ROLE_CREATOR">

                        Creator

                    </MenuItem>

                    <MenuItem value="ROLE_PURCHASER">

                        Purchaser

                    </MenuItem>

                </TextField>

                <Button
                    fullWidth
                    variant="contained"
                    sx={{ mt:3 }}
                    onClick={register}
                >

                    Register

                </Button>

                <Typography
                    mt={2}
                    align="center"
                >

                    Already have an account?

                    <Link to="/">

                        Login

                    </Link>

                </Typography>

            </Paper>

        </Container>

    );

}

export default Register;