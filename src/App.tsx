import Navbar from './components/Navbar/Navbar';
import Hero from './sections/Hero/Hero';
import Models from './sections/Models/Models';
import Philosophy from './sections/Philosophy/Philosophy';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Models />
        <Philosophy />
      </main>
    </>
  );
}

export default App;