function Navbar({ setSearch }) {
  return (
    <div className="navbar-container">
      <h2>Movies</h2>

      <form action="" onSubmit={function(event){
        event.preventDefault()
        setSearch(event.target.search.value)
      }}>
        <input type="search" placeholder="movies name"  name="search"/>
        <button type="submit" > search</button>
      </form>
    </div>
  );
}

export default Navbar;
