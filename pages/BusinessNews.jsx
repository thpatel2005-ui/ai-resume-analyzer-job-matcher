import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api.js';
import PageHeader from '../components/PageHeader.jsx';

const categories = ['All', 'Finance', 'Technology', 'Stock Market', 'Economy', 'Startups', 'AI'];
export default function BusinessNews() {
  const [news, setNews] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/news', { params: { category, search } }).then((res) => setNews(res.data)).catch(() => setNews([]));
  }, [category, search]);

  const trending = useMemo(() => news.slice(0, 3), [news]);

  return (
    <>
      <PageHeader eyebrow="Business News" title="Latest market and career-relevant business updates">Search finance, technology, stock market, economy, startup, and AI stories from a dashboard built for fast scanning.</PageHeader>
      <div className="panel mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <input className="input lg:max-w-sm" placeholder="Search news" value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className="flex gap-2 overflow-x-auto">
          {categories.map((item) => <button key={item} className={`rounded-lg px-4 py-2 text-sm font-semibold ${category === item ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-200'}`} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
      </div>
      <div className="mb-6 rounded-lg bg-slate-950 p-6 text-white">
        <p className="text-sm font-semibold text-blue-200">Trending News</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {trending.length ? trending.map((item) => <Link to={`/app/news/${item.id}`} className="rounded-lg bg-white/10 p-4 transition hover:bg-white/15" key={item.id}>{item.title}</Link>) : <p className="text-sm text-blue-100">No trending news loaded.</p>}
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {news.map((item) => (
          <article key={item.id} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            {item.image && <img className="h-48 w-full object-cover" src={item.image} alt="" />}
            <div className="p-5">
              <div className="mb-3 flex items-center justify-between text-xs font-semibold uppercase text-slate-500">
                <span>{item.source}</span><span>{new Date(item.published_at).toLocaleDateString()}</span>
              </div>
              <h2 className="text-lg font-bold leading-6">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">{item.content?.slice(0, 120)}...</p>
              <Link className="mt-5 inline-flex font-semibold text-brand-700 dark:text-blue-300" to={`/app/news/${item.id}`}>Read More</Link>
            </div>
          </article>
        ))}
        {!news.length && <p className="text-sm text-slate-500">No news articles loaded.</p>}
      </div>
    </>
  );
}
