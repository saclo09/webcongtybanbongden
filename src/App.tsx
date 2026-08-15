import { BrowserRouter, Route, Routes } from "react-router-dom";
import { StorefrontProvider } from "./store/StorefrontContext";
import { StorefrontPage } from "./storefront/StorefrontPage";
import { AdminApp } from "./admin/AdminApp";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <StorefrontProvider>
              <StorefrontPage />
            </StorefrontProvider>
          }
        />
        <Route path="/admin/*" element={<AdminApp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
