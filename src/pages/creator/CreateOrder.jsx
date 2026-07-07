import { useState, useEffect } from "react";
import {
    Box,
    Button,
    Paper,
    TextField,
    Typography,
    Grid,
    IconButton,
    FormControl,
    InputLabel,
    Select,
    MenuItem
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import CreatorLayout from "../../layouts/CreatorLayout";
import CreatorService from "../../services/CreatorService";
import { useNavigate } from "react-router-dom";

function CreateOrder() {

    const navigate = useNavigate();

    const [expiryDate, setExpiryDate] = useState("");

    const [allItems, setAllItems] = useState([]);

    const [items, setItems] = useState([
        {
            itemId: "",
            quantity: ""
        }
    ]);

    useEffect(() => {

        loadItems();

    }, []);

    const loadItems = async () => {

        try {

            const response = await CreatorService.getItems();

            setAllItems(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const handleChange = (index, field, value) => {

        const updatedItems = [...items];

        updatedItems[index][field] = value;

        setItems(updatedItems);

    };

    const addRow = () => {

        setItems([
            ...items,
            {
                itemId: "",
                quantity: ""
            }
        ]);

    };

    const removeRow = (index) => {

        const updatedItems = [...items];

        updatedItems.splice(index, 1);

        setItems(updatedItems);

    };

    const handleSubmit = async () => {

        try {

            await CreatorService.createOrder({

                expiryDate,

                items

            });

            alert("Order Created Successfully");

            navigate("/creator/dashboard");

        } catch (error) {

            console.log(error);

            alert("Unable to create order");

        }

    };

    return (

        <CreatorLayout>

            <Typography
                variant="h4"
                mb={3}
            >

                Create Order

            </Typography>

            <Paper sx={{ p: 3 }}>

                <TextField

                    fullWidth

                    type="date"

                    label="Expiry Date"

                    margin="normal"

                    InputLabelProps={{
                        shrink: true
                    }}

                    value={expiryDate}

                    onChange={(e) =>
                        setExpiryDate(e.target.value)
                    }

                />

                {

                    items.map((item, index) => (

                        <Grid
                            container
                            spacing={2}
                            key={index}
                            sx={{ mt: 2 }}
                        >

                            <Grid size={5}>

                                <FormControl fullWidth>

                                    <InputLabel>

                                        Item

                                    </InputLabel>

                                    <Select

                                        value={item.itemId}

                                        label="Item"

                                        onChange={(e) =>
                                            handleChange(
                                                index,
                                                "itemId",
                                                e.target.value
                                            )
                                        }

                                    >

                                        {

                                            allItems.map((i) => (

                                                <MenuItem
                                                    key={i.id}
                                                    value={i.id}
                                                >

                                                    {i.name}

                                                </MenuItem>

                                            ))

                                        }

                                    </Select>

                                </FormControl>

                            </Grid>

                            <Grid size={5}>

                                <TextField

                                    fullWidth

                                    type="number"

                                    label="Quantity"

                                    value={item.quantity}

                                    onChange={(e) =>
                                        handleChange(
                                            index,
                                            "quantity",
                                            Number(e.target.value)
                                        )
                                    }

                                />

                            </Grid>

                            <Grid
                                size={2}
                                display="flex"
                                alignItems="center"
                            >

                                <IconButton

                                    color="error"

                                    onClick={() =>
                                        removeRow(index)
                                    }

                                >

                                    <DeleteIcon />

                                </IconButton>

                            </Grid>

                        </Grid>

                    ))

                }

                <Box mt={4}>

                    <Button

                        variant="outlined"

                        onClick={addRow}

                    >

                        Add Item

                    </Button>

                    <Button

                        variant="contained"

                        sx={{ ml: 2 }}

                        onClick={handleSubmit}

                    >

                        Save Draft

                    </Button>

                </Box>

            </Paper>

        </CreatorLayout>

    );

}

export default CreateOrder;