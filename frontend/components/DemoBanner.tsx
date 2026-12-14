"use client";

/**
 * Aviso flotante de modo demo: aparece solo si el backend no responde.
 * ponytail: un único chequeo a /health al montar; sin reintentos.
 */

import GitHubIcon from "@mui/icons-material/GitHub";
import Box from "@mui/material/Box";
import { useEffect, useState } from "react";

export function DemoBanner() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    fetch("/health", { signal: AbortSignal.timeout(5000) })
      .then((r) => r.json())
      .then((d) => setOffline(d?.status !== "ok"))
      .catch(() => setOffline(true));
  }, []);

  if (!offline) return null;

  return (
    <Box
      role="status"
      sx={{
        position: "fixed", bottom: "1.25rem", left: 0, right: 0, mx: "auto", width: "fit-content", zIndex: 1300,
        display: "flex", alignItems: "center", gap: "0.625rem", flexWrap: "wrap", justifyContent: "center",
        maxWidth: "calc(100vw - 2rem)", px: "1rem", py: "0.5rem", borderRadius: "1.5rem",
        bgcolor: "#0f2044", color: "rgba(255,255,255,0.85)", fontSize: "0.8125rem",
        boxShadow: "0 0.25rem 1rem rgba(0,0,0,0.25)",
      }}
    >
      <Box component="span" sx={{ width: "0.5rem", height: "0.5rem", borderRadius: "50%", bgcolor: "#f59e0b", flexShrink: 0 }} />
      <span>
        <b style={{ color: "#fff" }}>Modo demo</b> · podés recorrer la interfaz; el motor de forecasting corre localmente.
      </span>
      <Box
        component="a" href="https://github.com/nicobravo933/FORECASTIQ" target="_blank" rel="noopener noreferrer"
        sx={{ display: "flex", alignItems: "center", gap: "0.3rem", color: "#93c5fd", fontWeight: 600, textDecoration: "none", "&:hover": { color: "#fff" } }}
      >
        <GitHubIcon sx={{ fontSize: "0.95rem" }} /> Ver en GitHub
      </Box>
    </Box>
  );
}
