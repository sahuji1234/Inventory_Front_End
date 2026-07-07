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
    Chip,
    Stack,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField
} from "@mui/material";

import { useNavigate, useParams } from "react-router-dom";

import PurchaserLayout from "../../layouts/PurchaserLayout";
import PurchaserService from "../../services/PurchaserService";

function OrderDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [order, setOrder] = useState(null);

    const [openReject, setOpenReject] = useState(false);

    const [rejectionNote, setRejectionNote] = useState("");

    // NEW
    const [openComplete, setOpenComplete] = useState(false);

    const [transactionReference, setTransactionReference] = useState("");

    useEffect(() => {

        loadOrder();

    }, []);

    const loadOrder = async () => {

        try {

            const response = await PurchaserService.getOrder(id);

            setOrder(response.data);

        } catch (error) {

            console.error(error);

            alert("Unable to load order");

        }

    };

    const approve = async () => {

        try {

            await PurchaserService.approveOrder(id);

            alert("Order Approved Successfully");

            loadOrder();

        } catch (error) {

            console.error(error);

            alert("Unable to approve order");

        }

    };

    const reject = async () => {

        try {

            await PurchaserService.rejectOrder(id, {

                rejectionNote

            });

            alert("Order Rejected Successfully");

            setOpenReject(false);

            setRejectionNote("");

            loadOrder();

        } catch (error) {

            console.error(error);

            alert("Unable to reject order");

        }

    };

    // NEW
    const complete = async () => {

        try {

            await PurchaserService.completeOrder(id, {

                transactionReference

            });

            alert("Order Completed Successfully");

            setOpenComplete(false);

            setTransactionReference("");

            loadOrder();

        }

        catch (error) {

            console.error(error);

            alert("Unable to complete order");

        }

    };

    if (!order) {

        return (

            <PurchaserLayout>

                <Typography>

                    Loading...

                </Typography>

            </PurchaserLayout>

        );

    }

    return (

        <PurchaserLayout>

            <Typography
                variant="h4"
                mb={3}
            >

                Order Details

            </Typography>

            <Paper sx={{ p: 4 }}>

                <Grid container spacing={3}>

                    <Grid size={6}>

                        <Typography>

                            <strong>Order Id :</strong> {order.orderId}

                        </Typography>

                    </Grid>

                    <Grid size={6}>

                        <Typography>

                            <strong>Status :</strong>

                            <Chip
                                sx={{ ml: 2 }}
                                label={order.status}
                                color={
                                    order.status === "SUBMITTED"
                                        ? "info"
                                        : order.status === "APPROVED"
                                        ? "success"
                                        : order.status === "COMPLETED"
                                        ? "success"
                                        : "error"
                                }
                            />

                        </Typography>

                    </Grid>

                    <Grid size={6}>

                        <Typography>

                            <strong>Expiry Date :</strong> {order.expiryDate}

                        </Typography>

                    </Grid>

                    <Grid size={6}>

                        <Typography>

                            <strong>Transaction Ref :</strong>{" "}

                            {order.transactionReference || "-"}

                        </Typography>

                    </Grid>

                    <Grid size={12}>

                        <Typography>

                            <strong>Rejection Note :</strong>{" "}

                            {order.rejectionNote || "-"}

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

                            order.items.map((item) => (

                                <TableRow key={item.itemId}>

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

            <Stack
                direction="row"
                spacing={2}
                mt={3}
            >

                {

                    order.status === "SUBMITTED" && (

                        <Button
                            variant="contained"
                            color="success"
                            onClick={approve}
                        >

                            Approve

                        </Button>

                    )

                }

                {

                    order.status === "SUBMITTED" && (

                        <Button
                            variant="contained"
                            color="error"
                            onClick={() => setOpenReject(true)}
                        >

                            Reject

                        </Button>

                    )

                }

                {

                    order.status === "APPROVED" && (

                        <Button
                            variant="contained"
                            color="primary"
                            onClick={() => setOpenComplete(true)}
                        >

                            Complete

                        </Button>

                    )

                }

                <Button
                    variant="outlined"
                    onClick={() => navigate("/purchaser/orders")}
                >

                    Back

                </Button>

            </Stack>

            {/* Reject Dialog */}

            <Dialog
                open={openReject}
                onClose={() => setOpenReject(false)}
            >

                <DialogTitle>

                    Reject Order

                </DialogTitle>

                <DialogContent>

                    <TextField
                        fullWidth
                        multiline
                        rows={4}
                        margin="normal"
                        label="Rejection Note"
                        value={rejectionNote}
                        onChange={(e) =>
                            setRejectionNote(e.target.value)
                        }
                    />

                </DialogContent>

                <DialogActions>

                    <Button
                        onClick={() => setOpenReject(false)}
                    >

                        Cancel

                    </Button>

                    <Button
                        variant="contained"
                        color="error"
                        onClick={reject}
                    >

                        Reject

                    </Button>

                </DialogActions>

            </Dialog>

            {/* Complete Dialog */}

            <Dialog
                open={openComplete}
                onClose={() => setOpenComplete(false)}
            >

                <DialogTitle>

                    Complete Order

                </DialogTitle>

                <DialogContent>

                    <TextField
                        fullWidth
                        margin="normal"
                        label="Transaction Reference"
                        value={transactionReference}
                        onChange={(e) =>
                            setTransactionReference(e.target.value)
                        }
                    />

                </DialogContent>

                <DialogActions>

                    <Button
                        onClick={() => setOpenComplete(false)}
                    >

                        Cancel

                    </Button>

                    <Button
                        variant="contained"
                        onClick={complete}
                    >

                        Complete

                    </Button>

                </DialogActions>

            </Dialog>

        </PurchaserLayout>

    );

}

export default OrderDetails;