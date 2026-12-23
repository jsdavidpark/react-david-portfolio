import { BrowserRouter } from "react-router-dom";
import AnimRoutes from "./components/layout/AnimRoutes.jsx";
import Header from "./components/layout/Header.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <AnimRoutes />
    </BrowserRouter>
  );
};

export default App;
