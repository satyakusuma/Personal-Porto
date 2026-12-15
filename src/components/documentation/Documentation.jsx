import {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ChevronLeft,
  ChevronRight,
  Images,
  List,
  Search,
  X,
} from "lucide-react";
import {
  CLASS_DOCUMENTATIONS,
  DOCUMENTATION_TOPICS,
} from "../../data/classDocumentations";
import { handleSpotlightMove } from "../../hooks/useScrollReveal";

const BENTO_ROLES = [
  { role: "excel", photoIdx: 0 },
  { role: "ai", photoIdx: 0 },
  { role: "sql", photoIdx: 0 },
];

const TOPIC_LABELS = {
  All: "All tracks",
  "AI & Prompt Engineering": "AI & Prompt",
  "Data Analytics & BI": "Data & BI",
  "Python & Machine Learning": "Python & ML",
  "Database & SQL": "Database & SQL",
  "Web & Systems Dev": "Web & Systems",
  "IT Service Management": "IT Service",
};

const INITIAL_GALLERY_COUNT = 9;

const getSessionLogo = (session) => {
  const t = session.title.toLowerCase();
  if (t.includes("power bi")) return "/logos/powerbi.svg";
  if (t.includes("excel")) return "/logos/excel.svg";
  if (t.includes("prompt") || t.includes("ai tools"))
    return "/logos/promptai.svg";
  if (t.includes("pembelajaran mesin")) return "/logos/scikit.svg";
  if (t.includes("python")) return "/logos/python.svg";
  if (t.includes("postgresql")) return "/logos/postgresql.svg";
  if (t.includes("sql server")) return "/logos/sqlserver.svg";
  if (t.includes("laravel")) return "/logos/laravel.svg";
  if (t.includes("asp.net")) return "/logos/dotnet.svg";
  if (t.includes("rust")) return "/logos/rust.svg";
  if (t.includes("golang")) return "/logos/golang.svg";
  if (t.includes("analisa data")) return "/logos/powerbi.svg";
  return null;
};

