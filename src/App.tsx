import { PresentationDeck } from './components/PresentationDeck';
import { slides } from './data/slides';

export function App() {
  return <PresentationDeck slides={slides} />;
}

export default App;
