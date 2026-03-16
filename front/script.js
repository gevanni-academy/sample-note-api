const API_URL = 'http://localhost:8000';
const noteList = document.getElementById('note-list');
const createForm = document.getElementById('create-form');
const modal = document.getElementById('detail-modal');
const modalBody = document.getElementById('modal-body');

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleString('ja-JP');
}

async function fetchNotes() {
  const res = await fetch(`${API_URL}/notes`);
  const notes = await res.json();
  noteList.innerHTML = notes.map(note => `
    <div class="note-item">
      <span class="note-content">${note.title}</span>
      <div class="note-actions">
        <button class="btn btn-small btn-primary" onclick='showDetail(${JSON.stringify(note)})'>詳細</button>
        <button class="btn btn-small btn-gray" onclick="editNote(${note.id})">編集</button>
        <button class="btn btn-small btn-red" onclick="deleteNote(${note.id})">削除</button>
      </div>
    </div>
  `).join('');
}

function showDetail(note) {
  modalBody.innerHTML = `
    <div class="note-title">${note.title}</div>
    <div class="note-full-content">${note.content}</div>
    <div class="note-dates">
      <div>作成日: ${formatDate(note.created_at)}</div>
      <div>更新日: ${formatDate(note.updated_at)}</div>
    </div>
  `;
  modal.classList.add('active');
}

function closeModal() {
  modal.classList.remove('active');
}

createForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = document.getElementById('new-title').value;
  const content = document.getElementById('new-content').value;
  await fetch(`${API_URL}/notes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content })
  });
  createForm.reset();
  fetchNotes();
});

async function deleteNote(id) {
  if (confirm('このノートを削除しますか？')) {
    await fetch(`${API_URL}/notes/${id}`, { method: 'DELETE' });
    fetchNotes();
  }
}

async function editNote(id) {
  const res = await fetch(`${API_URL}/notes/${id}`);
  const note = await res.json();
  const title = prompt('タイトル:', note.title);
  if (title === null) return;
  const content = prompt('内容:', note.content);
  if (content === null) return;
  await fetch(`${API_URL}/notes/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content })
  });
  fetchNotes();
}

fetchNotes();