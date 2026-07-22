import { useEffect, useState } from 'react'
import axios from 'axios'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js";

const App = () => {
  const[notes, setNotes] = useState([])
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")

  const handleInput = (e) => {
  e.target.style.height = "auto";
  e.target.style.height = `${e.target.scrollHeight}px`;
  };

  useEffect(() => {
    axios.get("http://127.0.0.1:5000/api/notes")
    .then((res) => {
      (res.data)
    })
  }, [])

  //create a note
  const handleAddNote = () => {
    if (!title.trim() || !content.trim()) {
      return
    }
    const newNote = {
      title: title,
      content: content
    }
  

    axios.post("http://127.0.0.1:5000/api/notes", newNote)
    .then((res) => {
      setNotes([...notes, res.data])

      setTitle("")
      setContent("")
    })
  }

  return (
    <div className='container mt-5'>
      <h1 className='text-center p-1 shadow-sm mb-4'>Take-note</h1>

      {/*Adds note*/}
      <div className='card p-4 mb-4'>
        <input className='form-control mb-3'
        placeholder='Title'
        value={title}
        onChange = {(e) => setTitle(e.target.value)} />

        <textarea className='form-control mb-4'
        rows='5'
        placeholder='Alinishow tushike quater then...'
        value={content}
        onFocus={handleInput}
        onChange = {(e) => setContent(e.target.value)}></textarea>

        <button className='btn btn-dark'
        onClick={handleAddNote}>Add note</button>
      </div>

      {/*Displays notes*/}
      <div className='row'>
        {notes.map((note) => (
          <div className='note col-md-6 mb-3'
          key={note.id}>
            <div className='card p-3 shadow-sm bg-light'>
              <h3>{note.title}</h3>
              <p>{note.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App