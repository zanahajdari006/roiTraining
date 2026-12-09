// Session 25 · Step 1 (slide 9): handling events and binding `this`
import { Component } from 'react';

class LikeButton extends Component {
  constructor(props) {
    super(props);
    this.state = { likes: 0, liked: false };

    // Way 1: bind in the constructor.
    // Try it: delete this line, save, click Like and read the error in the console.
    this.handleLike = this.handleLike.bind(this);
  }

  // A normal method. React gives it the event object.
  handleLike(event) {
    console.log('Event:', event.type, 'on', event.target.tagName);

    if (this.state.liked) {
      this.setState({ likes: this.state.likes - 1, liked: false });
    } else {
      this.setState({ likes: this.state.likes + 1, liked: true });
    }
  }

  // Way 2: a class field that holds an arrow function. No bind needed.
  handleReset = () => {
    this.setState({ likes: 0, liked: false });
  };

  // Used by way 3 below. This one takes an argument.
  addLikes(amount) {
    this.setState({ likes: this.state.likes + amount });
  }

  render() {
    return (
      <div className="like-box">
        <p>{this.state.likes} likes</p>

        {/* Pass the function itself: no () after handleLike */}
        <button onClick={this.handleLike}>{this.state.liked ? 'Unlike' : 'Like'}</button>

        <button onClick={this.handleReset}>Reset</button>

        {/* Way 3: an arrow function in the JSX. Use it when you need to pass an argument. */}
        <button onClick={() => this.addLikes(10)}>+10</button>
      </div>
    );
  }
}

export default LikeButton;
