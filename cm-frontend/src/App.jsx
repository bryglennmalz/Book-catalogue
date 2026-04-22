
import './App.css'
import HelloWorld from './HelloWorld'
import ListBookComponent from './components/ListBookComponent'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import BookComponent from './components/BookComponent'
import {BrowserRouter, Routes, Route } from 'react-router-dom'


function App() {

  return (
    <>
      <BrowserRouter>
        <HeaderComponent />
          <Routes>
            <Route>
              <Route path="/" element={<ListBookComponent />} />
              <Route path="/books" element={<ListBookComponent />} />

              <Route path="/add-book" element={<BookComponent />} />
              <Route path="/update-book/:id" element={<BookComponent />} />
            </Route>
          </Routes>
        <FooterComponent />
      </BrowserRouter>
    </>
  )
}

export default App
