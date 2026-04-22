import React, {use, useEffect, useState} from 'react'
import { listBooks, deleteBook } from '../services/BookService'
import { useNavigate } from 'react-router-dom'


const ListBookComponent = () => {

    /*const dummyData = [
        { id: 1, name: 'The Great Gatsby', isbn: '978-0743273565', publishDate: '1925-04-10', price: 10.99, bookType: 'EBOOK' },
        { id: 2, name: 'To Kill a Mockingbird', isbn: '978-0061120084', publishDate: '1960-07-11', price: 12.99, bookType: 'SOFTCOPY' },
        { id: 3, name: '1984', isbn: '978-0451524935', publishDate: '1948-06-08', price: 11.99, bookType: 'HARDCOOVER' }
    ];*/

    const [books, setBooks] = useState([])
    const navigate = useNavigate()

    useEffect(()=> {
      getAllBooks();
    }, [])

    const getAllBooks = () => {
      listBooks().then((response) => {
        setBooks(response.data)
      }).catch(error => {
        console.log(error)
      })

    }

    function addNewBook() {
      navigate('/add-book') 
    }

    const updateBook = (id) => {
      navigate(`/update-book/${id}`)
    }

    const removeBook = (id) => {
      deleteBook(id).then((response) => {
        getAllBooks();
        setBooks(books.filter(book => book.id !== id));
      }).catch(error => {
        console.error(error);
      });
      console.log(`Delete book with ID: ${id}`); 
    }

  return (
    <div className="container">
      <br />
      <h2 className="text-center">Book List</h2>
      <button className="btn btn-primary mb-2" onClick={addNewBook}>Add Book</button>
      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>ISBN</th>
            <th>Publish Date</th>
            <th>Price</th>
            <th>Book Type</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map(book => (
            <tr key={book.id}>
              <td>{book.id}</td>
              <td>{book.name}</td>
              <td>{book.isbn}</td>
              <td>{book.publishDate}</td>
              <td>${book.price.toFixed(2)}</td>
              <td>{book.bookType}</td>
              <td>
                <button className="btn btn-info" onClick={() => updateBook(book.id)}>Update</button>
                <button className="btn btn-danger" onClick={() => removeBook(book.id )} style={{ marginLeft: '10px' }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ListBookComponent