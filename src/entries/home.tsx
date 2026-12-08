import { SIGNAL_ANCHORS } from '../home/home';
import HomePage from '../pages/HomePage';
import { renderPage } from './render';

// The Signal case study used to be the homepage; forward its old section links.
const anchor = window.location.hash.slice(1);
if ((SIGNAL_ANCHORS as ReadonlyArray<string>).includes(anchor)) {
  window.location.replace(`signal/#${anchor}`);
} else {
  renderPage(HomePage);
}
