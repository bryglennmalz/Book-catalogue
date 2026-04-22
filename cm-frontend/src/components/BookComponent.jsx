import React, { use, useEffect, useState } from 'react'
import { saveBook , getBookById, updateBook } from '../services/BookService'
import { useNavigate, useParams } from 'react-router-dom'

const BookComponent = () => {

    const [name, setName] = useState('')
    const [isbn, setIsbn] = useState('')
    const [publishDate, setPublishDate] = useState('')
    const [price, setPrice] = useState('')
    const [bookType, setBookType] = useState('')

    const {id} = useParams();

    const [errors, setErrors] = useState({
        name: '',
        isbn: '',
        publishDate: '',
        price: '',
        bookType: ''
    });

    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            getBookById(id).then((response) => {
                const book = response.data;
                setName(book.name || '');
                setIsbn(book.isbn || '');
                setPublishDate(book.publishDate || '');
                setPrice(book.price || '');
                setBookType(book.bookType || '');
            }).catch(error => {
                console.log(error);
            });
        }
    }, [id]);


    const handleBookName = (event) => {
        setName(event.target.value)
    }

    const handleISBN = (event) => {
        setIsbn(event.target.value)
    }

    const handlePublishDate = (event) => {
        setPublishDate(event.target.value)
    }

    const handleBookPrice = (event) => {
        setPrice(event.target.value)
    }   

    const handleBookType = (event) => {
        setBookType(event.target.value)
    }

    const SaveBook = (event) => {
        event.preventDefault();

        if (validateForm()) {
           const book = { name, isbn, publishDate, price, bookType }
            console.log(book)

            if (id) {
                updateBook(id, book).then((response) => {
                    console.log(response.data)
                    navigate('/books')
                });
            } else {
                saveBook(book).then((response) => {
                    console.log(response.data)
                    navigate('/books')
                }).catch(error => {
                    console.log(error)
                });
            }
        } 
    }

    function validateForm() {
        let formIsValid = true;
        const errorsCopy = { ... errors };

        if (!name.trim()) {
            errorsCopy.name = 'Book name is required';
            formIsValid = false;
        } else if (name.trim().length < 2) {
            errorsCopy.name = 'Book name must be at least 2 characters long';
            formIsValid = false;
        } else {
            errorsCopy.name = '';
        }

        if (!isbn.trim()) {
            errorsCopy.isbn = 'ISBN is required';
            formIsValid = false;
        } else if (isbn.trim().length !== 10 && isbn.trim().length !== 13) {
            errorsCopy.isbn = 'ISBN must be 10 or 13 characters long';
            formIsValid = false;
        } else {
            errorsCopy.isbn = '';
        }

        if (!publishDate) {
            errorsCopy.publishDate = 'Publish date is required';
            formIsValid = false;
        }

        if (!price) {
            errorsCopy.price = 'Price is required';
            formIsValid = false;
        }

        if (!bookType) {
            errorsCopy.bookType = 'Book type is required';
            formIsValid = false;
        }

        setErrors(errorsCopy);
        return formIsValid;
    }

    const pageTitle = () => {
        if (id) {
            return 'Update Book'
        }
        return 'Add Book'
    }


  return (
    <div className="container">
        <br /> <br />
        <div className='row'>
            <div className='card col-md-6 offset-md-3 offset-md-3'>
                <div className='card-body'>
                    <h2>{pageTitle()}</h2>
                    <form className="form-group" method='POST'>
                        <div className="form-group mb-2">
                            <label className="form-label">Book Name:</label>
                            <input 
                                type="text" 
                                placeholder="Enter book name" 
                                name="name" 
                                value={name} 
                                className={`form-control ${errors.name ? 'is-invalid' : ''} `}
                                onChange={handleBookName}
                            />
                            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                        </div>
                        <div className="form-group mb-2">
                            <label className="form-label">ISBN:</label>
                            <input 
                                type="text" 
                                placeholder="Enter ISBN" 
                                name="isbn" 
                                value={isbn} 
                                className={`form-control ${errors.isbn ? 'is-invalid' : ''} `}
                                onChange={handleISBN}
                            />
                            {errors.isbn && <div className="invalid-feedback">{errors.isbn}</div>}      
                        </div>  
                        <div className="form-group mb-2">
                            <label className="form-label">Publish Date:</label>
                            <input 
                                type="date" 
                                name="publishDate" 
                                value={publishDate} 
                                className={`form-control ${errors.publishDate ? 'is-invalid' : ''} `}
                                onChange={handlePublishDate}
                            />
                            {errors.publishDate && <div className="invalid-feedback">{errors.publishDate}</div>}
                        </div>
                        <div className="form-group mb-2">
                            <label className="form-label">Price:</label>
                            <input 
                                type="number" 
                                placeholder="Enter price" 
                                name="price" 
                                value={price} 
                                className={`form-control ${errors.price ? 'is-invalid' : ''} `} 
                                onChange={handleBookPrice}
                            />
                            {errors.price && <div className="invalid-feedback">{errors.price}</div>}
                        </div>
                        <div className="form-group mb-2">
                            <label className="form-label">Book Type:</label>
                            <select 
                                name="bookType" 
                                value={bookType} 
                                className={`form-control ${errors.bookType ? 'is-invalid' : ''} `}
                                onChange={handleBookType}
                            >
                                <option value="">Select book type</option>
                                <option value="EBOOK">EBOOK</option>
                                <option value="SOFTCOPY">SOFTCOPY</option>
                                <option value="HARDCOOVER">HARDCOOVER</option>
                            </select>
                            {errors.bookType && <div className="invalid-feedback">{errors.bookType}</div>}

                        </div>
                        <button className="btn btn-success" type="submit" onClick={SaveBook}>Save</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default BookComponent