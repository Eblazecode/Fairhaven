# Fairhaven Frontend

Next.js App Router frontend and admin dashboard for Fair Haven Multi Resources Limited.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

The frontend expects the backend API at `NEXT_PUBLIC_API_URL`.

Cloudinary uploads are direct unsigned uploads using:

- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
- `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`

Admin URLs follow this pattern:

- `/admin/blog`
- `/admin/blog/create`
- `/admin/blog/update/:id`
- same structure for services, partners, certifications, projects, events, gallery, FAQ, hero, and media.

