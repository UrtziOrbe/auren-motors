import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";

import ScrollManager from "./components/ScrollManager/ScrollManager";
import Navbar from "./components/Navbar/Navbar";
import HomePage from "./pages/HomePage";
import Footer from "./components/Footer/Footer";
import NotFoundPage from "./pages/NotFoundPage/NotFoundPage";

const ConfiguratorPage = lazy(
    () => import("./pages/ConfiguratorPage")
);

function App() {
    return (
        <>
            <ScrollManager />
            <Navbar />

            <main>
                <Routes>
                    <Route path="/" element={<HomePage />} />

                    <Route
                        path="/configurator"
                        element={
                            <Suspense
                                fallback={
                                    <div className="page-loading" role="status">
                                        <p>Loading configuration...</p>
                                    </div>
                                }
                            >
                                <ConfiguratorPage />
                            </Suspense>
                        }
                    />

                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </main>

            <Footer />
        </>
    );
}

export default App;