import { Routes, Route } from "react-router-dom";

import ListingPage from "./ListingPage";
import PhotoTour from "./PhotoTour";

export default function App() {

  return (

    <Routes>

      <Route
        path="/"
        element={<ListingPage />}
      />

      <Route
        path="/photo-tour"
        element={<PhotoTour />}
      />

    </Routes>

  );

}