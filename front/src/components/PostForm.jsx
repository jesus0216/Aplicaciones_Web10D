import React, { useState } from 'react';

function PostForm({ onCreated }) {
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [loading, setLoading] = useState(false);

    const submit = async (e) => {
        e.preventDefault();
        if (!title || !body) return alert('Completa título y contenido');
        setLoading(true);
        try {
            const res = await fetch('http://localhost:4000/api/posts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, body })
            });
            const newPost = await res.json();
            onCreated(newPost);
            setTitle(''); setBody('');
        } catch (err) {
            console.error(err);
            alert('Error creando post');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="card form-card" onSubmit={submit}>
            <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Título" />
            <textarea value={body} onChange={e => setBody(e.target.value)} placeholder="Contenido" />
            <button type="submit" disabled={loading}>{loading ? 'Creando...' : 'Crear'}</button>
        </form>
    );
}

export default PostForm;
