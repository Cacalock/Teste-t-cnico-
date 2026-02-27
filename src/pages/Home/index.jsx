import './style.css';
import { useState } from 'react';

function Home() {
    const [comentarios, setComentarios] = useState([]);
    const handleSubmit = (e) => {
        e.preventDefault();
        const comentario = e.target.elements.comentario.value;
        if (!comentario.trim()) return;
        setComentarios([...comentarios, { id: Date.now(), texto: comentario }]);
        e.target.reset();
    };
    return (
        <main>
            <section className="container">
                <form onSubmit={handleSubmit}>
                    <h1>Deixe um comentario</h1>
                    <textarea
                        name="comentario"
                        id="comentarios"
                        placeholder="Escreva seu comentario aqui..."
                    />
                    <button type="submit">Enviar</button>
                </form>
            </section>

            {comentarios.map((comentario) => (
                <div key={comentario.id} className="comments">
                    <div className="comment-content">
                        <p>{comentario.texto}</p>
                    </div>
                    <button
                        className="trash"
                        type="button"
                        onClick={() =>
                            setComentarios(
                                comentarios.filter(
                                    (c) => c.id !== comentario.id,
                                ),
                            )
                        }
                    >
                        {' '}
                        🗑️{' '}
                    </button>
                </div>
            ))}
        </main>
    );
}

export default Home;
