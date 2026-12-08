# Personal portfolio

A responsive single-page portfolio built with React and Vite.

## Get started

```sh
npm install
```

Copy `.env.example` to `.env` and configure the SMTP account and recipient, then
run the backend and Vite in separate terminals:

```sh
npm run server
npm run dev
```

The contact form sends messages through the Node.js/Express API. Set
`EMAIL_PROVIDER` to `gmail`, `outlook`, `icloud`, or `custom`; add the account
credentials and a verified `CONTACT_TO_EMAIL` in `.env`. Use an app-specific
password for Gmail or iCloud. Outlook SMTP may require SMTP AUTH to be enabled.
Never commit `.env` or share its credentials.

The contact form uses Cloudflare Turnstile. Set `VITE_TURNSTILE_SITE_KEY` before
building the frontend and `TURNSTILE_SECRET_KEY` on the Node server. In local
development, the contact rate limit is in-memory; production requires
`REDIS_URL` for shared rate limiting. If the Node server is behind a trusted
reverse proxy, set `TRUST_PROXY_HOPS` to the exact number of trusted proxy hops.
Do not set it to `true`.

For production, build the frontend and run `npm start` on a Node.js host:

```sh
npm run build
npm start
```

Set `NODE_ENV=production` and configure Redis, Turnstile, and SMTP environment
variables on the host. The Node server serves both the built site and
`/api/contact`. A static-only host needs a separate Node.js deployment for the
API.

## Customize

- Replace `Your Name` and the sample biography in the relevant section component.
- Update the skills in `src/skills.jsx` and project examples in `src/projects.jsx`.
- Change the recipient address using `CONTACT_TO_EMAIL` in `.env`.
- Each section has its own component and stylesheet: `hero.jsx`/`hero.css`,
  `about.jsx`/`about.css`, `skills.jsx`/`skills.css`, and
  `contact.jsx`/`contact.css`. The header, project gallery, and footer each
  have dedicated component and stylesheet files too.
- Adjust shared styles in `src/App.css` and site-wide colors in `src/index.css`.

## Checks

```sh
npm run lint
npm run build
```
