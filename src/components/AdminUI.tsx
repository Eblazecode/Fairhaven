"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { CloudinaryUpload } from "./CloudinaryUpload";
import { RichTextEditor } from "./RichTextEditor";
import { Loader } from "./Loader";
import { adminNav, routeToResource } from "@/lib/adminMap";
import { useAnalyticsQuery, useCreateMutation, useDetailQuery, useListQuery, useLoginMutation, useRemoveMutation, useUpdateMutation } from "@/store/api";

function isLoggedIn() {
  return typeof window !== "undefined" && Boolean(localStorage.getItem("fhmr_token"));
}

export function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="container grid gap-6 py-8 lg:grid-cols-[260px_1fr]">
        <aside className="card h-fit p-5">
          <Link href="/admin/dashboard" className="mb-6 block text-xl font-black text-navy">FHMR® Admin</Link>
          <nav className="grid gap-2 text-sm font-bold text-muted">
            <Link href="/admin/dashboard" className="rounded px-3 py-2 hover:bg-lightbg">Dashboard</Link>
            {adminNav.map((item) => <Link key={item.route} href={`/admin/${item.route}`} className="rounded px-3 py-2 hover:bg-lightbg">{item.label}</Link>)}
          </nav>
        </aside>
        <section>{children}</section>
      </div>
    </div>
  );
}

export function LoginPage() {
  const router = useRouter();
  const [login, state] = useLoginMutation();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget)) as { email: string; password: string };
    try {
      const result = await login(body).unwrap();
      localStorage.setItem("fhmr_token", result.token);
      toast.success("Logged in");
      router.push("/admin/dashboard");
    } catch {
      toast.error("Invalid email or password");
    }
  }
  return <div className="grid min-h-screen place-items-center bg-navy p-5"><form onSubmit={submit} className="card w-full max-w-md p-8"><h1 className="display text-3xl font-black text-navy">Admin Login</h1><input name="email" type="email" required placeholder="Email" className="mt-6 w-full rounded border p-3" /><input name="password" type="password" required placeholder="Password" className="mt-4 w-full rounded border p-3" /><button disabled={state.isLoading} className="mt-6 w-full rounded bg-teal py-3 font-bold text-white">Login</button></form></div>;
}

export function DashboardPage() {
  const { data, isLoading } = useAnalyticsQuery();
  const cards = [
    ["Page Views", data?.pageViews],
    ["Contacts", data?.contacts],
    ["Appointments", data?.appointments],
    ["Services", data?.services],
    ["Blog Posts", data?.posts],
    ["Events", data?.events],
    ["Partners", data?.partners],
    ["Certifications", data?.certifications]
  ];
  if (!isLoggedIn()) return <LoginGate />;
  return <AdminLayout>{isLoading ? <Loader /> : <><h1 className="display mb-6 text-4xl font-black text-navy">Dashboard Overview</h1><div className="grid gap-5 md:grid-cols-4">{cards.map(([label, value]) => <div key={label} className="card p-6"><p className="text-sm font-bold text-muted">{label}</p><b className="mt-3 block text-3xl text-navy">{value ?? 0}</b></div>)}</div><div className="card mt-6 p-6"><h2 className="font-black text-navy">Top Pages</h2><div className="mt-4 grid gap-2 text-sm text-muted">{(data?.topPages || []).map((page: any) => <div key={page._id} className="flex justify-between border-b py-2"><span>{page._id || "/"}</span><b>{page.views}</b></div>)}</div></div></>}</AdminLayout>;
}

export function ResourceList({ route }: { route: string }) {
  const config = routeToResource[route];
  const { data, isLoading } = useListQuery({ resource: config?.api || route, params: "limit=100" });
  const [remove] = useRemoveMutation();
  if (!isLoggedIn()) return <LoginGate />;
  if (!config) return <AdminLayout><div className="card p-8">Unknown resource.</div></AdminLayout>;
  async function deleteItem(id: string) {
    if (!confirm("Delete this item?")) return;
    await remove({ resource: config.api, id });
    toast.success("Deleted");
  }
  return <AdminLayout><div className="mb-6 flex items-center justify-between"><h1 className="display text-4xl font-black text-navy">{config.label}</h1><Link href={`/admin/${route}/create`} className="rounded bg-teal px-5 py-3 font-bold text-white">Create</Link></div>{isLoading ? <Loader /> : <div className="card overflow-hidden"><table className="w-full text-left text-sm"><thead className="bg-lightbg text-muted"><tr><th className="p-4">Title</th><th className="p-4">Status</th><th className="p-4 text-right">Actions</th></tr></thead><tbody>{(data?.items || []).map((item: any) => <tr key={item._id} className="border-t"><td className="p-4 font-bold text-navy">{item[config.titleField] || item.title || item.name}</td><td className="p-4 text-muted">{item.status || (item.published === false ? "unpublished" : "published")}</td><td className="p-4 text-right"><Link className="mr-4 font-bold text-teal" href={`/admin/${route}/update/${item._id}`}>Edit</Link><button className="font-bold text-red-600" onClick={() => deleteItem(item._id)}>Delete</button></td></tr>)}</tbody></table></div>}</AdminLayout>;
}

