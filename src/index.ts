import "dotenv/config";
import app from "./app.js";

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`[LedgerPulse] Server running on port ${PORT} in ${process.env.NODE_ENV || "development"} mode.`);
});

// Optionally run BullMQ workers inside the web process (useful on free single-service hosts like Render)
if (process.env.ENABLE_WORKERS === "true") {
  import("./workers/index.js").catch((err) => {
    console.error("[LedgerPulse] Failed to start embedded BullMQ workers:", err);
  });
}
