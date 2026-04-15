import { useState } from 'react'
import './App.css'

function App() {
  const [movies, setMovies] = useState([])
  const [formData, setFormData] = useState({
    title: '',
    genre: 'Драма',
    rating: 5,
    review: ''
  })
  const [filterGenre, setFilterGenre] = useState('Все')
  const [sortOrder, setSortOrder] = useState('desc')

  const genres = ["Драма", "Комедия", "Боевик", "Триллер", "Фантастика", "Ужасы", "Документальный"]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const addMovie = (e) => {
    e.preventDefault()
    if (!formData.title.trim()) return

    setMovies([...movies, {
      id: Date.now(),
      ...formData,
      title: formData.title.trim(),
      rating: parseInt(formData.rating),
      date: new Date().toLocaleDateString('ru-RU')
    }])

    setFormData({ title: '', genre: 'Драма', rating: 5, review: '' })
  }

  const deleteMovie = (id) => setMovies(movies.filter(m => m.id !== id))

  const filteredMovies = movies
    .filter(m => filterGenre === 'Все' || m.genre === filterGenre)
    .sort((a, b) => sortOrder === 'desc' ? b.rating - a.rating : a.rating - b.rating)

  const getRatingColor = (rating) => 
    rating >= 8 ? '#10b981' : rating >= 6 ? '#f59e0b' : '#ef4444'

  const avgRating = movies.length 
    ? (movies.reduce((acc, m) => acc + m.rating, 0) / movies.length).toFixed(1) 
    : '0.0'

  return (
    <div className='app'>
      <div className="bg-gradient"></div>
      <div className="bg-dots"></div>

      <header className='header'>
        <div className="header-content animate-in">
          <div className="logo">
            <span className="logo-icon">🎬</span>
            <h1 className='title'>Movie Tracker</h1>
          </div>
          <p className='subtitle'>Сохраняйте и оценивайте ваши фильмы</p>
          <div className="stats">
            <div className="stat-card glass">
              <span className="stat-number">{movies.length}</span>
              <span className="stat-label">Всего</span>
            </div>
            <div className="stat-card glass">
              <span className="stat-number">{avgRating}</span>
              <span className="stat-label">Среднее</span>
            </div>
          </div>
        </div>
      </header>

      <main className='main'>
        <div className="container">
          <div className="layout">
            <section className='add-movie-section card animate-in'>
              <h2 className='section-title'>➕ Добавить фильм</h2>
              
              <form className='form' onSubmit={addMovie}>
                <div className='form-group'>
                  <label className="form-label">Название</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    placeholder="Интерстеллар"
                    className="input-field"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Жанр</label>
                  <select
                    name="genre"
                    value={formData.genre}
                    onChange={handleChange}
                    className="select-field"
                  >
                    {genres.map(g => <option key={g}>{g}</option>)}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Оценка: {formData.rating}/10</label>
                  <input
                    type="range"
                    name="rating"
                    min="1"
                    max="10"
                    value={formData.rating}
                    onChange={handleChange}
                    className="slider"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Обзор</label>
                  <textarea
                    name="review"
                    value={formData.review}
                    onChange={handleChange}
                    maxLength="500"
                    rows="3"
                    className="textarea-field"
                    placeholder="Ваши впечатления..."
                  />
                  <small>{formData.review.length}/500</small>
                </div>

                <button type="submit" className="submit-btn">
                  <span className="btn-icon">+</span> Добавить
                </button>
              </form>
            </section>

            <div className="movies-section">
              <div className="filters-card card animate-in">
                <div className="filters-grid">
                  <select
                    value={filterGenre}
                    onChange={(e) => setFilterGenre(e.target.value)}
                    className="select-field"
                  >
                    <option value="Все">Все жанры</option>
                    {genres.map(g => <option key={g}>{g}</option>)}
                  </select>

                  <div className="sort-buttons">
                    <button
                      className={`sort-btn ${sortOrder === 'desc' ? 'active' : ''}`}
                      onClick={() => setSortOrder('desc')}
                    >↓ По убыванию</button>
                    <button
                      className={`sort-btn ${sortOrder === 'asc' ? 'active' : ''}`}
                      onClick={() => setSortOrder('asc')}
                    >↑ По возрастанию</button>
                  </div>
                </div>
              </div>

              <section className="movies-list animate-in">
                <h2 className="section-title">
                  🎥 Коллекция <span className="movies-count">{filteredMovies.length}</span>
                </h2>

                {filteredMovies.length === 0 ? (
                  <div className="empty-state card">
                    <div className="empty-icon">📽️</div>
                    <p>Фильмов пока нет</p>
                  </div>
                ) : (
                  <div className="movies-grid">
                    {filteredMovies.map((movie) => (
                      <div key={movie.id} className="movie-card card">
                        <button className="delete-btn" onClick={() => deleteMovie(movie.id)}>×</button>
                        
                        <h3 className="movie-title">{movie.title}</h3>
                        
                        <div className="movie-rating" style={{color: getRatingColor(movie.rating)}}>
                          {'★'.repeat(Math.floor(movie.rating/2))}
                          {'☆'.repeat(5 - Math.floor(movie.rating/2))} {movie.rating}/10
                        </div>

                        <div className="movie-meta">
                          <span>📅 {movie.date}</span>
                          <span>🎭 {movie.genre}</span>
                        </div>

                        {movie.review && (
                          <div className="movie-review">
                            <p>{movie.review.substring(0, 100)}{movie.review.length > 100 && '...'}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>🎬 {new Date().getFullYear()} • Всего: {movies.length} • Среднее: {avgRating}</p>
      </footer>
    </div>
  )
}

export default App