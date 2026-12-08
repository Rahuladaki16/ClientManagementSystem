import Clients from "./pages/Clients";
import EditClient from "./pages/EditClient";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import AddClient from "./pages/AddClient";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">

        <Sidebar />

        <main className="main-content">
          <Header />

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add-client" element={<AddClient />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/edit-client/:id" element={<EditClient />} />
          </Routes>

        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
