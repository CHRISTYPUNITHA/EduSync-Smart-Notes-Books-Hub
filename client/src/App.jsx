import "./index.css";
import { Footer, Header } from "./components";
import { Login } from "./pages";

function App() {
  return (
    <>
      <div>
        <div className="fixed w-full">
          <Header />
        </div>
        <Login />
        <Footer />
      </div>
    </>
  );
}

export default App;
