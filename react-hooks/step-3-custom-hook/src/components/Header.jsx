// Session 27 · Step 1 (slide 9): the same Header as a function component
// A class with only render() becomes a plain function that returns the JSX.
function Header(props) {
  // || gives a fallback: if title is missing or empty, show 'My List' instead
  return <h1>{props.title || 'My List'}</h1>;
}

export default Header;
