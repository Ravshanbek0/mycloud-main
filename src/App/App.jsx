import { useState, useEffect } from 'react';
import './App.css';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Suspense } from 'react';
import {
  Layout,
  Aboutus,
  Colocation,
  Contactus,
  Documents,
  Hosting,
  Onlinenvr,
  Payment,
  Privacypolicy,
  Termsservice,
  Vpsservise,
  Wb,
  Home,
  Certificate,

} from '../export';

import NotFound from '../Pages/NotFound/NotFound';
import Loader from '../Loader';
import ScrollToTop from '../components/Tools/ScrollToTop';

const DataLoader = ({ component: Component }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 500));
        setData({ loaded: true, path: location.pathname }); 
        setIsLoading(false);
      } catch (error) {
        console.error('Ma\'lumotlarni yuklashda xato:', error);
        setIsLoading(false);
      }
    };
    fetchData();
  }, [location.pathname]);
  return isLoading ? <Loader /> : <Component data={data} />;

};

function App() {

  return (
    <>
      <BrowserRouter>
        <Suspense fallback={<Loader />}>
          <ScrollToTop />
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<DataLoader component={Home} />} />
              <Route path='about-us' element={<DataLoader component={Aboutus} />} />
              <Route path='colocation' element={<DataLoader component={Colocation} />} />
              <Route path='contact-us' element={<DataLoader component={Contactus} />} />
              <Route path='documents' element={<DataLoader component={Documents} />} />
              <Route path='hosting' element={<DataLoader component={Hosting} />} />
              <Route path='onlinenvr' element={<DataLoader component={Onlinenvr} />} />
              <Route path='payment' element={<DataLoader component={Payment} />} />
              <Route path='privacy-policy' element={<DataLoader component={Privacypolicy} />} />
              <Route path='ssl-certificate' element={<DataLoader component={Certificate} />} />
              <Route path='terms-of-service' element={<DataLoader component={Termsservice} />} />
              <Route path='vps-servers' element={<DataLoader component={Vpsservise} />} />
              <Route path='Wb' element={<DataLoader component={Wb} />} />
            </Route>
            <Route path='*' element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </>
  );
}

export default App;