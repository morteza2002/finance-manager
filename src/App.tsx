import ThemeToggle from "./components/ThemeToggle";
import Home from "./pages/Home";
import { ToastContainer } from "react-toastify";
export default function App() {

return(
<>

        <ThemeToggle />
   
  <ToastContainer position="top-center" theme="colored" />
   <Home />
   </>
);
}
