import { useEffect, useState } from "react";
import {
    Typography,
    Paper,
    TextField,
    Button,
    Grid,
    IconButton,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Box
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate, useParams } from "react-router-dom";
import CreatorLayout from "../../layouts/CreatorLayout";
import CreatorService from "../../services/CreatorService";

function EditOrder() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [expiryDate, setExpiryDate] = useState("");

    const [allItems, setAllItems] = useState([]);

    const [items, setItems] = useState([]);

    useEffect(() => {

        loadData();

    }, []);

    const loadData = async () => {

        const [orderRes, itemsRes] = await Promise.all([
            CreatorService.getOrder(id),
            CreatorService.getItems()
        ]);

        setAllItems(itemsRes.data);

        setExpiryDate(orderRes.data.expiryDate);

        setItems(
            orderRes.data.items.map(item => ({
                itemId: item.itemId,
                quantity: item.quantity
            }))
        );

    };

    const handleChange = (index, field, value) => {

        const updated = [...items];

        updated[index][field] = value;

        setItems(updated);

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

        const updated = [...items];

        updated.splice(index, 1);

        setItems(updated);

    };

    const updateOrder = async () => {

        await CreatorService.updateOrder(id, {

            expiryDate,

            items

        });

        alert("Order Updated Successfully");

        navigate("/creator/orders");

    };

    return (

        <CreatorLayout>

            <Typography
                variant="h4"
                mb={3}
            >
                Edit Order
            </Typography>

            <Paper sx={{ p: 3 }}>

                <TextField
                    fullWidth
                    type="date"
                    label="Expiry Date"
                    margin="normal"
                    InputLabelProps={{ shrink: true }}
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
                            sx={{ mt: 2 }}
                            key={index}
                        >

                            <Grid size={5}>

                                <FormControl fullWidth>

                                    <InputLabel>

                                        Item

                                    </InputLabel>

                                    <Select

                                        value={item.itemId}

                                        label="Item"

                                        onChange={(e)=>

                                            handleChange(
                                                index,
                                                "itemId",
                                                e.target.value
                                            )

                                        }

                                    >

                                        {

                                            allItems.map(i=>

                                                <MenuItem
                                                    key={i.id}
                                                    value={i.id}
                                                >

                                                    {i.name}

                                                </MenuItem>

                                            )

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

                                    onChange={(e)=>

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

                                    <DeleteIcon/>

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
                        sx={{ ml:2 }}
                        onClick={updateOrder}
                    >

                        Update Order

                    </Button>

                </Box>

            </Paper>

        </CreatorLayout>

    );

}

export default EditOrder;