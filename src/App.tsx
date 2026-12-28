
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Aperture,
  AudioLines,
  BookOpen,
  Bookmark,
  Camera,
  Check,
  ChevronDown,
  Clapperboard,
  Compass,
  Feather,
  Heart,
  Image,
  LayoutGrid,
  Menu,
  Music2,
  Palette,
  Plus,
  Search,
  Send,
  SlidersHorizontal,
  Sparkles,
  Video,
  X
} from 'lucide-react'

import './facebook-overrides.css'

type ArtForm =
  | 'All forms'
  | 'Visual art'
  | 'Music'
  | 'Photography'
  | 'Film & video'
  | 'Writing'
  | 'Design'
  | 'Dance & performance'
  | 'Craft'

type WorkLength = 'Short-form' | 'Long-form'

type Post = {
  id: number
  creator: string
  handle: string
  form: Exclude<ArtForm, 'All forms'>
  title: string
  description: string
  length: WorkLength
  time: string
  image: string
  likes: number
  tags: string[]
  following?: boolean
}

const forms: {
  name: ArtForm
  icon: typeof Palette
  note: string
}[] = [
  { name: 'All forms', icon: LayoutGrid, note: 'Every discipline' },
  { name: 'Visual art', icon: Palette, note: 'Painting, drawing, illustration' },
  { name: 'Music', icon: Music2, note: 'Songs, scores, sound' },
  { name: 'Photography', icon: Camera, note: 'Portrait, street, documentary' },
  { name: 'Film & video', icon: Clapperboard, note: 'Cinema, animation, video essays' },
  { name: 'Writing', icon: Feather, note: 'Fiction, poetry, essays' },
  { name: 'Design', icon: Aperture, note: 'Graphic, product, fashion, UI' },
  { name: 'Dance & performance', icon: AudioLines, note: 'Movement, theatre, live work' },
  { name: 'Craft', icon: Image, note: 'Ceramics, textiles, handmade' }
]

const initialPosts: Post[] = [
  {
    id: 1,
    creator: 'Mira Sen',
    handle: '@mirasen',
    form: 'Visual art',
    title: 'The quiet geometry of rain',
    description: 'Acrylic and graphite study of monsoon light, built slowly in layers.',
    length: 'Long-form',
    time: '8 min read',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1200&q=85',
    likes: 248,
    tags: ['painting', 'process'],
    following: true
  },
  {
    id: 2,
    creator: 'Arjun Dey',
    handle: '@arjundeymusic',
    form: 'Music',
    title: 'A room with no clocks',
    description: 'A 40-second piano sketch. An idea for a larger ambient composition.',
    length: 'Short-form',
    time: '0:40',
    image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=1200&q=85',
    likes: 186,
    tags: ['piano', 'ambient']
  },
  {
    id: 3,
    creator: 'Nadia Rahman',
    handle: '@nadiaframes',
    form: 'Photography',
    title: 'After the last tram',
    description: 'A small photographic essay about the city just after the rain.',
    length: 'Long-form',
    time: '12 photographs',
    image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85',
    likes: 392,
    tags: ['street', 'kolkata'],
    following: true
  },
  {
    id: 4,
    creator: 'Theo Martins',
    handle: '@theomakesfilms',
    form: 'Film & video',
    title: 'Small rituals, big mornings',
    description: 'A short observational film about the little routines that shape a day.',
    length: 'Short-form',
    time: '1:24',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=85',
    likes: 517,
    tags: ['short film', 'documentary']
  },
  {
    id: 5,
    creator: 'Ishita Bose',
    handle: '@ishitawrites',
    form: 'Writing',
    title: 'Letters to a disappearing river',
    description: 'An excerpt from an ongoing collection of linked short stories.',
    length: 'Long-form',
    time: '6 min read',
    image: 'https://images.unsplash.com/photo-1455390582262-044c593a2770?auto=format&fit=crop&w=1200&q=85',
    likes: 129,
    tags: ['fiction', 'literature']
  },
  {
    id: 6,
    creator: 'Leo Park',
    handle: '@leoparkdesign',
    form: 'Design',
    title: 'A typeface for forgotten signs',
    description: 'Early specimens from a display type experiment inspired by old shopfronts.',
    length: 'Short-form',
    time: '6 slides',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85',
    likes: 204,
    tags: ['typography', 'graphic design']
  },
  {
    id: 7,
    creator: 'Amara Okafor',
    handle: '@amarainmotion',
    form: 'Dance & performance',
    title: 'Body / city / rhythm',
    description: 'A movement study filmed in an empty rehearsal room.',
    length: 'Short-form',
    time: '0:58',
    image: 'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=1200&q=85',
    likes: 311,
    tags: ['movement', 'contemporary']
  },
  {
    id: 8,
    creator: 'Rafiq Ali',
    handle: '@rafiqatwork',
    form: 'Craft',
    title: 'Clay remembers the hand',
    description: 'A collection of small stoneware vessels and notes from the kiln.',
    length: 'Long-form',
    time: '9 objects',
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1200&q=85',
    likes: 167,
    tags: ['ceramics', 'process']
  }
]

