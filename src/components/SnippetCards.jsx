import { useEffect, useMemo, useState } from 'react'
import axios from 'axios';
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { MdOutlineContentCopy } from "react-icons/md";


export default function SnippetCards({ statusMessage, search, setStatusMessage }) {
    const [snippets, setSnippets] = useState([]);
    // const [editingId, setEditingId] = useState(null);

    const [openModal, setOpenModal] = useState("");
    const [editingId, setEditingId] = useState(null);

    const [editForm, setEditForm] = useState({
        title: '',
        language: '',
        notes: '',
        tags: '',
        code: '',
    });

    const fetchSnippets = () => {
        axios.get("https://snippets-be.onrender.com/getSnippets")
        .then((response)=>setSnippets(response.data))
        .catch((err)=>console.log(err));

    };

    useEffect(
        ()=>{
            fetchSnippets()
        }
    ,[])

    const filteredSnippets = useMemo(() => {
        const query = search.toLowerCase().trim();
        if (!query) return snippets;

        return snippets.filter((snippet) => {
            const searchableText = [
                snippet.title,
                snippet.language,
                snippet.notes,
                Array.isArray(snippet.tags) ? snippet.tags.join(' ') : '',
            ]
                .join(' ')
                .toLowerCase();

            return searchableText.includes(query);
        });
    }, [search, snippets]);

    const copyToClipboard = async (text) => {
        try {
            await navigator.clipboard.writeText(text);
            setStatusMessage?.('Code copied to clipboard.');
            window.setTimeout(() => setStatusMessage?.(''), 2000);
        } catch {
            setStatusMessage?.('Unable to copy. Try manually selecting the code.');
        }
    };

    const startEdit = (id) => {
        const snippetToEdit = snippets.find((data) => data._id === id);
        if (!snippetToEdit) return;

        setEditForm({
            title: snippetToEdit.title || '',
            language: snippetToEdit.language || '',
            notes: snippetToEdit.notes || '',
            tags: Array.isArray(snippetToEdit.tags) ? snippetToEdit.tags.join(', ') : snippetToEdit.tags || '',
            code: snippetToEdit.code || '',
        });
        setEditingId(id);
        setOpenModal("EDIT");
    };

    const handleEditChange = (event) => {
        const { name, value } = event.target;
        setEditForm((prev) => ({ ...prev, [name]: value }));
    };

    const saveUpdatedSnippet = async (id) => {
        if (!editForm.title.trim() || !editForm.code.trim()) {
            setStatusMessage?.('Title and code are required.');
            return;
        }

        const updatedSnippet = {
            id,
            title: editForm.title.trim(),
            language: editForm.language.trim() || 'Snippet',
            code: editForm.code.trim(),
            notes: editForm.notes.trim() || 'No notes added yet.',
            tags: editForm.tags
                .split(',')
                .map((tag) => tag.trim())
                .filter(Boolean),
        };

        try {
            await axios.put(`https://snippets-be.onrender.com/edit/${id}`, updatedSnippet);
            setSnippets((prev) => prev.map((snippet) => (snippet._id === id ? { ...snippet, ...updatedSnippet } : snippet)));
            setEditingId(null);
            setOpenModal("");
            setStatusMessage?.('Snippet updated successfully!');
        } catch (err) {
            console.log(err);
            setStatusMessage?.('Unable to update snippet.');
        }
    };

    const deleteSnippet = async (id) => {
        if (!window.confirm('Delete this snippet?')) return;

        try {
            await axios.delete(`https://snippets-be.onrender.com/delete/${id}`);
            setSnippets((prev) => prev.filter((snippet) => snippet.id !== id));
            setStatusMessage?.('Snippet deleted successfully!');
        } catch (err) {
            console.log(err);
            setStatusMessage?.('Unable to delete snippet.');
        }
        finally{
            setTimeout(()=>setStatusMessage(""),5000);
        }
    };

    return (
        <div>
            <section className="snippets-header">
                <div>
                    <h2>Snippet Cards</h2>
                    <p>{filteredSnippets.length} snippet{filteredSnippets.length === 1 ? '' : 's'} found</p>
                </div>
                {statusMessage && <div className="status-banner">{statusMessage}</div>}
            </section>

            <div className="snippets-grid">
                {filteredSnippets.length === 0 ? (
                    <div className="empty-state">
                        <h3>No snippets match your search.</h3>
                        <p>Try a broader query or add a new snippet to get started.</p>
                    </div>
                ) : (
                    filteredSnippets.map((snips) => (
                        <article key={snips.id} className="snippet-card">
                            <div className="card-header">
                                <div>
                                    <h3>{snips.title}</h3>
                                    <p className="tag-pill">{snips.language}</p>
                                </div>
                                <div style={{display:"flex" , gap:"10px"}}>
                                    <button className="secondary-btn" type="button" onClick={() => copyToClipboard(snips.code)}>
                                        <MdOutlineContentCopy />
                                    </button>
                                    <button className="secondary-btn" type="button" onClick={() => startEdit(snips._id)}>
                                        <FaEdit />
                                    </button>
                                    <button className="secondary-btn" type="button" onClick={() => deleteSnippet(snips._id)}>
                                        <MdDelete />
                                    </button>
                                </div>
                            </div>

                            {openModal === "EDIT" && editingId === snips._id ? (
                                <div className="snippet-edit-form">
                                    <label>
                                        Title
                                        <input name="title" value={editForm.title} onChange={handleEditChange} />
                                    </label>
                                    <label>
                                        Language
                                        <input name="language" value={editForm.language} onChange={handleEditChange} />
                                    </label>
                                    <label>
                                        Notes
                                        <input name="notes" value={editForm.notes} onChange={handleEditChange} />
                                    </label>
                                    <label>
                                        Tags
                                        <input name="tags" value={editForm.tags} onChange={handleEditChange} />
                                    </label>
                                    <label>
                                        Code
                                        <textarea name="code" rows={6} value={editForm.code} onChange={handleEditChange} />
                                    </label>
                                    <div className="form-actions">
                                        <button type="button" className="primary-btn" onClick={() => saveUpdatedSnippet(editingId)}>
                                            Save
                                        </button>
                                        <button type="button" className="secondary-btn" onClick={() => { setEditingId(null); setOpenModal(""); }}>
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <p className="snippet-notes">{snips.notes}</p>
                                    <pre className="snippet-code">
                                        <code>{snips.code}</code>
                                    </pre>
                                    <div className="tag-row">
                                        {Array.isArray(snips.tags) && snips.tags.map((tag) => (
                                            <span key={tag} className="tag-chip">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </>
                            )}
                        </article>
                    ))
                )}
            </div>
        </div>
    );
}