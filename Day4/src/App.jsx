
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";

// import Home from "./Pages/Home";
// import About from "./Pages/About";
// import Services from "./Pages/Services";
// import Portfolio from "./Pages/Portfolio";
// import Contact from "./Pages/Contact";

// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/services" element={<Services />} />
//         <Route path="/portfolio" element={<Portfolio />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>

//     </BrowserRouter>
//   );
// }

// export default App;

import React from "react";
import Todos from "./Pages/Todos";

function App() {
  return (
    <div>
      <Todos />
    </div>
  );
}

export default App;