"use client";

import React, { useEffect, useState } from "react";
import { Autocomplete, TextField, CircularProgress } from "@mui/material";
import type { AggregatedRestaurant } from "@sitedish/shared-types";
import { sitedishAPI } from "../../../lib/api/sitedish-api";

interface RestaurantFilterProps {
  value: AggregatedRestaurant | null;
  onChange: (restaurant: AggregatedRestaurant | null) => void;
}

export function RestaurantFilter({ value, onChange }: RestaurantFilterProps) {
  const [restaurants, setRestaurants] = useState<AggregatedRestaurant[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRestaurants = async () => {
      setLoading(true);
      setError(null);
      try {
        console.log("Fetching restaurants...");
        const data = await sitedishAPI.getRestaurantsFromAllClients();
        console.log("Restaurants fetched:", data);
        setRestaurants(data);
      } catch (err) {
        console.error("Failed to fetch restaurants:", err);
        setError("Failed to load restaurants");
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  return (
    <Autocomplete
      value={value}
      onChange={(_, newValue) => onChange(newValue)}
      options={restaurants}
      getOptionLabel={(option) => option.name}
      loading={loading}
      isOptionEqualToValue={(option, value) =>
        option.id === value.id && option.clientId === value.clientId
      }
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder="All Restaurants"
          variant="outlined"
          size="small"
          sx={{
            minWidth: 240,
            "& .MuiOutlinedInput-root": {
              backgroundColor: "white",
              borderRadius: "0.5rem",
              fontSize: "0.875rem",
              fontWeight: 500,
              paddingY: "0.125rem",
              "& fieldset": {
                borderColor: "rgba(0, 163, 147, 0.2)",
              },
              "&:hover fieldset": {
                borderColor: "rgba(0, 163, 147, 0.4)",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#00a393",
              },
            },
            "& .MuiInputBase-input": {
              paddingLeft: "2.5rem !important",
              paddingY: "0.3rem !important",
            },
          }}
          InputProps={{
            ...params.InputProps,
            startAdornment: (
              <>
                <span
                  className="material-icons absolute left-3 text-primary/60 text-lg pointer-events-none"
                  style={{ fontSize: "1.125rem" }}
                >
                  restaurant
                </span>
                {params.InputProps.startAdornment}
              </>
            ),
            endAdornment: (
              <>
                {loading ? <CircularProgress color="inherit" size={20} /> : null}
                {params.InputProps.endAdornment}
              </>
            ),
          }}
        />
      )}
      renderOption={(props, option) => {
        const { key, ...otherProps } = props as any;
        return (
          <li key={`${option.clientId}-${option.id}`} {...otherProps}>
            <div className="flex flex-col">
              <span className="font-medium">{option.name}</span>
              {option.address && <span className="text-xs text-gray-500">{option.address}</span>}
            </div>
          </li>
        );
      }}
      noOptionsText={error || "No restaurants found"}
      sx={{
        "& .MuiAutocomplete-listbox": {
          fontSize: "0.875rem",
        },
      }}
    />
  );
}
