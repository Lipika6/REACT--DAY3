import Header from './Header';
import Footer from './Footer';
import StatusCard from './StatusCard';
import NavLink from './NavLink';

function App() {
  return (
    <div>
      <Header />

      <main style={{ padding: '1rem' }}>
        <button className="btn">Global Button</button>

        <StatusCard type="success">Success Status</StatusCard>
        <StatusCard type="error">Error Status</StatusCard>

        <nav style={{ marginTop: '1rem' }}>
          <NavLink href="#">Home</NavLink>
          <NavLink href="#">Contact</NavLink>
        </nav>
      </main>

      <Footer />
    </div>
  );
}

export default App;
