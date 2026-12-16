import { useState } from 'react';
import api from '../api';

function AddBook({ onBookAdded }) {
  const [form, setForm] = useState({
    title: '', author: '', description: '', category: 'Fiction', format: 'Paperback', availableCopies: 5
  });
  const [coverFile, setCoverFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('author', form.author);
      formData.append('description', form.description);
      formData.append('category', form.category);
      formData.append('format', form.format);
      formData.append('availableCopies', form.availableCopies);
      if (coverFile) formData.append('coverImage', coverFile);

      await api.post('/books', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      alert('Book added with cover image stored in MongoDB GridFS!');
      onBookAdded();
    } catch (err) {
      alert(err.response?.data?.message || 'Error adding book');
    }
  };

  return (
    <div>
      <h2>Add New Book (Multer & GridFS)</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '350px' }}>
        <input type="text" placeholder="Title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input type="text" placeholder="Author" required value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
        <textarea placeholder="Description" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          <option value="Fiction">Fiction</option>
          <option value="Non-Fiction">Non-Fiction</option>
          <option value="Academic">Academic</option>
          <option value="Comics">Comics</option>
        </select>
        <select value={form.format} onChange={(e) => setForm({ ...form, format: e.target.value })}>
          <option value="Hardcover">Hardcover</option>
          <option value="Paperback">Paperback</option>
          <option value="E-Book">E-Book</option>
        </select>
        <input type="number" min="1" required value={form.availableCopies} onChange={(e) => setForm({ ...form, availableCopies: e.target.value })} />
        <label>Cover Image: <input type="file" accept="image/*" onChange={(e) => setCoverFile(e.target.files[0])} /></label>
        <button type="submit">Save Book</button>
      </form>
    </div>
  );
}

export default AddBook;