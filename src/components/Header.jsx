export default function Header({ setFormOpen, formOpen, search, setSearch }){
    return(
        <header className="hero-panel">
            <div>
                <p className="eyebrow">DevOneStack</p>
                <h1>Built for Developers, By a Developer</h1>
                <p className="hero-copy">
                    Save notes, code snippets, and reusable patterns with a modern frontend-first interface. Search fast, add quickly,
                    and keep your library ready for every project.
                </p>
                </div>
                <div className="hero-actions">
                <button className="primary-btn" onClick={() => setFormOpen((prev) => !prev)}>
                    {formOpen ? 'Close Snippet Form' : '+ Add New Snippet'}
                </button>
                <div className="search-wrap">
                    <input
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search snippet..."
                    aria-label="Search snippets"
                    />
                </div>
            </div>
        </header>
    )
}