export function ResourceForm({ route, id }: { route: string; id?: string }) {
  const config = routeToResource[route];
  const router = useRouter();
  const detail = useDetailQuery({ resource: config?.api || route, slug: id || "" }, { skip: !id || !config });
  const [create] = useCreateMutation();
  const [update] = useUpdateMutation();
  const [form, setForm] = useState<Record<string, any>>({});
  const item = detail.data?.item;
  const value = useMemo(() => ({ ...(item || {}), ...form }), [item, form]);
  if (!isLoggedIn()) return <LoginGate />;
  if (!config) return <AdminLayout><div className="card p-8">Unknown resource.</div></AdminLayout>;
  if (id && detail.isLoading) return <Loader />;
  function set(key: string, next: any) { setForm((prev) => ({ ...prev, [key]: next })); }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const raw = Object.fromEntries(new FormData(event.currentTarget));
    const body = { ...value, ...raw };
    if (body.tags && typeof body.tags === "string") body.tags = body.tags.split(",").map((tag: string) => tag.trim()).filter(Boolean);
    if (id) await update({ resource: config.api, id, body }).unwrap();
    else await create({ resource: config.api, body }).unwrap();
    toast.success("Saved");
    router.push(`/admin/${route}`);
  }
  const titleValue = value[config.titleField] || "";
  const summaryField = config.summaryField || "summary";
  return <AdminLayout><h1 className="display mb-6 text-4xl font-black text-navy">{id ? "Update" : "Create"} {config.label}</h1><form onSubmit={submit} className="card grid gap-5 p-7"><Field name={config.titleField} label={config.titleField === "question" ? "Question" : "Title / Name"} value={titleValue} onChange={set} required /><Field name="slug" label="Slug" value={value.slug || ""} onChange={set} /><Field name={summaryField} label="Summary / Short Description" value={value[summaryField] || ""} onChange={set} textarea />{config.imageField && <div><label className="mb-2 block text-sm font-bold uppercase text-muted">Image / Logo</label><CloudinaryUpload value={value[config.imageField]} onChange={(url) => set(config.imageField!, url)} /><input type="hidden" name={config.imageField} value={value[config.imageField] || ""} /></div>}{config.richField && <div><label className="mb-2 block text-sm font-bold uppercase text-muted">Rich Content</label><RichTextEditor value={value[config.richField] || ""} onChange={(html) => set(config.richField!, html)} /><input type="hidden" name={config.richField} value={value[config.richField] || ""} /></div>}<div className="grid gap-4 md:grid-cols-3"><Field name="category" label="Category" value={value.category || ""} onChange={set} /><Field name="status" label="Status" value={value.status || "published"} onChange={set} /><Field name="tags" label="Tags comma separated" value={(value.tags || []).join?.(", ") || value.tags || ""} onChange={set} /></div><div className="grid gap-4 md:grid-cols-2"><Field name="seo.metaTitle" label="Meta Title" value={value.seo?.metaTitle || ""} onChange={set} /><Field name="seo.metaDescription" label="Meta Description" value={value.seo?.metaDescription || ""} onChange={set} /></div><button className="rounded bg-teal px-6 py-4 font-bold text-white">Save</button></form></AdminLayout>;
}

function Field({ name, label, value, onChange, textarea, required }: { name: string; label: string; value: string; onChange: (key: string, value: string) => void; textarea?: boolean; required?: boolean }) {
  const props = { name, value, required, placeholder: label, onChange: (event: any) => onChange(name, event.target.value), className: "w-full rounded border border-slate-200 p-3" };
  return <label><span className="mb-2 block text-sm font-bold uppercase text-muted">{label}</span>{textarea ? <textarea rows={4} {...props} /> : <input {...props} />}</label>;
}

function LoginGate() {
  return <div className="grid min-h-screen place-items-center bg-lightbg p-5"><div className="card p-8 text-center"><h1 className="display text-3xl font-black text-navy">Admin Access Required</h1><Link href="/admin/login" className="mt-5 inline-block rounded bg-teal px-5 py-3 font-bold text-white">Login</Link></div></div>;
}
