import About from './components/about';
import Building from './components/building';
import Footer from './components/footer';
import Hero from './components/hero';
import Menu from './components/Menu';

function App() {
  return (
    <div className='min-h-screen w-full flex items-center justify-center flex-col'>
      <Menu />
      <Hero />
      <About />
      <Building />
      <Footer />
    </div>
  );
}

export default App;
