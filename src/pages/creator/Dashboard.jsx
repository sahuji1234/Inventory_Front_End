import { useEffect, useState } from "react";
import {
    Grid,
    Paper,
    Typography
} from "@mui/material";

import CreatorLayout from "../../layouts/CreatorLayout";
import CreatorService from "../../services/CreatorService";

function Dashboard() {

    const [dashboard, setDashboard] = useState(null);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        const response = await CreatorService.getDashboard();

        setDashboard(response.data);

    };

    if (!dashboard) {

        return (
            <CreatorLayout>
                <Typography>Loading...</Typography>
            </CreatorLayout>
        );

    }

    const cards = [

        {
            title: "Total Orders",
            value: dashboard.totalOrders
        },

        {
            title: "Draft",
            value: dashboard.draftOrders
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

        <CreatorLayout>

            <Typography
                variant="h4"
                mb={3}
            >

                Creator Dashboard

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

        </CreatorLayout>

    );

}

export default Dashboard;