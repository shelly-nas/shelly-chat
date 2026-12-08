// The running version and a Reload button at the foot of the menu, so it is
// always clear which release runs.
import RefreshIcon from "@mui/icons-material/Refresh";
import { Button, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";

import { api } from "../lib/api";
import { reloadApp, versionLabel } from "../lib/version";

export default function AppVersion() {
  const [version, setVersion] = useState<string | null>(null);

  useEffect(() => {
    api
      .health()
      .then((health) => setVersion(health.version))
      .catch(() => setVersion(null));
  }, []);

  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2} sx={{ px: 3 }}>
      <Typography variant="caption" sx={{ color: "text.secondary" }}>
        {versionLabel(version)}
      </Typography>
      <Button size="small" variant="text" startIcon={<RefreshIcon fontSize="small" />} onClick={reloadApp}>
        Herladen
      </Button>
    </Stack>
  );
}