const formCopy: Record<
  Exclude<ArtForm, 'All forms'>,
  { prompt: string; formats: string }
> = {
  'Visual art': {
    prompt: 'Share a painting, drawing, illustration, sculpture or art process.',
    formats: 'Artwork · Series · Sketchbook · Process'
  },
  Music: {
    prompt: 'Share a song, composition, performance, demo or sound experiment.',
    formats: 'Track · Album · Demo · Live session · Score'
  },
  Photography: {
    prompt: 'Share a photograph, photo story, documentary series or contact sheet.',
    formats: 'Single image · Photo essay · Series · Project'
  },
  'Film & video': {
    prompt: 'Share a film, animation, video essay, scene or behind-the-scenes work.',
    formats: 'Clip · Short film · Feature · Series · Video essay'
  },
  Writing: {
    prompt: 'Share a poem, story, essay, chapter, script or literary collection.',
    formats: 'Poem · Flash fiction · Story · Essay · Serial'
  },
  Design: {
    prompt: 'Share graphic, product, fashion, interaction or spatial design work.',
    formats: 'Concept · Case study · Prototype · Collection'
  },
  'Dance & performance': {
    prompt: 'Share choreography, rehearsal, theatre, movement or a live performance.',
    formats: 'Performance clip · Choreography · Rehearsal · Full work'
  },
  Craft: {
    prompt: 'Share ceramics, textiles, jewellery, woodworking or other handmade work.',
    formats: 'Object · Collection · Process · Tutorial'
  }
}

