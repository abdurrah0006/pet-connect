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

The hosted portfolio demo uses a temporary MongoDB instance. Use fictional data only. Records and local uploads can disappear when the service sleeps, restarts or redeploys. For persistent records configure MONGO_URI and a unique JWT_SECRET, use npm start and provide external storage for uploads. The render.yaml blueprint describes this persistent-database option.

## Implementation notes

Moving the API to another host changes where uploaded images live. I resolved media paths against the API origin.

I learned to treat the identity of a post, its author and the location of its media as separate concerns.

## More screenshots

![PetConnect view 2](screenshots/view-1.webp)

![PetConnect view 3](screenshots/view-2.webp)

## Deployment

The Pages workflow publishes from `main`. [View the workflow](.github/workflows/pages.yml).
