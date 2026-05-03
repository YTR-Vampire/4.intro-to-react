import { useEffect, useState } from "react";
type Post = Readonly<{ id: number; title: string; body: string }>;
export function PostsList() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/posts")
  .then(res => res.json())
  .then(data => {
    setPosts(data);
    setLoading(false);
});
} , []);

if (loading) return <p>Loading…</p>;
return (
<ul className="space-y-2 p-4">
    {posts.map(p => (
        <li key={p.id} className="rounded-md border border-gray-200 bg-white p-3">
    {p.title}
    </li>
    ))}
</ul> );
}