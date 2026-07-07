import { useEffect, useState } from "react";
import {
    Typography,
    Paper,
    Button,
    Chip
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useNavigate } from "react-router-dom";
import PurchaserLayout from "../../layouts/PurchaserLayout";
import PurchaserService from "../../services/PurchaserService";

function SubmittedOrders() {

    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);

    useEffect(() => {

        loadOrders();

    }, []);

    const loadOrders = async () => {

        try {

            const response = await PurchaserService.getSubmittedOrders();

            setOrders(response.data);

        } catch (error) {

            console.error(error);

            alert("Unable to load submitted orders");

        }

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
                    color="info"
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
            width: 150,

            renderCell: (params) => (

                <Button
                    size="small"
                    variant="contained"
                    onClick={() =>
                        navigate(`/purchaser/orders/${params.row.orderId}`)
                    }
                >

                    View

                </Button>

            )

        }

    ];

    return (

        <PurchaserLayout>

            <Typography
                variant="h4"
                mb={3}
            >

                Submitted Orders

            </Typography>

            <Paper sx={{ height: 550 }}>

                <DataGrid
                    rows={orders}
                    columns={columns}
                    getRowId={(row) => row.orderId}
                />

            </Paper>

        </PurchaserLayout>

    );

}

export default SubmittedOrders;