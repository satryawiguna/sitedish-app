"use client";

import { Box, Container, Button, Typography, Grid, Card, CardContent } from "@mui/material";

const features = [
  {
    title: "Easy Ordering",
    description: "Browse our menu and place orders in just a few clicks",
    icon: "🍽️",
  },
  {
    title: "Fast Delivery",
    description: "Get your food delivered quickly to your doorstep",
    icon: "🚚",
  },
  {
    title: "Great Prices",
    description: "Enjoy competitive pricing and special offers",
    icon: "💰",
  },
  {
    title: "Quality Food",
    description: "Fresh and delicious meals prepared with care",
    icon: "⭐",
  },
];

export default function LandingPage() {
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <Box
        component="header"
        sx={{
          background: "linear-gradient(135deg, #1565c0 0%, #f57c00 100%)",
          color: "white",
          py: 6,
          textAlign: "center",
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: "bold" }}>
            Sitedish - Restaurant Two
          </Typography>
          <Typography variant="h6" gutterBottom sx={{ mb: 4, opacity: 0.9 }}>
            Discover delicious food delivered to your door
          </Typography>
          <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
            <Button
              variant="contained"
              color="inherit"
              size="large"
              sx={{ fontWeight: "bold", px: 4 }}
            >
              Start Ordering
            </Button>
            <Button
              variant="outlined"
              color="inherit"
              size="large"
              sx={{ fontWeight: "bold", px: 4 }}
            >
              View Menu
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Features */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography
          variant="h4"
          component="h2"
          gutterBottom
          sx={{ textAlign: "center", mb: 6, fontWeight: "bold" }}
        >
          Why Choose Us
        </Typography>
        <Grid container spacing={3}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card sx={{ height: "100%", textAlign: "center", hover: { boxShadow: 6 } }}>
                <CardContent>
                  <Box sx={{ fontSize: "3rem", mb: 2 }}>{feature.icon}</Box>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA Section */}
      <Box
        sx={{
          background: "#f5f5f5",
          py: 6,
          textAlign: "center",
          mt: "auto",
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold" }}>
            Ready to Enjoy Great Food?
          </Typography>
          <Typography variant="body1" sx={{ mb: 4, color: "textSecondary" }}>
            Sign up today and get exclusive offers on your first order
          </Typography>
          <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
            <Button variant="contained" color="primary" size="large" sx={{ px: 4 }}>
              Sign Up
            </Button>
            <Button variant="outlined" color="primary" size="large" sx={{ px: 4 }}>
              Log In
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          background: "#333",
          color: "white",
          py: 4,
          textAlign: "center",
          mt: 4,
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="body2">&copy; 2026 Sitedish. All rights reserved.</Typography>
        </Container>
      </Box>
    </Box>
  );
}
