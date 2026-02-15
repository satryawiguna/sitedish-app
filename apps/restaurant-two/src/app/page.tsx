"use client";

import Link from "next/link";
import Image from "next/image";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";

export default function AdminDashboard() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#14143c",
        padding: 3,
      }}
    >
      <Container
        maxWidth="sm"
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
        }}
      >
        {/* Logo */}
        <Box
          sx={{
            width: "100%",
            maxWidth: "300px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Image
            src="/images/sitedish-logo.svg"
            alt="Sitedish"
            width={300}
            height={90}
            priority
            style={{
              width: "100%",
              height: "auto",
            }}
          />
        </Box>

        {/* Buttons */}
        <Box
          sx={{
            display: "flex",
            gap: 2,
            flexDirection: "column",
            width: "100%",
            maxWidth: "400px",
          }}
        >
          {/* View Orders Button */}
          <Link href="/orders" style={{ textDecoration: "none" }}>
            <Button
              fullWidth
              variant="contained"
              sx={{
                bgcolor: "#00967d",
                color: "#FFFFFF",
                fontSize: "16px",
                fontWeight: 600,
                py: 1.5,
                px: 4,
                textTransform: "none",
                borderRadius: 2,
                "&:hover": {
                  bgcolor: "#FFFFFF",
                  color: "#00967d",
                  boxShadow: "0 4px 12px rgba(0, 150, 125, 0.3)",
                },
                transition: "all 0.3s ease",
              }}
            >
              View Orders
            </Button>
          </Link>
        </Box>
      </Container>
    </Box>
  );
}
