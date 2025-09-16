
import { useState } from 'react'
import './App.css'
import MoviesList from './components/MoviesList'
import Navbar from './components/navbar'

function App() {
  const [search ,setSearch]=useState('')

  console.log(search);
  return (
    <>
<Navbar setSearch={setSearch} />
<MoviesList search={search}/>
    </>
  )
}

export default App
