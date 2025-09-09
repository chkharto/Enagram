import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./container/sidebar/SideBar.jsx";
import TextCompare from "./container/text compare/TextCompare.jsx";
import MartlMweri from "./container/martl mweri/MartlMweri";
import Text from "./container/text/Text";
import Sound from "./container/xma/Sound";
import Convert from "./container/konvertacia/Convert";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
          <Routes>
            <Route path="/" element={<MartlMweri />} />
            <Route path="/compare" element={<TextCompare />} />
            <Route path="/sound" element={<Sound />} />
            <Route path="/text" element={<Text />} />
            <Route path="/convert" element={<Convert />} />
          </Routes>
      </div>
    </Router>
  );
}

export default App;
