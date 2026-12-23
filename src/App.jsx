import { BrowserRouter } from "react-router-dom";
import AnimRoutes from "./components/AnimRoutes.jsx";
import Header from "./components/Header.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <AnimRoutes />
    </BrowserRouter>
  );
};

export default App;
