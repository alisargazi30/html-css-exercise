import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// تنظیمات Vite برای پروژه ری‌اکت
export default defineConfig({
  plugins: [react()],
  base: "./",
});
