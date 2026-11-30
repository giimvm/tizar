import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import ComoFunciona from "./components/ComoFunciona/ComoFunciona";
import AreasAtuacao from "./components/AreasAtuacao/AreasAtuacao";
import Diferenciais from "./components/Diferenciais/Diferenciais";
import Resultados from "./components/Resultados/Resultados";
import ModeloComercial from './components/ModeloComercial/ModeloComercial'
import Contato from "./components/Contato/Contato";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <ComoFunciona />
      <AreasAtuacao />
      <Diferenciais />
      <Resultados />
      <ModeloComercial/>      
      <Contato />
      <Footer />
    </>
  );
}

export default App;