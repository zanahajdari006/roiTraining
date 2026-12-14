// Session 26 · Practice starter (slide 12): MovieCard as Session 25 ended
function MovieCard(props) {
  return (
    // Task 2: ? : picks the class name
    <li className={props.watched ? 'movie watched' : 'movie'}>
      <span>
        {/* Bonus: || shows a fallback when there is no year */}
        {props.title} ({props.year || 'year unknown'})
      </span>

      {/* Task 2: ? : picks the text */}
      <span className="status">{props.watched ? 'Watched' : 'Not watched yet'}</span>

      {/* Task 1 and task 3: call the functions the parent passed down */}
      <button onClick={props.onToggle}>{props.watched ? 'Unwatch' : 'Watched it'}</button>
      <button onClick={props.onRemove}>Remove</button>
    </li>
  );
}

export default MovieCard;
