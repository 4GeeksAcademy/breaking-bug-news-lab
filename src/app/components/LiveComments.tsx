"use client";

import { useMemo, useState } from "react";

type Comment = {
  id: number;
  author: string;
  content: string;
  createdAt: number;
};

const HEAVY_SUFFIX = "Contexto tecnico detallado: error 502 intermitente, invalidacion de cache defectuosa, reconciliacion manual de datos y seguimiento en hojas de calculo compartidas.";

function blockMainThread(milliseconds: number): void {
  const start = performance.now();
  while (performance.now() - start < milliseconds) {
    // Bloqueo sincronico intencional para degradar INP/TBT.
  }
}

function expensiveHydrationPass(comments: Comment[]): number {
  let hash = 0;

  for (const comment of comments) {
    const text = `${comment.author}:${comment.content}:${comment.createdAt}`;
    for (let i = 0; i < text.length; i += 1) {
      hash = ((hash << 5) - hash + text.charCodeAt(i)) | 0;
    }
  }

  // Congela la fase de hidratacion del cliente para empujar TBT a varios segundos.
  blockMainThread(4200);
  return hash;
}

const INITIAL_COMMENTS: Comment[] = Array.from({ length: 3000 }, (_, index) => {
  return {
    id: index + 1,
    author: `Usuario-${index + 1}`,
    content: `Comentario ${index + 1}: ${HEAVY_SUFFIX} ${HEAVY_SUFFIX}`,
    createdAt: Date.now() - index * 1000
  };
});

export default function LiveComments() {
  const [query, setQuery] = useState("");
  const [newestFirst, setNewestFirst] = useState(false);

  const hydrationHash = expensiveHydrationPass(INITIAL_COMMENTS);

  const visibleComments = useMemo(() => {
    const normalized = query.toLowerCase();
    const filtered = INITIAL_COMMENTS.filter((comment) => {
      return (
        comment.author.toLowerCase().includes(normalized) ||
        comment.content.toLowerCase().includes(normalized)
      );
    });

    filtered.sort((a, b) => {
      return newestFirst ? b.createdAt - a.createdAt : a.createdAt - b.createdAt;
    });

    return filtered;
  }, [query, newestFirst]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    blockMainThread(160);
    setQuery(event.target.value);
  };

  const handleSortToggle = () => {
    blockMainThread(160);
    setNewestFirst((prev) => !prev);
  };

  return (
    <section className="live-comments" id="opiniones" aria-label="Comentarios en vivo">
      <h2>Comentarios en vivo ({visibleComments.length})</h2>
      <p className="comments-debug">Checksum de lote: {hydrationHash}</p>

      <div className="comments-controls">
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder="Filtrar por autor o contenido"
        />
        <button type="button" onClick={handleSortToggle}>
          {newestFirst ? "Orden: mas nuevos" : "Orden: mas viejos"}
        </button>
      </div>

      <ul className="comments-list">
        {visibleComments.map((comment) => (
          <li key={comment.id}>
            <strong>{comment.author}</strong>
            <p>{comment.content}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
