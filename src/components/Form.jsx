import axios from 'axios'
import { useState } from 'react';

export default function Form({ formOpen, setTitle, title, setFormOpen, setStatusMessage }){

    const [tags, setTags] = useState('');
    const [notes, setNotes] = useState('');
    const [language, setLanguage] = useState('JavaScript');
    const [code, setCode] = useState('');

    const addSnippet = (event) => {
        event.preventDefault()

        if (!title.trim() || !code.trim()) {
          setStatusMessage('Title and code are required.')
          return
        }
    
        const newSnippet = {
          id: Date.now(),
          title: title.trim() || '',
          language: language.trim() || 'Snippet',
          code: code.trim() || '',
          notes: notes.trim() || 'No notes added yet.',
          tags: tags
            .split(',')
            .map((tag) => tag.trim())
            .filter(Boolean),
        }

        axios.post("https://snippets-be.onrender.com/add", newSnippet)
        .then(()=>{
            setStatusMessage('Snippet added successfully!');
            setFormOpen(false);
        })
        .catch((err)=>console.log(err))
        .finally(
            ()=>{
                setTitle('')
                setLanguage('JavaScript')
                setCode('')
                setNotes('')
                setTags('')
            }
        )
        
    }

    return(
        <>
            {formOpen && (
                <section className="snippet-form-panel">
                    <form onSubmit={addSnippet} className="snippet-form">
                        <div className="form-row">
                        <label>
                            Title
                            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Snippet title" />
                        </label>
                        <label>
                            Language
                            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                            <option>JavaScript</option>
                            <option>React</option>
                            <option>CSS</option>
                            <option>HTML</option>
                            <option>Node.js</option>
                            <option>TypeScript</option>
                            </select>
                        </label>
                        </div>
                        <label>
                        Code
                        <textarea
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            rows={8}
                            placeholder="Paste your code snippet here"
                        />
                        </label>
                        <div className="form-row">
                        <label>
                            Notes
                            <input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Short summary or tip" />
                        </label>
                        <label>
                            Tags <span className="hint">comma separated</span>
                            <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="api, hooks, layout" />
                        </label>
                        </div>
                        <div className="form-actions">
                        <button type="submit" className="primary-btn">
                            Save Snippet
                        </button>
                        <button type="button" className="secondary-btn" onClick={() => setFormOpen(false)}>
                            Cancel
                        </button>
                        </div>
                    </form>
                </section>
            )}
        </>
    )
}