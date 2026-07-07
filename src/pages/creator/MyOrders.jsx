import { useEffect, useState } from "react";
import {
    Button,
    Chip,
    Paper,
    Typography,
    Stack
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useNavigate } from "react-router-dom";
import CreatorLayout from "../../layouts/CreatorLayout";
import CreatorService from "../../services/CreatorService";

function MyOrders() {

    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);

    useEffect(() => {

        loadOrders();

    }, []);

    const loadOrders = async () => {

        const response = await CreatorService.getMyOrders();

        setOrders(response.data);

    };

    const submitOrder = async (id) => {

        await CreatorService.submitOrder(id);

        alert("Order Submitted Successfully");

        loadOrders();

    };

    const columns = [

        {
            field: "orderId",
            headerName: "Order ID",
            width: 120
        },

        {
            field: "status",
            headerName: "Status",
            width: 180,
            renderCell: (params) => (

                <Chip
                    label={params.value}
                    color={
                        params.value === "DRAFT"
                            ? "warning"
                            : params.value === "SUBMITTED"
                            ? "info"
                            : params.value === "COMPLETED"
                            ? "success"
                            : "error"
                    }
                />

            )
        },

        {
            field: "expiryDate",
            headerName: "Expiry Date",
            width: 180
        },

        {
            field: "action",
            headerName: "Action",
            width: 320,

            renderCell: (params) => (

                <Stack direction="row" spacing={1}>

                    <Button
                        size="small"
                        variant="contained"
                        onClick={() =>
                            navigate(`/creator/orders/${params.row.orderId}`)
                        }
                    >
                        View
                    </Button>

                    {

                        params.row.status === "DRAFT" &&

                        <Button
                            size="small"
                            color="warning"
                            variant="contained"
                            onClick={() =>
                                navigate(`/creator/edit/${params.row.orderId}`)
                            }
                        >
                            Edit
                        </Button>

                    }

                    {

                        params.row.status === "DRAFT" &&

                        <Button
                            size="small"
                            color="success"
                            variant="contained"
                            onClick={() =>
                                submitOrder(params.row.orderId)
                            }
                        >
                            Submit
                        </Button>

                    }

                </Stack>

            )

        }

    ];

    return (

        <CreatorLayout>

            <Typography
                variant="h4"
                mb={3}
            >

                My Orders

            </Typography>

            <Paper sx={{ height: 550 }}>

                <DataGrid

                    rows={orders}

                    columns={columns}

                    getRowId={(row) => row.orderId}

                />

            </Paper>

        </CreatorLayout>

    );

}

export default MyOrders;