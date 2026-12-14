// Session 25 · Step 3 (slide 11): shown INSTEAD of the list when there are no items
function EmptyList() {
  return (
    <div className="empty">
      <p>Your list is empty.</p>
      <p>Use the buttons below to add something.</p>
    </div>
  );
}

export default EmptyList;
