# PetConnect

PetConnect gives pet owners a place to share photos, discuss posts and follow other owners.

Originally developed as part of my CodeAlpha internship.

[Live site](https://abdurrah0006.github.io/pet-connect/) · [Render API health](https://pet-connect-api.onrender.com/api/health) · [Case study](https://abdurrah0006.github.io/#/projects/pet-connect)

![PetConnect preview](screenshots/cover.webp)

## What it does

Each post links to its author. Profile pages bring together an owner’s posts, avatar and follower relationships.

- Owner profiles
- Photo posts
- Comments
- Followers
- Avatar uploads

## Technology

`JavaScript` · `HTML` · `CSS` · `Node.js` · `Express` · `MongoDB` · `Multer`

I used browser modules for the feed and profile screens and Express routes for posts, comments, uploads and account access.

## Run locally

From the repository root, serve the site with Python 3.

```sh
python -m http.server 5500 --directory "frontend"
```

Open [localhost:5500](http://localhost:5500/) in a browser.

## API setup

In a separate terminal, install the server with Node.js 24 and create a local configuration file.

```sh
cd "backend"
npm ci --legacy-peer-deps
cp .env.example .env
# Configure the values before starting the API
npm start
```

Set MONGO_URI to a development database. Use a unique JWT_SECRET and set CLIENT_URL to your frontend origin. The local frontend expects the API on port 5000.

## Hosting

GitHub Actions builds the frontend with the public `API_ORIGIN` repository variable set to [https://pet-connect-api.onrender.com](https://pet-connect-api.onrender.com/api/health). Render serves the API from `backend`. The allowed Pages origin is `https://abdurrah0006.github.io`. Server credentials belong in Render environment settings.

Render’s free service sleeps after 15 minutes without traffic. Allow about a minute for the first request. The frontend shows a connection message with a retry option.

## Database storage

The API reports its storage mode at [the health endpoint](https://pet-connect-api.onrender.com/api/health). A 503 means the database connection is unavailable. Use fictional data only. Local file uploads can be lost when Render restarts.

For the hosted Atlas setup, save these backend environment variables in Render. Keep credentials out of Git and the Pages build.

- Set `DEMO_DATABASE` to `atlas`.
- Set `MONGO_URI` to the Atlas SRV connection string with `/portfolio_pet_connect` before the query string. Grant the service user `readWrite` on that database only.
- Set `JWT_SECRET` to a unique, stable random secret.

The existing Render command `npm run demo` connects directly to the configured database. With Atlas selected, missing or mismatched settings stop startup. In `persistent` mode, records survive service sleep and redeploys. Temporary mode requires `DEMO_DATABASE=temporary` with no URI and discards its records on restart. Switching modes starts with the contents of the destination database. It does not copy the temporary demo records.

## Implementation notes

Moving the API to another host changes where uploaded images live. I resolved media paths against the API origin.

I learned to treat the identity of a post, its author and the location of its media as separate concerns.

## More screenshots

![PetConnect view 2](screenshots/view-1.webp)

![PetConnect view 3](screenshots/view-2.webp)

## Deployment

The Pages workflow publishes from `main`. [View the workflow](.github/workflows/pages.yml).
