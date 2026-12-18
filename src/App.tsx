import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar/Navbar";
import HomePage from "./pages/HomePage";
import ConfiguratorPage from "./pages/ConfiguratorPage";

function App() {
    return (
        <>
            <Navbar />

            <main>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/configurator" element={<ConfiguratorPage />} />
                </Routes>
            </main>
        </>
    );
}

export default App;