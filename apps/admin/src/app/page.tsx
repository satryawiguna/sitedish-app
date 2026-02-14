"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Box, Container, Button, Menu, MenuItem } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { getClients } from "../lib/utils";

export default function AdminDashboard() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const branches = getClients();

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleBranchClick = (url: string) => {
    window.open(url, "_blank");
    handleClose();
  };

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
            flexDirection: { xs: "column", sm: "row" },
            width: "100%",
            maxWidth: "500px",
          }}
        >
          {/* View Orders Button */}
          <Link href="/orders" style={{ flex: 1, textDecoration: "none" }}>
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

          {/* View Branches Dropdown Button */}
          <Box sx={{ flex: 1 }}>
            <Button
              fullWidth
              variant="contained"
              onClick={handleClick}
              endIcon={<KeyboardArrowDownIcon />}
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
              View Branches
            </Button>
            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              sx={{
                "& .MuiPaper-root": {
                  bgcolor: "#FFFFFF",
                  minWidth: anchorEl?.offsetWidth || 200,
                  mt: 1,
                },
              }}
            >
              {branches.map((branch, index) => (
                <MenuItem
                  key={index}
                  onClick={() => handleBranchClick(branch.url)}
                  sx={{
                    "&:hover": {
                      bgcolor: "#00967d",
                      color: "#FFFFFF",
                    },
                  }}
                >
                  {branch.name}
                </MenuItem>
              ))}
            </Menu>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