const Documentation = () => {
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState("gallery");
  const [showAll, setShowAll] = useState(false);
  const [previewIndices, setPreviewIndices] = useState({});
  const [activeLightbox, setActiveLightbox] = useState(null);

  const deferredQuery = useDeferredValue(query);
  const openerRef = useRef(null);
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  const bentoItems = useMemo(() => {
    return BENTO_ROLES.map((spec) => {
      const session = CLASS_DOCUMENTATIONS.find(
        (item) => item.featuredRole === spec.role,
      );
      if (!session || !session.photos.length) return null;
      const photo = session.photos[spec.photoIdx] || session.photos[0];
      return { session, photo, photoIdx: spec.photoIdx };
    }).filter(Boolean);
  }, []);

  const topicCounts = useMemo(() => {
    const counts = { All: CLASS_DOCUMENTATIONS.length };
    for (const item of CLASS_DOCUMENTATIONS) {
      counts[item.topic] = (counts[item.topic] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredSessions = useMemo(() => {
    const normalized = deferredQuery.trim().toLowerCase();
    return CLASS_DOCUMENTATIONS.filter((item) => {
      const matchesTopic =
        selectedTopic === "All" || item.topic === selectedTopic;
      if (!matchesTopic) return false;
      if (!normalized) return true;
      return (
        item.title.toLowerCase().includes(normalized) ||
        item.institution.toLowerCase().includes(normalized) ||
        item.topic.toLowerCase().includes(normalized) ||
        item.dateDisplay.toLowerCase().includes(normalized)
      );
    });
  }, [selectedTopic, deferredQuery]);

  const isFiltered =
    selectedTopic !== "All" || deferredQuery.trim().length > 0;

  const visibleGallerySessions = useMemo(() => {
    if (isFiltered || showAll) return filteredSessions;
    return filteredSessions.slice(0, INITIAL_GALLERY_COUNT);
  }, [filteredSessions, isFiltered, showAll]);

  const filteredPhotoCount = useMemo(
    () =>
      filteredSessions.reduce((acc, item) => acc + item.photos.length, 0),
    [filteredSessions],
  );

  const openLightbox = (session, photoIndex, triggerEl) => {
    if (!session.photos.length) return;
    openerRef.current = triggerEl || document.activeElement;
    setActiveLightbox({ session, photoIndex });
  };

  const closeLightbox = () => {
    setActiveLightbox(null);
    if (openerRef.current && typeof openerRef.current.focus === "function") {
      requestAnimationFrame(() => {
        openerRef.current?.focus();
      });
    }
  };

  const stepPhoto = (delta) => {
    setActiveLightbox((prev) => {
      if (!prev) return null;
      const total = prev.session.photos.length;
      const nextIdx = (prev.photoIndex + delta + total) % total;
      return { ...prev, photoIndex: nextIdx };
    });
  };

  useEffect(() => {
    if (!activeLightbox) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        stepPhoto(1);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepPhoto(-1);
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeLightbox]);

  const currentPhoto = activeLightbox
    ? activeLightbox.session.photos[activeLightbox.photoIndex]
    : null;

  const leadBento = bentoItems[0];
  const stackBento = bentoItems.slice(1, 3);

  return (
    <section
      className="section"
      id="dokumentasi"
      aria-labelledby="dokumentasi-heading"
    >
      <div className="container">
        <div className="section-head section-head--split-rule" data-reveal>
          <h2 id="dokumentasi-heading" className="section-head__title">
            Class documentation archive
          </h2>
          <p className="section-head__lead">
            Thirty-two technical classes delivered across Bank Indonesia,
            regional development banks, ministries, and universities in 2025.
          </p>
        </div>

        {/* Asymmetric 3-Plate Bento Showcase (1 Tall Lead + 2 Stacked) */}
        {leadBento && (
          <div className="doc-bento">
            <figure
              className="doc-plate doc-plate--lead spotlight-card"
              data-reveal="left"
              onMouseMove={handleSpotlightMove}
            >
              <button
                type="button"
                className="doc-plate__trigger"
                onClick={(e) =>
                  openLightbox(
                    leadBento.session,
                    leadBento.photoIdx,
                    e.currentTarget,
                  )
                }
                aria-label={`Open ${leadBento.session.photos.length} photos from ${leadBento.session.title} at ${leadBento.session.institution}`}
              >
                <img
                  src={leadBento.photo.src}
                  width={leadBento.photo.width}
                  height={leadBento.photo.height}
                  loading="lazy"
                  alt={leadBento.photo.alt}
                  className="doc-plate__img"
                />
              </button>
              <figcaption className="doc-plate__caption">
                <span className="doc-plate__meta">
                  <span className="doc-plate__title">
                    {leadBento.session.title}
                  </span>
                  <span className="doc-plate__inst">
                    {leadBento.session.institution},{" "}
                    {leadBento.session.dateDisplay}
                  </span>
                </span>
                <span className="doc-plate__count">
                  {leadBento.session.photos.length} photos
                </span>
              </figcaption>
            </figure>

            <div className="doc-bento__stack">
              {stackBento.map((item, idx) => (
                <figure
                  key={item.session.id}
                  className="doc-plate spotlight-card"
                  data-reveal="right"
                  style={{ "--stagger": idx }}
                  onMouseMove={handleSpotlightMove}
                >
                  <button
                    type="button"
                    className="doc-plate__trigger"
                    onClick={(e) =>
                      openLightbox(item.session, item.photoIdx, e.currentTarget)
                    }
                    aria-label={`Open ${item.session.photos.length} photos from ${item.session.title} at ${item.session.institution}`}
                  >
                    <img
                      src={item.photo.src}
                      width={item.photo.width}
                      height={item.photo.height}
                      loading="lazy"
                      alt={item.photo.alt}
                      className="doc-plate__img"
                    />
                  </button>
                  <figcaption className="doc-plate__caption">
                    <span className="doc-plate__meta">
                      <span className="doc-plate__title">
                        {item.session.title}
                      </span>
                      <span className="doc-plate__inst">
                        {item.session.institution}, {item.session.dateDisplay}
                      </span>
                    </span>
                    <span className="doc-plate__count">
                      {item.session.photos.length} photos
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {/* Filterable 2025 Institutional Training Explorer */}
        <div className="ledger-sheet" data-reveal="scale">
          <div className="ledger-bar">
            <div className="ledger-bar__intro">
              <h3 className="ledger-bar__title">
                2025 institutional training ledger
              </h3>
              <p className="ledger-bar__sub">
                Hover thumbnails to preview frames inline, filter by curriculum
                track, or click any photograph for full-screen view.
              </p>
            </div>

            <div className="ledger-bar__controls">
              <div className="ledger-search">
                <label htmlFor="archive-search" className="visually-hidden">
                  Search classes by course or institution
                </label>
                <Search
                  size={16}
                  strokeWidth={1.75}
                  className="ledger-search__icon"
                  aria-hidden="true"
                />
                <input
                  id="archive-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search course or institution"
                  className="ledger-search__input"
                />
              </div>

              <div
                className="view-switch"
                role="group"
                aria-label="Archive view mode"
              >
                <button
                  type="button"
                  className="view-switch__btn"
                  aria-pressed={viewMode === "gallery"}
                  onClick={() => setViewMode("gallery")}
                >
                  <Images size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>Photo gallery</span>
                </button>
                <button
                  type="button"
                  className="view-switch__btn"
                  aria-pressed={viewMode === "ledger"}
                  onClick={() => setViewMode("ledger")}
                >
                  <List size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>Ledger table</span>
                </button>
              </div>
            </div>
          </div>

          <div
            className="topic-tabs"
            role="tablist"
            aria-label="Filter training archive by topic"
          >
            {DOCUMENTATION_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                role="tab"
                aria-selected={selectedTopic === topic}
                className="topic-tab"
                onClick={() => setSelectedTopic(topic)}
              >
                <span>{TOPIC_LABELS[topic] || topic}</span>
                <span className="topic-tab__num">{topicCounts[topic] || 0}</span>
              </button>
            ))}
          </div>

          {filteredSessions.length === 0 ? (
            <div className="empty-state">
              <p>
                No classes match the current filter. Clear the search phrase or
                switch back to all tracks.
              </p>
              <button
                type="button"
                className="btn btn--quiet"
                onClick={() => {
                  setSelectedTopic("All");
                  setQuery("");
                }}
              >
                Reset filters
              </button>
            </div>
          ) : viewMode === "gallery" ? (
            <>
              <div
                key={`gallery-${selectedTopic}`}
                className="contact-sheet"
              >
                {visibleGallerySessions.map((session, idx) => {
                  const activeIdx = previewIndices[session.id] || 0;
                  const cover =
                    session.photos[activeIdx] || session.photos[0];
                  const logo = getSessionLogo(session);

                  return (
                    <article
                      key={session.id}
                      className="sheet-item spotlight-card"
                      onMouseMove={handleSpotlightMove}
                    >
                      {cover ? (
                        <>
                          <button
                            type="button"
                            className="sheet-item__btn"
                            onClick={(e) =>
                              openLightbox(session, activeIdx, e.currentTarget)
                            }
                            aria-label={`Open gallery for ${session.title} at ${session.institution}`}
                          >
                            <img
                              key={cover.src}
                              src={cover.src}
                              width={cover.width}
                              height={cover.height}
                              loading={idx < 6 ? "eager" : "lazy"}
                              alt={cover.alt}
                              className="sheet-item__img"
                            />
                          </button>
                          {session.photos.length > 1 && (
                            <div
                              className="sheet-item__strip"
                              aria-label={`Preview photos for ${session.title}`}
                            >
                              {session.photos.map((photo, pIdx) => (
                                <button
                                  key={photo.src}
                                  type="button"
                                  className="sheet-item__mini"
                                  aria-current={
                                    pIdx === activeIdx ? "true" : undefined
                                  }
                                  onMouseEnter={() =>
                                    setPreviewIndices((prev) => ({
                                      ...prev,
                                      [session.id]: pIdx,
                                    }))
                                  }
                                  onFocus={() =>
                                    setPreviewIndices((prev) => ({
                                      ...prev,
                                      [session.id]: pIdx,
                                    }))
                                  }
                                  onClick={(e) =>
                                    openLightbox(session, pIdx, e.currentTarget)
                                  }
                                  aria-label={`Open photo ${pIdx + 1} of ${session.photos.length} for ${session.title}`}
                                >
                                  <img
                                    src={photo.src}
                                    width={photo.width}
                                    height={photo.height}
                                    loading="lazy"
                                    alt=""
                                  />
                                </button>
                              ))}
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="sheet-item__record-only">
                          Session record (no photos uploaded)
                        </div>
                      )}

                      <div className="sheet-item__body">
                        <h4 className="sheet-item__title">{session.title}</h4>
                        <p className="sheet-item__inst">
                          {session.institution}
                        </p>
                        <span className="doc-tech-tag">
                          {logo && (
                            <img
                              src={logo}
                              width="15"
                              height="15"
                              loading="lazy"
                              alt=""
                              className="doc-tech-tag__logo"
                            />
                          )}
                          <span>{session.topic}</span>
                        </span>
                        <div className="sheet-item__foot">
                          <time dateTime={session.isoDate}>
                            {session.dateDisplay}
                          </time>
                          <span className="sheet-item__photos">
                            {session.photos.length > 0
                              ? `${session.photos.length} ${
                                  session.photos.length === 1
                                    ? "photo"
                                    : "photos"
                                }`
                              : "Record only"}
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {!isFiltered &&
                filteredSessions.length > INITIAL_GALLERY_COUNT && (
                  <div className="archive-more">
                    <button
                      type="button"
                      className="btn btn--quiet"
                      onClick={() => setShowAll((prev) => !prev)}
                    >
                      {showAll
                        ? `Show featured ${INITIAL_GALLERY_COUNT} classes`
                        : `Show all ${filteredSessions.length} classes (${filteredPhotoCount} photos)`}
                    </button>
                  </div>
                )}
            </>
          ) : (
            <div
              key={`ledger-${selectedTopic}`}
              className="ledger-table-wrap"
            >
              <table className="ledger-table">
                <thead>
                  <tr>
                    <th scope="col">No.</th>
                    <th scope="col">Photos</th>
                    <th scope="col">Course</th>
                    <th scope="col">Institution</th>
                    <th scope="col" className="col-num">
                      Date
                    </th>
                    <th scope="col" className="col-num">
                      Gallery
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSessions.map((session) => (
                    <tr key={session.id}>
                      <td className="col-index">{session.index}</td>
                      <td className="col-thumbs">
                        {session.photos.length > 0 ? (
                          <div className="ledger-thumbs">
                            {session.photos.slice(0, 3).map((photo, pIdx) => (
                              <button
                                key={photo.src}
                                type="button"
                                className="ledger-thumb-btn"
                                onClick={(e) =>
                                  openLightbox(session, pIdx, e.currentTarget)
                                }
                                aria-label={`Open photo ${pIdx + 1} for ${session.title}`}
                              >
                                <img
                                  src={photo.src}
                                  width={photo.width}
                                  height={photo.height}
                                  loading="lazy"
                                  alt=""
                                />
                              </button>
                            ))}
                          </div>
                        ) : (
                          <span className="ledger-none">None</span>
                        )}
                      </td>
                      <td className="col-course">
                        <span className="ledger-course__name">
                          {session.title}
                        </span>
                        <span className="ledger-course__topic">
                          {session.topic}
                        </span>
                      </td>
                      <td className="col-inst">{session.institution}</td>
                      <td className="col-date">
                        <time dateTime={session.isoDate}>
                          {session.dateDisplay}
                        </time>
                      </td>
                      <td className="col-action">
                        {session.photos.length > 0 ? (
                          <button
                            type="button"
                            className="ledger-open-btn"
                            onClick={(e) =>
                              openLightbox(session, 0, e.currentTarget)
                            }
                            aria-label={`View ${session.photos.length} photos for ${session.title} at ${session.institution}`}
                          >
                            <Images
                              size={16}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span>
                              {session.photos.length}{" "}
                              {session.photos.length === 1 ? "photo" : "photos"}
                            </span>
                          </button>
                        ) : (
                          <span className="ledger-none">Record only</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="ledger-foot">
            <span>
              Showing{" "}
              <strong className="ledger-foot__count">
                {viewMode === "gallery"
                  ? visibleGallerySessions.length
                  : filteredSessions.length}
              </strong>{" "}
              of{" "}
              <strong className="ledger-foot__count">
                {CLASS_DOCUMENTATIONS.length}
              </strong>{" "}
              recorded classes
            </span>
            <span className="ledger-foot__count">
              {filteredPhotoCount} photographs indexed
            </span>
          </div>
        </div>
      </div>

      {/* Accessible Photo Gallery Lightbox */}
      {activeLightbox && currentPhoto && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <div className="lightbox__panel" ref={dialogRef}>
            <div className="lightbox__header">
              <div>
                <h3 id="lightbox-title" className="lightbox__title">
                  {activeLightbox.session.title}
                </h3>
                <div className="lightbox__meta">
                  <span>{activeLightbox.session.institution}</span>
                  <time
                    className="lightbox__date"
                    dateTime={activeLightbox.session.isoDate}
                  >
                    {activeLightbox.session.dateDisplay}
                  </time>
                  <span>{activeLightbox.session.locationNote}</span>
                </div>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="btn btn--quiet btn--icon"
                onClick={closeLightbox}
                aria-label="Close photo gallery"
              >
                <X size={20} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="lightbox__stage">
              <img
                key={currentPhoto.src}
                src={currentPhoto.src}
                width={currentPhoto.width}
                height={currentPhoto.height}
                alt={currentPhoto.alt}
                className="lightbox__img"
              />
            </div>

            <div className="lightbox__footer">
              <div
                className="lightbox__thumbs"
                aria-label="Session photo thumbnails"
              >
                {activeLightbox.session.photos.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    className="lightbox__thumb"
                    aria-current={
                      idx === activeLightbox.photoIndex ? "true" : undefined
                    }
                    aria-label={`View photo ${idx + 1} of ${activeLightbox.session.photos.length}`}
                    onClick={() =>
                      setActiveLightbox((prev) => ({
                        ...prev,
                        photoIndex: idx,
                      }))
                    }
                  >
                    <img
                      src={photo.src}
                      width={photo.width}
                      height={photo.height}
                      alt=""
                    />
                  </button>
                ))}
              </div>

              <div className="lightbox__nav">
                <button
                  type="button"
                  className="btn btn--quiet btn--icon"
                  onClick={() => stepPhoto(-1)}
                  disabled={activeLightbox.session.photos.length <= 1}
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={20} strokeWidth={1.75} aria-hidden="true" />
                </button>
                <span className="lightbox__counter" aria-live="polite">
                  {activeLightbox.photoIndex + 1} /{" "}
                  {activeLightbox.session.photos.length}
                </span>
                <button
                  type="button"
                  className="btn btn--quiet btn--icon"
                  onClick={() => stepPhoto(1)}
                  disabled={activeLightbox.session.photos.length <= 1}
                  aria-label="Next photo"
                >
                  <ChevronRight
                    size={20}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Documentation;
