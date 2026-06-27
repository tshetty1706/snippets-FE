import { useMemo, useState } from 'react'
import './App.css'
import Header from './components/Header'
import Form from './components/Form'
import SnippetCards from './components/SnippetCards'

const initialSnippets = [
  {
    id: 1,
    title: 'Fetch JSON API',
    language: 'JavaScript',
    code: 'fetch(url)\n  .then((response) => response.json())\n  .then((data) => console.log(data))\n  .catch((error) => console.error(error))',
    notes: 'Modern browser fetch pattern with error handling.',
    tags: ['fetch', 'api', 'javascript'],
  },
  {
    id: 2,
    title: 'React useEffect',
    language: 'React',
    code: 'useEffect(() => {\n  document.title = `Count: ${count}`\n}, [count])',
    notes: 'Update title when count changes.',
    tags: ['react', 'hooks', 'useEffect'],
  },
  {
    id: 3,
    title: 'CSS Center Grid',
    language: 'CSS',
    code: 'display: grid;\nplace-items: center;\nmin-height: 100vh;',
    notes: 'Use CSS Grid to center content both vertically and horizontally.',
    tags: ['css', 'layout', 'grid'],
  },
]

function App() {
  const [snippets, setSnippets] = useState([]);
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  return (
    <div className="app-shell">
      <Header setFormOpen={setFormOpen} formOpen={formOpen} search={search} setSearch={setSearch} />

      <Form formOpen={formOpen} setTitle={setTitle} title={title} setFormOpen={setFormOpen} setStatusMessage={setStatusMessage}  />

      <SnippetCards statusMessage={statusMessage} search={search} setStatusMessage={setStatusMessage} />
    </div>
  )
}

export default App
