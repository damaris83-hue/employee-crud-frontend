import { BrowserRouter, Routes, Route } from "react-router-dom";
import Viewbooks from "./Viewbookscrud/Viewbooks";
import Updateviews from "./Viewbookscrud/Updateviews";
import Addviews from "./Viewbookscrud/Addviews";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/add-views" element={<Addviews />} />
        <Route path="/Update-views/:id" element={<Updateviews />} />
        <Route path="/" element={<Viewbooks />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;