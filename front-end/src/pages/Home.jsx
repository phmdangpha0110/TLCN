import React, { useEffect, useMemo, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { api, API_BASE } from "../lib/api";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeGenre, setActiveGenre] = useState("");

  useEffect(() => {
    const s1 = document.createElement("script");
    s1.src = "https://cdn.botpress.cloud/webchat/v3.4/inject.js";
    s1.async = true;
    document.body.appendChild(s1);

    const s2 = document.createElement("script");
    s2.src =
      "https://files.bpcontent.cloud/2025/12/06/04/20251206044628-DXDO91RJ.js";
    s2.defer = true;
    document.body.appendChild(s2);

    return () => {
      document.body.removeChild(s1);
      document.body.removeChild(s2);
    };
  }, []);

  const [genres, setGenres] = useState([]);
  const [posters, setPosters] = useState([]);
  const [allNovels, setAllNovels] = useState([]);

  const [loading, setLoading] = useState(true);
  const [loadingGenres, setLoadingGenres] = useState(true);
  const [loadingNovels, setLoadingNovels] = useState(true);
  const [err, setErr] = useState("");

  const pickArray = (res) => {
    if (Array.isArray(res)) return res;
    if (res && Array.isArray(res.items)) return res.items;
    if (res && Array.isArray(res.data)) return res.data;
    return [];
  };

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setErr("");

    Promise.all([api.getGenres(), api.getPosters()])
      .then(([genresRes, postersRes]) => {
        if (!mounted) return;

        const rawGenres = pickArray(genresRes);
        const normGenres = rawGenres
          .map((g) => (typeof g === "string" ? g : g?.name || g?.title || ""))
          .filter(Boolean);

        const rawPosters = pickArray(postersRes);
        const normPosters = rawPosters
          .map((p) => ({
            id: p._id || p.id || String(Math.random()),
            title: p.title || "",
            image: p.image || p.url || "",
            link: p.link || "/",
            order: p.order ?? 0,
          }))
          .sort((a, b) => a.order - b.order);

        setGenres(normGenres);
        setPosters(normPosters);
        setLoadingGenres(false);
      })
      .catch((e) => {
        if (!mounted) return;
        setErr(e.message || "Lỗi tải dữ liệu");
        setLoadingGenres(false);
      })
      .finally(() => setLoading(false));

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    setLoadingNovels(true);
    setErr("");

    fetch(new URL("/api/novels", API_BASE || window.location.origin))
      .then((r) => r.json())
      .then((res) => {
        if (!mounted) return;
        const rows = pickArray(res);

        const norm = rows.map((n) => ({
          id: n._id || n.id,
          title: n.title || "",
          cover: n.cover || n.image || "",
          genre: n.genre || n.genreName || "",
          authorName:
            n.authorName ||
            (typeof n.author === "string" ? n.author : n?.author?.name) ||
            "",
        }));

        setAllNovels(norm);

        setGenres((prev) => {
          if (prev && prev.length) return prev;
          const s = Array.from(new Set(norm.map((x) => x.genre).filter(Boolean)));
          return s.sort((a, b) => a.localeCompare(b, "vi"));
        });
      })
      .catch((e) => {
        if (!mounted) return;
        setErr(e.message || "Lỗi tải truyện");
      })
      .finally(() => setLoadingNovels(false));

    return () => {
      mounted = false;
    };
  }, []);

  const byGenre = useMemo(() => {
    const q = query.trim().toLowerCase();

    const src = q
      ? allNovels.filter(
          (n) =>
            n.title.toLowerCase().includes(q) ||
            n.authorName.toLowerCase().includes(q) ||
            n.genre.toLowerCase().includes(q)
        )
      : allNovels;

    const grouped = src.reduce((m, n) => {
      const g = n.genre || "Khác";
      if (!m[g]) m[g] = [];
      m[g].push(n);
      return m;
    }, {});

    const ordered = {};
    (genres.length ? genres : Object.keys(grouped)).forEach((g) => {
      const list = grouped[g] || [];
      ordered[g] = q ? list : list.slice(0, 5);
    });

    return ordered;
  }, [allNovels, genres, query]);

  const visibleGenres = useMemo(() => {
    const baseGenres = genres.length ? genres : Object.keys(byGenre);
    if (activeGenre) return baseGenres.filter((g) => g === activeGenre);
    return baseGenres;
  }, [genres, byGenre, activeGenre]);

  const totalFound = useMemo(
    () => Object.values(byGenre).reduce((acc, arr) => acc + (arr?.length || 0), 0),
    [byGenre]
  );

  return (
    <>
      <Header onSearch={(kw) => setQuery(kw || "")} />

      <main className="min-h-screen bg-slate-100 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          {/* Hero / Slider */}
          <section className="rounded-3xl border border-slate-200 bg-white p-3 sm:p-4 shadow-sm">
            <Swiper
              spaceBetween={20}
              slidesPerView={1}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              loop
              modules={[Autoplay]}
              className="rounded-2xl overflow-hidden"
            >
              {(posters || []).map((poster) => (
                <SwiperSlide key={poster.id}>
                  <Link to={poster.link || "/"} className="block relative group">
                    <img
                      src={poster.image}
                      alt={poster.title}
                      className="w-full h-64 sm:h-72 lg:h-80 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-900/40 to-transparent" />
                    <div className="absolute inset-0 flex items-end sm:items-center px-5 sm:px-8 py-6">
                      <div className="max-w-2xl">
                        <span className="inline-flex items-center rounded-full bg-white/12 px-3 py-1 text-xs font-medium tracking-wide text-slate-100 backdrop-blur-sm border border-white/10">
                          NỔI BẬT
                        </span>
                        <h2 className="mt-3 text-xl sm:text-3xl font-semibold text-white drop-shadow-md">
                          {poster.title}
                        </h2>
                      </div>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </section>

          {/* Genre filter horizontal */}
          {!query.trim() && (
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-800">
                  Thể loại truyện
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveGenre("")}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    activeGenre === ""
                      ? "border-slate-800 bg-slate-800 text-white"
                      : "border-slate-300 bg-slate-50 text-slate-700 hover:border-slate-400 hover:bg-slate-100"
                  }`}
                >
                  Tất cả
                </button>

                {visibleGenres.length > 0 || genres.length > 0
                  ? (genres.length ? genres : Object.keys(byGenre)).map((genre) => (
                      <button
                        key={genre}
                        type="button"
                        onClick={() => setActiveGenre(genre)}
                        className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                          activeGenre === genre
                            ? "border-slate-800 bg-slate-800 text-white"
                            : "border-slate-300 bg-slate-50 text-slate-700 hover:border-slate-400 hover:bg-slate-100"
                        }`}
                      >
                        {genre}
                      </button>
                    ))
                  : null}
              </div>
            </section>
          )}

          {err && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-rose-700 shadow-sm">
              {err}
            </div>
          )}

          <div className="space-y-6">
            {loadingGenres && (
              <div className="grid grid-cols-1 gap-6">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm"
                  >
                    <div className="animate-pulse">
                      <div className="h-6 w-48 bg-slate-200 rounded mb-4" />
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <div
                            key={j}
                            className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                          >
                            <div className="h-64 rounded-xl bg-slate-200/80" />
                            <div className="mt-3 h-4 w-3/4 rounded bg-slate-200/80" />
                            <div className="mt-2 h-3 w-1/2 rounded bg-slate-200/80" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loadingGenres &&
              visibleGenres.map((genre) => {
                const list = byGenre[genre] || [];
                if (query.trim() && list.length === 0) return null;

                return (
                  <section
                    key={genre}
                    className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm"
                  >
                    <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
                      <div className="flex items-center gap-3">
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                        <h3 className="text-lg sm:text-xl font-semibold text-slate-800">
                          {genre}
                          <span className="ml-2 text-sm font-normal text-slate-500">
                            ({list.length})
                          </span>
                        </h3>
                      </div>

                      {!query.trim() && (
                        <Link
                          to={`/category/${encodeURIComponent(genre)}`}
                          className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-900 transition"
                        >
                          Xem tất cả
                          <span aria-hidden="true">→</span>
                        </Link>
                      )}
                    </div>

                    {loadingNovels && !query.trim() && (!list || list.length === 0) ? (
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 animate-pulse">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <div
                            key={j}
                            className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                          >
                            <div className="h-64 rounded-xl bg-slate-200/80" />
                            <div className="mt-3 h-4 w-3/4 rounded bg-slate-200/80" />
                            <div className="mt-2 h-3 w-1/2 rounded bg-slate-200/80" />
                          </div>
                        ))}
                      </div>
                    ) : list.length === 0 ? (
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-slate-600">
                        Không có truyện phù hợp trong “{genre}”.
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                        {list.map((novel) => (
                          <Link
                            key={novel.id}
                            to={`/novel/${novel.id}`}
                            className="group block rounded-2xl border border-slate-200 bg-white p-3 shadow-sm hover:-translate-y-1 hover:shadow-md transition duration-300"
                          >
                            <div className="overflow-hidden rounded-xl bg-slate-100">
                              <img
                                src={novel.cover}
                                alt={novel.title}
                                className="h-64 sm:h-72 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                              />
                            </div>

                            <p className="mt-3 line-clamp-2 text-base font-semibold text-slate-800">
                              {novel.title}
                            </p>
                            <p className="mt-1 truncate text-sm text-slate-500">
                              {novel.authorName || ""}
                            </p>
                          </Link>
                        ))}
                      </div>
                    )}
                  </section>
                );
              })}

            {query.trim() && totalFound === 0 && !loadingNovels && (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600 shadow-sm">
                Không tìm thấy kết quả cho từ khóa “{query}”.
              </div>
            )}

            {!loadingGenres && !query.trim() && activeGenre && (byGenre[activeGenre] || []).length === 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600 shadow-sm">
                Không có truyện trong thể loại “{activeGenre}”.
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}