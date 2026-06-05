import { defineConfig } from "vite";
import { fileURLToPath } from "url";

const r = (p) => fileURLToPath(new URL(p, import.meta.url));

const rawPort = process.env.PORT;
const port = rawPort ? Number(rawPort) : 5000;
const basePath = process.env.BASE_PATH ?? "/";

export default defineConfig({
  base: basePath,
  build: {
    outDir: r("dist/public"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main:            r("index.html"),
        shop:            r("shop.html"),
        book:            r("book.html"),
        auth:            r("auth.html"),
        cart:            r("cart.html"),
        donate:          r("donate.html"),
        success:         r("success.html"),
        dashboard:       r("dashboard.html"),
        sellerDashboard: r("seller/dashboard.html"),
        sellerListings:  r("seller/listings.html"),
        sellerUpload:    r("seller/upload.html"),
        sellerOrders:    r("seller/orders.html"),
        sellerEarnings:  r("seller/earnings.html"),
        adminIndex:      r("admin/index.html"),
        adminUsers:      r("admin/users.html"),
        adminBooks:      r("admin/books.html"),
        adminOrders:     r("admin/orders.html"),
        adminFinances:   r("admin/finances.html"),
        adminSellers:    r("admin/sellers.html"),
        adminReviews:    r("admin/reviews.html"),
        adminCategories: r("admin/categories.html"),
        adminSettings:   r("admin/settings.html"),
      }
    }
  },
  server: {
    port,
    strictPort: true,
    host: "0.0.0.0",
    allowedHosts: true,
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
  plugins: [
    {
      name: "api-dev-middleware",
      configureServer(server) {
        server.middlewares.use("/api/create-payment", async (req, res) => {
          if (req.method === "OPTIONS") {
            res.setHeader("Access-Control-Allow-Origin", "*");
            res.setHeader("Access-Control-Allow-Methods", "POST,OPTIONS");
            res.setHeader("Access-Control-Allow-Headers", "Content-Type");
            res.writeHead(204); res.end(); return;
          }
          if (req.method !== "POST") {
            res.writeHead(405); res.end("Method not allowed"); return;
          }
          let body = "";
          req.on("data", (c) => { body += c; });
          req.on("end", async () => {
            const secretKey = process.env.PAYCHANGU_SECRET_KEY;
            if (!secretKey) {
              res.setHeader("Content-Type", "application/json");
              res.writeHead(500);
              res.end(JSON.stringify({ error: "PAYCHANGU_SECRET_KEY not set" }));
              return;
            }
            try {
              const payload = JSON.parse(body);
              const response = await fetch("https://api.paychangu.com/payment", {
                method: "POST",
                headers: {
                  "Accept": "application/json",
                  "Content-Type": "application/json",
                  "Authorization": `Bearer ${secretKey}`,
                },
                body: JSON.stringify({
                  tx_ref:       payload.tx_ref,
                  amount:       String(payload.amount),
                  currency:     payload.currency || "MWK",
                  email:        payload.email,
                  first_name:   payload.first_name || "Customer",
                  last_name:    payload.last_name  || "",
                  callback_url: payload.callback_url,
                  return_url:   payload.return_url,
                  customization: {
                    title:       payload.title       || "BookHive",
                    description: payload.description || "Book Purchase",
                  },
                  meta: { uuid: payload.tx_ref, response: "BookHive" },
                }),
              });
              const data = await response.json();
              res.setHeader("Content-Type", "application/json");
              if (!response.ok || data.status !== "success") {
                res.writeHead(400);
                res.end(JSON.stringify({ error: data.message || "Payment failed", raw: data }));
                return;
              }
              res.writeHead(200);
              res.end(JSON.stringify({
                status: "success",
                checkout_url: data.data?.checkout_url,
                tx_ref: data.data?.tx_ref || payload.tx_ref,
              }));
            } catch (err) {
              res.setHeader("Content-Type", "application/json");
              res.writeHead(500);
              res.end(JSON.stringify({ error: "Gateway error", details: err.message }));
            }
          });
        });
      },
    },
  ],
});
