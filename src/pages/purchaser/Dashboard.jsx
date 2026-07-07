import { useEffect, useState } from "react";
import {
    Grid,
    Paper,
    Typography
} from "@mui/material";

import PurchaserLayout from "../../layouts/PurchaserLayout";
import PurchaserService from "../../services/PurchaserService";

function Dashboard() {

    const [dashboard, setDashboard] = useState(null);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        const response = await PurchaserService.getDashboard();

        setDashboard(response.data);

    };

    if (!dashboard) {

        return (

            <PurchaserLayout>

                <Typography>

                    Loading...

                </Typography>

            </PurchaserLayout>

        );

    }

    const cards = [

        {
            title: "Total Orders",
            value: dashboard.totalOrders
        },

        {
            title: "Submitted",
            value: dashboard.submittedOrders
        },

        {
            title: "Approved",
            value: dashboard.approvedOrders
        },

        {
            title: "Rejected",
            value: dashboard.rejectedOrders
        },

        {
            title: "Completed",
            value: dashboard.completedOrders
        }

    ];

    return (

        <PurchaserLayout>

            <Typography
                variant="h4"
                mb={3}
            >

                Purchaser Dashboard

            </Typography>

            <Grid
                container
                spacing={3}
            >

                {

                    cards.map((card) => (

                        <Grid
                            size={4}
                            key={card.title}
                        >

                            <Paper
                                sx={{
                                    p: 3,
                                    textAlign: "center"
                                }}
                            >

                                <Typography
                                    variant="h6"
                                >

                                    {card.title}

                                </Typography>

                                <Typography
                                    variant="h3"
                                >

                                    {card.value}

                                </Typography>

                            </Paper>

                        </Grid>

                    ))

                }

            </Grid>

        </PurchaserLayout>

    );

}

export default Dashboard;