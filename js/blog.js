// =============================================
// Blog Marce — Likes, Comentarios & Respuestas
// =============================================

const API_URL = 'http://localhost:3001/api';

// ---- LIKES ----

async function loadLikes(slug) {
    try {
        const res  = await fetch(`${API_URL}/likes/${slug}`);
        const data = await res.json();
        const btn     = document.querySelector(`.like-btn[data-slug="${slug}"]`);
        const counter = document.querySelector(`.like-count[data-slug="${slug}"]`);
        if (btn && counter) {
            counter.textContent = data.total;
            btn.classList.toggle('liked', data.liked);
        }
    } catch (e) { console.error('Error cargando likes:', e); }
}

async function toggleLike(slug) {
    try {
        const res  = await fetch(`${API_URL}/likes/${slug}`, { method: 'POST' });
        const data = await res.json();
        const btn     = document.querySelector(`.like-btn[data-slug="${slug}"]`);
        const counter = document.querySelector(`.like-count[data-slug="${slug}"]`);
        if (btn && counter) {
            counter.textContent = data.total;
            btn.classList.toggle('liked', data.liked);
            btn.classList.add('pop');
            btn.addEventListener('animationend', () => btn.classList.remove('pop'), { once: true });
        }
    } catch (e) { console.error('Error al dar like:', e); }
}

// ---- COMENTARIOS ----

async function loadComments(slug) {
    try {
        const res      = await fetch(`${API_URL}/comments/${slug}`);
        const comments = await res.json();
        const list     = document.querySelector(`.comments-list[data-slug="${slug}"]`);
        if (!list) return;
        list.innerHTML = '';
        if (comments.length === 0) {
            list.innerHTML = '<p class="no-comments">Be the first to comment.</p>';
            return;
        }
        for (const c of comments) {
            list.appendChild(buildCommentEl(c));
        }
    } catch (e) { console.error('Error cargando comentarios:', e); }
}

function buildCommentEl(c) {
    const div = document.createElement('div');
    div.className = 'comment-item';
    div.dataset.commentId = c.id;
    div.innerHTML = `
        <strong>${escapeHtml(c.author_name)}</strong>
        <span class="comment-date">${formatDate(c.created_at)}</span>
        <p>${escapeHtml(c.content)}</p>
        <button class="reply-toggle" type="button" data-comment-id="${c.id}">↩ Responder</button>
        <div class="replies-wrap">
            <div class="replies-list" data-comment-id="${c.id}"></div>
            <form class="reply-form" data-comment-id="${c.id}">
                <input class="reply-name" type="text" placeholder="Tu nombre" maxlength="100" required>
                <textarea class="reply-text" placeholder="Escribe una respuesta..." maxlength="1000" required></textarea>
                <button type="submit">Responder</button>
            </form>
        </div>
    `;
    return div;
}

async function loadReplies(commentId) {
    try {
        const res     = await fetch(`${API_URL}/replies/${commentId}`);
        const replies = await res.json();
        const list    = document.querySelector(`.replies-list[data-comment-id="${commentId}"]`);
        if (!list) return;
        list.innerHTML = '';
        replies.forEach(r => {
            const div = document.createElement('div');
            div.className = 'reply-item';
            div.innerHTML = `
                <strong>${escapeHtml(r.author_name)}</strong>
                <span class="comment-date">${formatDate(r.created_at)}</span>
                <p>${escapeHtml(r.content)}</p>
            `;
            list.appendChild(div);
        });
    } catch (e) { console.error('Error cargando respuestas:', e); }
}

async function submitComment(slug, form) {
    const nameInput   = form.querySelector('.comment-name');
    const textInput   = form.querySelector('.comment-text');
    const author_name = nameInput.value.trim();
    const content     = textInput.value.trim();
    if (!author_name || !content) { alert('Por favor completa tu nombre y comentario.'); return; }
    try {
        const res = await fetch(`${API_URL}/comments/${slug}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ author_name, content }),
        });
        if (!res.ok) { const err = await res.json(); alert(err.error || 'Error al enviar comentario'); return; }
        nameInput.value = '';
        textInput.value = '';
        await loadComments(slug);
    } catch (e) { console.error('Error enviando comentario:', e); }
}

async function submitReply(commentId, form) {
    const nameInput   = form.querySelector('.reply-name');
    const textInput   = form.querySelector('.reply-text');
    const author_name = nameInput.value.trim();
    const content     = textInput.value.trim();
    if (!author_name || !content) { alert('Por favor completa tu nombre y respuesta.'); return; }
    try {
        const res = await fetch(`${API_URL}/replies/${commentId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ author_name, content }),
        });
        if (!res.ok) { const err = await res.json(); alert(err.error || 'Error al enviar respuesta'); return; }
        nameInput.value = '';
        textInput.value = '';
        await loadReplies(commentId);
    } catch (e) { console.error('Error enviando respuesta:', e); }
}

// ---- HELPERS ----

function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString('es-CO', { year: 'numeric', month: 'short', day: 'numeric' });
}

// ---- INIT ----

document.addEventListener('DOMContentLoaded', () => {
    const slugs = ['video1', 'video2', 'video3', 'reflexion', 'sharingLife', 'podcast1'];

    slugs.forEach(slug => {
        loadLikes(slug);
        loadComments(slug);
    });

    // Likes
    document.addEventListener('click', e => {
        if (e.target.closest('.like-btn')) {
            toggleLike(e.target.closest('.like-btn').dataset.slug);
        }
    });

    // Submit comentarios y respuestas
    document.addEventListener('submit', e => {
        if (e.target.classList.contains('comment-form')) {
            e.preventDefault();
            submitComment(e.target.dataset.slug, e.target);
        }
        if (e.target.classList.contains('reply-form')) {
            e.preventDefault();
            submitReply(e.target.dataset.commentId, e.target);
        }
    });

    // Toggle responder
    document.addEventListener('click', e => {
        if (e.target.classList.contains('reply-toggle')) {
            const wrap = e.target.nextElementSibling;
            const open = wrap.classList.toggle('open');
            e.target.textContent = open ? '✕ Cancelar' : '↩ Responder';
            if (open) loadReplies(e.target.dataset.commentId);
        }
    });
});
