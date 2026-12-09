// Session 25 · Step 3 (slide 11)
import { Component } from 'react';

class Header extends Component {
  render() {
    // || gives a fallback: if title is missing or empty, show 'My List' instead
    return <h1>{this.props.title || 'My List'}</h1>;
  }
}

export default Header;
