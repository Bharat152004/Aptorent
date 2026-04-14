import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: [
      "@mizuwallet-sdk/core",
      "@mizuwallet-sdk/aptos-wallet-adapter",
      "@aptos-labs/wallet-adapter-react",
    ],
  },
});
