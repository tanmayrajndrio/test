import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
      <Navbar />
      <div className="container" style={{ marginTop: "80px" }}>
        <h1 className="mt-5">Welcome!</h1>
        <p>This is the page content below the Bootstrap Navbar.</p>
      </div>
    </div>
  );
}

export default App;
