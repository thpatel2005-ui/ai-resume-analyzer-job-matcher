import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api.js';

export default function NewsDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  useEffect(() => {
    api.get(`/news/${id}`).then((res) => setItem(res.data)).catch(() => setItem(null));
  }, [id]);
  if (!item) return <p>No news article loaded.</p>;
  return (
    <article className="mx-auto max-w-4xl">
      <Link className="mb-5 inline-flex text-sm font-semibold text-brand-700 dark:text-blue-300" to="/app/news">Back to News</Link>
      {item.image && <img className="h-80 w-full rounded-lg object-cover" src={item.image} alt="" />}
      <p className="mt-6 text-sm font-semibold uppercase text-brand-700 dark:text-blue-300">{item.category} · {item.source}</p>
      <h1 className="mt-3 text-4xl font-bold leading-tight">{item.title}</h1>
      <p className="mt-2 text-sm text-slate-500">{new Date(item.published_at).toLocaleDateString()}</p>
      <p className="mt-8 text-lg leading-8 text-slate-700 dark:text-slate-300">{item.content}</p>
    </article>
  );
}
