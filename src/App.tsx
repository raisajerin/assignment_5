import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Nav from "./components/Nav"
import Banner from "./components/Banner"
import Technologies from "./components/technologies/Technologies";
import { Suspense } from "react";
import type { Itechnologies } from "./types/technologiesType";
import Footer from "./components/Footer";
const technologiesFetch= async (): Promise<Itechnologies[]> => {
  const res = await fetch(`${import.meta.env.BASE_URL}data.json`);
  const data = await res.json();
  return data;
}
function App() {
  const technologiesPromise = technologiesFetch()
  return (
    <>
    <ToastContainer position="top-right" autoClose={2000} 
    />
   
      <Nav  />
      <Banner /> 
      <Suspense fallback = {<h2>Loading.......</h2>}>
      <Technologies technologiesPromise={technologiesPromise}/>
      </Suspense>
      <Footer/>
    </>
  )
}

export default App
