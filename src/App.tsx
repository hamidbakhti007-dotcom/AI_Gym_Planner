import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Onbording from './pages/Onboarding';
import Profile from './pages/Profile';
import Auth from './pages/Auth';
import Account from './pages/Account';
import Navbar from './components/layout/Navbar';


function App() {
  return (
    <BrowserRouter>
     <div className="min-h-screen flex flex-col">
      <Navbar/>
      <main className="flex-1">
      <Routes>
        <Route index element={<Home />} />
        <Route path="/Onbording" element={<Onbording/>} />
        <Route path="/profile" element={<Profile/>} />
        <Route path="/Auth/:pathname" element={<Auth/>} />
        <Route path="/Account/:pathname" element={<Account/>} />
      </Routes>
      </main>
      </div>
    </BrowserRouter>
  );
}

export default App;