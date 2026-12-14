// Session 25 · Step 3 (slide 11): the same Item, drawn differently when bought is true
function Item(props) {
  return (
    <li className={props.bought ? 'item bought' : 'item'}>
      <span>{props.name}</span>
      <span className="quantity">x{props.quantity}</span>
      <button onClick={props.onToggle}>{props.bought ? 'Undo' : 'Got it'}</button>
      <button onClick={props.onRemove}>Remove</button>
    </li>
  );
}

export default Item;
