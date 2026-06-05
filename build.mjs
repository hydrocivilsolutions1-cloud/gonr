import { build } from "vite";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log("Project root:", __dirname);

await build({
  configFile: false,
  root: __dirname,
  base: "/",
  build: {
    outDir: path.join(__dirname, "dist/public"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main:            path.join(__dirname, "index.html"),
        shop:            path.join(__dirname, "shop.html"),
        book:            path.join(__dirname, "book.html"),
        auth:            path.join(__dirname, "auth.html"),
        cart:            path.join(__dirname, "cart.html"),
        donate:          path.join(__dirname, "donate.html"),
        success:         path.join(__dirname, "success.html"),
        dashboard:       path.join(__dirname, "dashboard.html"),
        sellerDashboard: path.join(__dirname, "seller/dashboard.html"),
        sellerListings:  path.join(__dirname, "seller/listings.html"),
        sellerUpload:    path.join(__dirname, "seller/upload.html"),
        sellerOrders:    path.join(__dirname, "seller/orders.html"),
        sellerEarnings:  path.join(__dirname, "seller/earnings.html"),
        adminIndex:      path.join(__dirname, "admin/index.html"),
        adminUsers:      path.join(__dirname, "admin/users.html"),
        adminBooks:      path.join(__dirname, "admin/books.html"),
        adminOrders:     path.join(__dirname, "admin/orders.html"),
        adminFinances:   path.join(__dirname, "admin/finances.html"),
        adminSellers:    path.join(__dirname, "admin/sellers.html"),
        adminReviews:    path.join(__dirname, "admin/reviews.html"),
        adminCategories: path.join(__dirname, "admin/categories.html"),
        adminSettings:   path.join(__dirname, "admin/settings.html"),
      }
    }
  }
});
