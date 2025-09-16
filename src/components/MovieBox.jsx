function MovieBox({ movie }) {
  return (
    <div className="movie-box">
      <img src={movie.image} alt="" />
      <div>
        <h4>{movie.name}</h4>
        <div className="categories">

            <p>categories :</p>
          {movie.categories.map((cat,i) => (
            <p key={i}>{cat} </p>
          ))}
        </div>
        <p>director : {movie.director} </p>
        <p>writer : {movie.writer.map(w=>w )} </p>
      </div>
    </div>
  );
}

export default MovieBox;
