"use client";

import {
  Box,
  Container,
  Button,
  Typography,
  Grid,
  Card,
  CardContent,
  Paper,
  AppBar,
  Toolbar,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import PeopleIcon from "@mui/icons-material/People";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import BarChartIcon from "@mui/icons-material/BarChart";
import SettingsIcon from "@mui/icons-material/Settings";

const menuItems = [
  {
    title: "Dashboard",
    description: "View overall platform metrics",
    icon: DashboardIcon,
    href: "/dashboard",
  },
  {
    title: "Restaurants",
    description: "Manage all restaurants",
    icon: RestaurantIcon,
    href: "/restaurants",
  },
  {
    title: "Users",
    description: "Manage platform users",
    icon: PeopleIcon,
    href: "/users",
  },
  {
    title: "Orders",
    description: "Monitor all orders",
    icon: ShoppingCartIcon,
    href: "/orders",
  },
  {
    title: "Analytics",
    description: "Platform analytics & reports",
    icon: BarChartIcon,
    href: "/analytics",
  },
  {
    title: "Settings",
    description: "Platform configuration",
    icon: SettingsIcon,
    href: "/settings",
  },
];

const stats = [
  { label: "Total Restaurants", value: "125", icon: "🏪", color: "#2e7d32" },
  { label: "Active Users", value: "12,543", icon: "👥", color: "#1976d2" },
  { label: "Total Orders", value: "45,678", icon: "📦", color: "#ed6c02" },
  { label: "Revenue", value: "$234,567", icon: "💰", color: "#9c27b0" },
];

export default function AdminDashboard() {
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column", bgcolor: "#fafafa" }}>
      {/* App Bar */}
      <AppBar position="sticky" sx={{ bgcolor: "#2e7d32" }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: "bold" }}>
            🍽️ Sitedish Admin Panel
          </Typography>
          <Button color="inherit" sx={{ mr: 2 }}>
            Notifications
          </Button>
          <Button color="inherit" sx={{ mr: 2 }}>
            Profile
          </Button>
          <Button color="inherit">Logout</Button>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ py: 6, flex: 1 }}>
        {/* Welcome Section */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: "bold", mb: 2 }}>
            Platform Administration
          </Typography>
          <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
            Manage restaurants, users, orders, and monitor platform performance.
          </Typography>
        </Box>

        {/* Stats Overview */}
        <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold", mb: 3 }}>
          Platform Overview
        </Typography>
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Paper
                elevation={3}
                sx={{
                  p: 3,
                  textAlign: "center",
                  background: `linear-gradient(135deg, ${stat.color} 0%, ${stat.color}dd 100%)`,
                  color: "white",
                  transition: "transform 0.2s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                  },
                }}
              >
                <Box sx={{ fontSize: "2.5rem", mb: 1 }}>{stat.icon}</Box>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                  {stat.label}
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                  {stat.value}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Quick Actions */}
        <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold", mb: 3 }}>
          Quick Access
        </Typography>
        <Grid container spacing={3}>
          {menuItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card
                  elevation={2}
                  sx={{
                    height: "100%",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      boxShadow: 6,
                      transform: "translateY(-4px)",
                      bgcolor: "#f5f5f5",
                    },
                  }}
                >
                  <CardContent sx={{ textAlign: "center", p: 3 }}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        mb: 2,
                        color: "primary.main",
                      }}
                    >
                      <IconComponent sx={{ fontSize: "3.5rem" }} />
                    </Box>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
                      {item.title}
                    </Typography>
                    <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                      {item.description}
                    </Typography>
                    <Button variant="contained" color="primary" fullWidth>
                      Open
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        {/* System Status */}
        <Box sx={{ mt: 6 }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold", mb: 3 }}>
            System Status
          </Typography>
          <Paper sx={{ p: 3, bgcolor: "#e8f5e9" }}>
            <Typography variant="body1" gutterBottom sx={{ fontWeight: "bold", color: "#2e7d32" }}>
              ✅ All Systems Operational
            </Typography>
            <Box component="ul" sx={{ ml: 2, mt: 2, color: "text.secondary" }}>
              <li>Database: Healthy</li>
              <li>API Services: Running</li>
              <li>Payment Gateway: Connected</li>
              <li>Email Service: Active</li>
            </Box>
          </Paper>
        </Box>
      </Container>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          background: "#2e7d32",
          color: "white",
          py: 3,
          textAlign: "center",
          mt: 6,
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="body2">
            &copy; 2026 Sitedish Admin Panel. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
