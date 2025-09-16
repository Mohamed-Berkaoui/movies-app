
import { useEffect, useState } from 'react'
import MovieBox from './MovieBox'

function MoviesList({search}) {
    const [movies,setMovies]=useState([])
    useEffect(function(){
        fetch("http://localhost:3000/movies")
        .then(res=>res.json())
        .then(json=>setMovies(json))
    },[])

    const fitlterdMovies=movies.filter((movie)=>movie.name.includes(search))
  return (
    <div className='movies-list'>
         {fitlterdMovies.map(movie=><MovieBox movie={movie} key={movie.id}/>)}

    </div>
  )
}

export default MoviesList