function App() {
  const [activeForm, setActiveForm] = useState<ArtForm>('All forms')
  const [tab, setTab] = useState<'Discover' | 'Explore' | 'Following'>('Discover')
  const [length, setLength] = useState<'All lengths' | WorkLength>('All lengths')
  const [search, setSearch] = useState('')

  const [liked, setLiked] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('creart-liked') || '[]') as number[]
    } catch {
      return []
    }
  })

  const [saved, setSaved] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('creart-saved') || '[]') as number[]
    } catch {
      return []
    }
  })

  const [posts, setPosts] = useState<Post[]>(() => {
    try {
      const stored = localStorage.getItem('creart-posts')
      return stored ? JSON.parse(stored) as Post[] : initialPosts
    } catch {
      return initialPosts
    }
  })

  const [studioOpen, setStudioOpen] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)

  const [form, setForm] = useState<Exclude<ArtForm, 'All forms'>>('Visual art')
  const [workLength, setWorkLength] = useState<WorkLength>('Short-form')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [workType, setWorkType] = useState('')
  const [fileName, setFileName] = useState('')
  const [preview, setPreview] = useState('')

  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    localStorage.setItem('creart-posts', JSON.stringify(posts))
  }, [posts])

  useEffect(() => {
    localStorage.setItem('creart-liked', JSON.stringify(liked))
  }, [liked])

  useEffect(() => {
    localStorage.setItem('creart-saved', JSON.stringify(saved))
  }, [saved])

  const visiblePosts = useMemo(() => posts.filter(post => {
    const matchesForm =
      activeForm === 'All forms' || post.form === activeForm

    const matchesLength =
      length === 'All lengths' || post.length === length

    const matchesTab =
      tab === 'Following'
        ? Boolean(post.following)
        : tab === 'Explore'
          ? post.length === 'Long-form'
          : true

    const term = search.toLowerCase().trim()

    const matchesSearch =
      !term ||
      [
        post.title,
        post.creator,
        post.handle,
        post.description,
        post.form,
        ...post.tags
      ].join(' ').toLowerCase().includes(term)

    return matchesForm && matchesLength && matchesTab && matchesSearch
  }), [posts, activeForm, length, tab, search])

  function toggle(
    id: number,
    list: number[],
    setter: (value: number[]) => void
  ) {
    setter(
      list.includes(id)
        ? list.filter(x => x !== id)
        : [...list, id]
    )
  }

  function publish() {
    if (!title.trim()) return

    const newPost: Post = {
      id: Date.now(),
      creator: 'You',
      handle: '@yourstudio',
      form,
      title: title.trim(),
      description: description.trim() || formCopy[form].prompt,
      length: workLength,
      time: workType || (
        workLength === 'Short-form' ? 'New work' : 'Full work'
      ),
      image: preview || 'https://images.unsplash.com/photo-1455390582262-044c593a2770?auto=format&fit=crop&w=1200&q=85',
      likes: 0,
      tags: [form.toLowerCase()]
    }

    setPosts(current => [newPost, ...current])
    setActiveForm(form)
    setTab('Discover')
    setLength('All lengths')
    setStudioOpen(false)

    setTitle('')
    setDescription('')
    setWorkType('')
    setFileName('')
    setPreview('')

    if (fileRef.current) {
      fileRef.current.value = ''
    }
  }

  const activeDescription =
    activeForm === 'All forms'
      ? 'A living collection of ideas, experiments and finished work.'
      : formCopy[activeForm].prompt

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
        <a
          className="brand"
          href="#"
          onClick={() => {
            setActiveForm('All forms')
            setTab('Discover')
          }}
        >
          <span className="brand-mark">
            <Sparkles size={19} />
          </span>
          <span>creart<span className="brand-period">.</span></span>
        </a>

        <div className="side-label">YOUR SPACE</div>

        <button
          className={`nav-link ${tab === 'Discover' ? 'selected' : ''}`}
          onClick={() => setTab('Discover')}
        >
          <Compass size={17} /> Discover
        </button>

        <button
          className={`nav-link ${tab === 'Explore' ? 'selected' : ''}`}
          onClick={() => setTab('Explore')}
        >
          <BookOpen size={17} /> Explore
        </button>

        <button
          className={`nav-link ${tab === 'Following' ? 'selected' : ''}`}
          onClick={() => setTab('Following')}
        >
          <Heart size={17} /> Following
        </button>

        <div className="side-label forms-label">
          EXPLORE BY ART FORM
        </div>

        <div className="form-nav">
          {forms.map(item => {
            const Icon = item.icon

            return (
              <button
                key={item.name}
                className={`form-link ${activeForm === item.name ? 'active' : ''}`}
                onClick={() => {
                  setActiveForm(item.name)
                  setMobileMenu(false)
                }}
              >
                <Icon size={16} />
                <span>{item.name}</span>
                {item.name === activeForm && <span className="active-dot" />}
              </button>
            )
          })}
        </div>

        <div className="sidebar-bottom">
          <div className="mini-profile">
            <div className="avatar avatar-you">Y</div>
            <div>
              <strong>Your studio</strong>
              <span>@yourstudio</span>
            </div>
            <ChevronDown size={15} />
          </div>

          <button
            className="studio-side"
            onClick={() => setStudioOpen(true)}
          >
            <Plus size={17} /> Create a post
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button
            className="icon-btn mobile-toggle"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle navigation menu"
          >
            <Menu size={20} />
          </button>

          <div className="breadcrumb">
            CREART COMMUNITY
            <span>/</span>
            <b>{activeForm.toUpperCase()}</b>
          </div>

          <div className="top-actions">
            <label className="searchbox">
              <Search size={16} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search creators and works"
                aria-label="Search creators and works"
              />
            </label>

            <button
              className="create-button"
              onClick={() => setStudioOpen(true)}
            >
              <Plus size={16} /> Create
            </button>

            <div className="avatar avatar-you top-avatar">Y</div>
          </div>
        </header>

        <section className="content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" />
                YOUR CREATIVE COMMUNITY
              </div>

              <h1>
                {activeForm === 'All forms' ? (
                  <>Your creative<br /><em>community.</em></>
                ) : (
                  <>{activeForm}<br /><em>in every form.</em></>
                )}
              </h1>

              <p className="intro">{activeDescription}</p>
            </div>

            <div className="welcome-note">
              <Sparkles size={17} />
              <span>Share what you are making.<br />Find your people.</span>
            </div>
          </div>

          <div className="form-chips">
            {forms.map(item => (
              <button
                key={item.name}
                className={`form-chip ${activeForm === item.name ? 'chip-active' : ''}`}
                onClick={() => setActiveForm(item.name)}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="feed-toolbar">
            <div className="tabs">
              {(['Discover', 'Explore', 'Following'] as const).map(t => (
                <button
                  key={t}
                  className={tab === t ? 'tab-active' : ''}
                  onClick={() => setTab(t)}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="length-select">
              <SlidersHorizontal size={15} />
              <select
                value={length}
                onChange={e =>
                  setLength(e.target.value as 'All lengths' | WorkLength)
                }
                aria-label="Filter by work length"
              >
                <option>All lengths</option>
                <option>Short-form</option>
                <option>Long-form</option>
              </select>
            </div>
          </div>

          <div className="section-heading">
            <div>
              <h2>
                {tab === 'Following'
                  ? 'From your circle'
                  : tab === 'Explore'
                    ? 'Complete works & collections'
                    : 'Your feed'}
              </h2>

              <p>
                {visiblePosts.length} creative
                {visiblePosts.length === 1 ? ' work' : ' works'}
                {' '}· across disciplines
              </p>
            </div>

            <span className="sort-note">
              <Sparkles size={14} /> CREART FEED
            </span>
          </div>

          {visiblePosts.length ? (
            <div className="work-grid social-feed">
              {visiblePosts.map(post => (
                <article className="work-card" key={post.id}>
                  <div className="work-image-wrap">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="work-image"
                    />

                    <span className="form-tag">{post.form}</span>
                    <span className="length-tag">{post.length}</span>

                    <button
                      className={`save-btn ${saved.includes(post.id) ? 'is-saved' : ''}`}
                      aria-label={saved.includes(post.id) ? 'Remove saved work' : 'Save work'}
                      onClick={() => toggle(post.id, saved, setSaved)}
                    >
                      <Bookmark
                        size={16}
                        fill={saved.includes(post.id) ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  <div className="work-info">
                    <div className="creator-line">
                      <div className="avatar avatar-small">
                        {post.creator.split(' ').map(x => x[0]).join('')}
                      </div>

                      <div>
                        <strong>{post.creator}</strong>
                        <span>{post.handle}</span>
                      </div>
                    </div>

                    <h3>{post.title}</h3>
                    <p>{post.description}</p>

                    <div className="work-meta">
                      <span>{post.time}</span>
                      <span className="meta-dot" />
                      <span>{post.tags.map(t => `#${t}`).join('  ')}</span>
                    </div>

                    <div className="card-footer">
                      <button
                        className={`like-btn ${liked.includes(post.id) ? 'liked' : ''}`}
                        onClick={() => toggle(post.id, liked, setLiked)}
                        aria-label={liked.includes(post.id) ? 'Unlike work' : 'Like work'}
                      >
                        <Heart
                          size={16}
                          fill={liked.includes(post.id) ? 'currentColor' : 'none'}
                        />
                        {post.likes + (liked.includes(post.id) ? 1 : 0)}
                      </button>

                      <button
                        className="view-work"
                        onClick={() =>
                          alert(`Opening "${post.title}" — full work viewing will be connected in a later build.`)
                        }
                      >
                        View work <span>↗</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Sparkles size={26} />
              <h3>No works found yet</h3>
              <p>
                Try another art form or search term, or be the first to publish
                something here.
              </p>
              <button
                className="create-button"
                onClick={() => setStudioOpen(true)}
              >
                <Plus size={16} /> Create a post
              </button>
            </div>
          )}
        </section>
      </main>

      <aside className="right-rail">
        <div className="rail-top">
          <span>DISCOVER</span>
          <button className="icon-btn" aria-label="Discovery settings">
            <SlidersHorizontal size={16} />
          </button>
        </div>

        <div className="rail-feature">
          <div className="rail-feature-image">
            <img
              src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=85"
              alt="Artist's workspace"
            />
          </div>

          <div className="rail-kicker">THIS WEEK'S PROMPT</div>
          <h3>Make something<br /><em>from memory.</em></h3>
          <p>
            Use a place, a sound or a feeling as the starting point.
            Any medium. Any scale.
          </p>

          <button
            onClick={() => {
              setDescription('A work made from a memory.')
              setStudioOpen(true)
            }}
          >
            Try this prompt <span>↗</span>
          </button>
        </div>

        <div className="rail-section">
          <div className="rail-heading">
            <h3>Across disciplines</h3>
            <span>01 — 08</span>
          </div>

          <p>Creart is a meeting place for different ways of making.</p>

          <div className="discipline-list">
            {forms.slice(1, 6).map((f, i) => {
              const Icon = f.icon

              return (
                <button
                  key={f.name}
                  onClick={() => setActiveForm(f.name)}
                >
                  <span className="discipline-icon">
                    <Icon size={15} />
                  </span>
                  <span>{f.name}</span>
                  <span className="discipline-index">0{i + 1}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="rail-footer">
          <span>CREATE. EXPRESS. CONNECT.</span>
          <p>Make room for what moves you.</p>
        </div>
      </aside>

      {studioOpen && (
        <div
          className="modal-backdrop"
          onMouseDown={e => {
            if (e.target === e.currentTarget) setStudioOpen(false)
          }}
        >
          <div className="studio-modal">
            <div className="modal-head">
              <div>
                <div className="eyebrow">CREATE A POST</div>
                <h2>Create a post<span>.</span></h2>
              </div>

              <button
                className="icon-btn"
                onClick={() => setStudioOpen(false)}
                aria-label="Close post composer"
              >
                <X size={20} />
              </button>
            </div>

            <p className="modal-intro">
              Choose your discipline first. Creart makes room for different
              kinds of creative work.
            </p>

            <label className="field-label">ART FORM</label>

            <div className="studio-form-grid">
              {forms.slice(1).map(item => {
                const Icon = item.icon

                return (
                  <button
                    key={item.name}
                    className={`studio-form-option ${form === item.name ? 'chosen' : ''}`}
                    onClick={() => setForm(item.name)}
                  >
                    <Icon size={17} />
                    <span>{item.name}</span>
                    {form === item.name && <Check size={15} />}
                  </button>
                )
              })}
            </div>

            <label className="field-label">WORK FORMAT</label>

            <div className="length-options">
              <button
                className={workLength === 'Short-form' ? 'chosen' : ''}
                onClick={() => setWorkLength('Short-form')}
              >
                <Video size={17} />
                <span>
                  <b>Short-form</b>
                  <small>Sketch, snippet, clip, excerpt</small>
                </span>
              </button>

              <button
                className={workLength === 'Long-form' ? 'chosen' : ''}
                onClick={() => setWorkLength('Long-form')}
              >
                <BookOpen size={17} />
                <span>
                  <b>Long-form</b>
                  <small>Complete work, series, collection</small>
                </span>
              </button>
            </div>

            <div className="field-help">{formCopy[form].formats}</div>

            <label className="field-label" htmlFor="work-title">
              TITLE
            </label>

            <input
              id="work-title"
              className="text-field"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Give your work a title"
            />

            <label className="field-label" htmlFor="work-description">
              DESCRIPTION
            </label>

            <textarea
              id="work-description"
              className="text-field textarea"
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder={formCopy[form].prompt}
            />

            <label className="field-label" htmlFor="work-type">
              FORMAT DETAIL <span>(optional)</span>
            </label>

            <input
              id="work-type"
              className="text-field"
              value={workType}
              onChange={e => setWorkType(e.target.value)}
              placeholder="e.g. Oil on canvas · 3 min track · 12-page essay"
            />

            <label className="field-label">
              COVER / PREVIEW IMAGE <span>(prototype upload)</span>
            </label>

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              hidden
              onChange={e => {
                const file = e.target.files?.[0]

                if (file) {
                  setFileName(file.name)
                  setPreview(URL.createObjectURL(file))
                }
              }}
            />

            <button
              type="button"
              className="upload-area"
              onClick={() => fileRef.current?.click()}
            >
              {preview ? (
                <img src={preview} alt="Selected work preview" />
              ) : (
                <>
                  <Image size={22} />
                  <b>{fileName || 'Choose a cover image'}</b>
                  <span>
                    For audio, video and writing, use an image as the work's
                    cover in this prototype.
                  </span>
                </>
              )}
            </button>

            <div className="modal-actions">
              <button
                className="cancel-btn"
                onClick={() => setStudioOpen(false)}
              >
                Cancel
              </button>

              <button
                className="publish-btn"
                disabled={!title.trim()}
                onClick={publish}
              >
                <Send size={15} /> Post
              </button>
            </div>

            <p className="prototype-note">
              Prototype note: posts, likes and bookmarks are saved in this browser.
              They are not synced across devices or users. Permanent media
              storage and accounts require a backend.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
