import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import { fileURLToPath, URL } from "node:url"

export default defineConfig({
  base: "/blog-MicroservicesBreakQuietly/",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL("./index.html", import.meta.url)),
        article: fileURLToPath(new URL("./microservices-break-quietly/index.html", import.meta.url)),
      },
    },
  },
})
