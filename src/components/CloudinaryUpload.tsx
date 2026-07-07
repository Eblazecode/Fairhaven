"use client";

import { useState } from "react";

export function CloudinaryUpload({ value, onChange }: { value?: string; onChange: (url: string) => void }) {
  const [loading, setLoading] = useState(false);
  async function upload(file: File) {
    setLoading(true);
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "dkx8fx96z";
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "fairhaven_unsigned";
    const body = new FormData();
    body.append("file", file);
    body.append("upload_preset", uploadPreset);
    const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, { method: "POST", body });
    const data = await response.json();
    setLoading(false);
    if (data.secure_url) onChange(data.secure_url);
  }
  return (
    <div className="rounded-md border border-slate-200 p-3">
      <input type="file" accept="image/*" onChange={(event) => event.target.files?.[0] && upload(event.target.files[0])} />
      {loading && <p className="mt-2 text-sm text-teal">Uploading to Cloudinary...</p>}
      {value && <img src={value} alt="Uploaded preview" className="mt-3 h-28 w-full rounded object-cover" />}
    </div>
  );
}

