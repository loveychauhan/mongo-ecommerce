# Neu Commerce

A MongoDB-backed fashion storefront and separate admin workspace built with React, Vite, Express, and Cloudinary.

## Applications

| Directory | Purpose |
| --- | --- |
| `Frontend` | Customer storefront, catalog, account, cart and COD checkout |
| `Admin` | Admin sign-in, product publishing and order viewing |
| `Backend` | Express API, MongoDB persistence and Cloudinary image uploads |

## Local setup

Use Node.js 22. Run `npm ci` in each directory. Copy each `.env.example` to `.env.local` for the Vite apps and to `.env` for the backend. Fill in the backend credentials. Run `npm start` in Backend and `npm run dev` in each UI directory. Vite may select a different port if a default port is busy, so update `ALLOWED_ORIGINS` accordingly.

## Deployment

1. Create a MongoDB Atlas database user with access to the application database. Allow the backend host's outbound IP addresses in Atlas Network Access. Set `MONGODB_URI` to the Atlas connection string, including the database name. URL-encode special characters in the password.
2. Create a Cloudinary account and set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` on the backend host. Generate a random `JWT_SECRET` of at least 32 characters. Keep these values private.
3. On Render, create a Node web service with root directory `Backend`, build command `npm ci`, start command `npm start`, and health path `/health`. Render supplies `PORT`. Set `ALLOWED_ORIGINS` to the comma-separated HTTPS storefront and admin origins.
4. On Vercel, import this repository twice, choosing `Frontend` and `Admin` respectively as root directories. Use Vite, `npm run build`, and output `dist`. Set `VITE_API_URL` to the HTTPS backend URL for both projects and redeploy after setting it. Set `VITE_ADMIN_URL` on Frontend and `VITE_STORE_URL` on Admin to connect the sites. Update backend `ALLOWED_ORIGINS` with the actual deployed origins and redeploy.
5. To provision an admin, temporarily set `SEED_ADMIN=true`, `ADMIN_EMAIL`, and a unique `ADMIN_PASSWORD` of 12–72 bytes on the backend host. Restart and confirm the admin was created. Remove all three variables and restart. Existing customer accounts are never promoted by this script.
6. To populate the demo catalog, temporarily set `SEED_DEMO_DATA=true` and restart. The seed uploads bundled demo images to Cloudinary and inserts missing demo products. Remove the flag after success. Existing records are preserved. Cloudinary uploads may incur usage charges.
7. Test storefront and admin in a private window. Confirm wrong passwords fail, customers cannot access admin endpoints, a product upload appears in the catalog, and COD checkout appears in orders. Free hosting may have cold starts.

## Security notes

Never commit secrets. If credentials were previously committed, rotate them in the issuing services and remove them from Git history if appropriate. Removing a file from the latest commit does not remove older copies. Admin access is checked on the API using the current database role. Online payments are intentionally unavailable until a verified payment integration is implemented.

## Limitations

This is a portfolio demonstration. Orders use cash on delivery, and there is no inventory reservation or payment processing. The login limiter is in-memory and applies per backend instance. Configure trusted proxy settings for your host and a shared limiter before production use.
