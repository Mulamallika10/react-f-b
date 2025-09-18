import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    AppBar, Toolbar, Container, Typography, List, ListItem, ListItemText, Divider, 
    Box, RadioGroup, FormControlLabel, Radio, Button, Paper
} from '@mui/material';

const Checkout = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const [paymentMethod, setPaymentMethod] = useState('creditCard');

    if (!state || !state.products || state.products.length === 0) {
        return <Typography variant="h6" align="center">No products in the cart</Typography>;
    }

    const total = state.products.reduce((acc, product) => acc + product.price * product.quantity, 0);

    const handlePayment = () => {
        alert(`Payment method selected: ${paymentMethod}\nTotal amount: ₹${total}`);
        navigate('/user'); // Redirect back to user dashboard after payment
    };

    return (
        <>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6" sx={{ flexGrow: 1 }}>
                        Checkout
                    </Typography>
                </Toolbar>
            </AppBar>

            <Container maxWidth="sm">
                <Paper sx={{ padding: 3, marginTop: 4 }}>
                    <Typography variant="h5" gutterBottom>
                        Order Summary
                    </Typography>
                    <List>
                        {state.products.map((product) => (
                            <React.Fragment key={product._id}>
                                <ListItem>
                                    <ListItemText 
                                        primary={product.name} 
                                        secondary={`₹${product.price} x ${product.quantity} = ₹${product.price * product.quantity}`} 
                                    />
                                </ListItem>
                                <Divider />
                            </React.Fragment>
                        ))}
                    </List>

                    <Box mt={2}>
                        <Typography variant="h6">Total: ₹{total}</Typography>
                    </Box>

                    <Box mt={3}>
                        <Typography variant="h6" gutterBottom>Select Payment Method</Typography>
                        <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                            <FormControlLabel value="creditCard" control={<Radio />} label="Credit Card" />
                            <FormControlLabel value="debitCard" control={<Radio />} label="Debit Card" />
                            <FormControlLabel value="cashOnDelivery" control={<Radio />} label="Cash on Delivery" />
                        </RadioGroup>
                    </Box>

                    <Box mt={3}>
                        <Button variant="contained" color="primary" fullWidth onClick={handlePayment}>
                            Confirm & Pay
                        </Button>
                    </Box>
                </Paper>
            </Container>
        </>
    );
};

export default Checkout;