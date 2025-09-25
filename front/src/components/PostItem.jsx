import React, { useState } from 'react';

function PostItem({ post, onDeleted, onUpdated }) {
    const [editing, setEditing] = useState(false);
    const [title, setTitle] = useState(post.title);
    const [body, setBody] = useState(post.body);
    const [loading, setLoading] = useState(false);

    const save = async () => {
        setLoading(true);
        try {
            const res = await fetch(`http://localhost:4000/api/posts/${post.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, body })
            });
            const updated = await res.json();
            onUpdated(updated);
            setEditing(false);
        } catch (err) {
            console.error(err);
            alert('Error actualizando');
        } finally {
            setLoading(false);
        }
    };

    const remove = async () => {
        if (!confirm('Eliminar este post?')) return;
        try {
            await fetch(`http://localhost:4000/api/posts/${post.id}`, { method: 'DELETE' });
            onDeleted(post.id);
        } catch (err) {
            console.error(err);
            alert('Error eliminando');
        }
    };

    return (
        <div className="card post-card">
            {editing ? (
                <>
                    <input value={title} onChange={e => setTitle(e.target.value)} />
                    <textarea value={body} onChange={e => setBody(e.target.value)} />
                    <div className="row">
                        <button onClick={save} disabled={loading}>{loading ? 'Guardando...' : 'Guardar'}</button>
                        <button onClick={() => setEditing(false)}>Cancelar</button>
                    </div>
                </>
            ) : (
                <>
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                    <div className="row">
                        <button onClick={() => setEditing(true)}>Editar</button>
                        <button onClick={remove}>Eliminar</button>
                    </div>
                </>
            )}
        </div>
    );
}

export default PostItem;
