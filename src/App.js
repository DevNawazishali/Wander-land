import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import Header from './Components/Header/Header';
import Footer from './Components/Footer/Footer';
import PrivacyPolicy from './Components/PrivacyPolicy/PrivacyPolicy';
import { Route, Routes } from 'react-router-dom';
import TermCondition from './Components/TermCondition/TermCondition';
import HomePage from './Components/HomePage/HomePage';
import ResponsiveWrapper from './ResponsiveWrapper';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <div className="App">
      <Toaster />
      {/* <ResponsiveWrapper> */}
        {/* Replace Header or keep it alongside NavigationBar */}
        <Header />

        {/* Main content with routing */}
        <Routes>
          <Route path='/' element={<HomePage />} />
          {/* <Route path='/Term&condition' element={<TermCondition />} /> */}
          {/* <Route path='/PrivacyPolicy' element={<PrivacyPolicy />} /> */}
        </Routes>

        <Footer />
      {/* </ResponsiveWrapper> */}
    </div>
  );
}

export default App;
