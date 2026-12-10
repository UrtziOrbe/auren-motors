import Navbar from './components/Navbar/Navbar';
import Hero from './sections/Hero/Hero';
import { Models } from './sections/Models/Models';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Models />
      </main>
    </>
  );
}

export default App;