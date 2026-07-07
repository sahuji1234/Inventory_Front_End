import { useEffect, useState } from "react";
import {
    Typography,
    Paper,
    Grid,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Button,
    Chip
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import CreatorLayout from "../../layouts/CreatorLayout";
import CreatorService from "../../services/CreatorService";

function OrderDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [order, setOrder] = useState(null);

    useEffect(() => {

        loadOrder();

    }, []);

    const loadOrder = async () => {

        const response = await CreatorService.getOrder(id);

        setOrder(response.data);

    };

    if (!order) {

        return (

            <CreatorLayout>

                <Typography>

                    Loading...

                </Typography>

            </CreatorLayout>

        );

    }

    return (

        <CreatorLayout>

            <Typography
                variant="h4"
                mb={3}
            >

                Order Details

            </Typography>

            <Paper sx={{ p:4 }}>

                <Grid container spacing={3}>

                    <Grid size={6}>

                        <Typography>

                            <b>Order Id :</b> {order.orderId}

                        </Typography>

                    </Grid>

                    <Grid size={6}>

                        <Typography>

                            <b>Status :</b>

                            <Chip
                                label={order.status}
                                sx={{ ml:2 }}
                            />

                        </Typography>

                    </Grid>

                    <Grid size={6}>

                        <Typography>

                            <b>Expiry :</b>

                            {order.expiryDate}

                        </Typography>

                    </Grid>

                    <Grid size={6}>

                        <Typography>

                            <b>Transaction Ref :</b>

                            {

                                order.transactionReference ||

                                "-"

                            }

                        </Typography>

                    </Grid>

                    <Grid size={12}>

                        <Typography>

                            <b>Rejection Note :</b>

                            {

                                order.rejectionNote ||

                                "-"

                            }

                        </Typography>

                    </Grid>

                </Grid>

            </Paper>

            <Typography
                variant="h5"
                mt={4}
                mb={2}
            >

                Requested Items

            </Typography>

            <TableContainer component={Paper}>

                <Table>

                    <TableHead>

                        <TableRow>

                            <TableCell>

                                Item

                            </TableCell>

                            <TableCell>

                                Quantity

                            </TableCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {

                            order.items.map(item=>(

                                <TableRow
                                    key={item.itemId}
                                >

                                    <TableCell>

                                        {item.itemName}

                                    </TableCell>

                                    <TableCell>

                                        {item.quantity}

                                    </TableCell>

                                </TableRow>

                            ))

                        }

                    </TableBody>

                </Table>

            </TableContainer>

            <Button

                sx={{ mt:3 }}

                variant="contained"

                onClick={()=>

                    navigate("/creator/orders")

                }

            >

                Back

            </Button>

        </CreatorLayout>

    );

}

export default OrderDetails;