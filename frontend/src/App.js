import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

// Components
import Navbar from './components/layouts/Navbar';
import Footer from './components/layouts/Footer';
import Container from './components/layouts/Container';
import Message from './components/layouts/Message';

// Pages
import Login from './components/pages/auth/Login';
import Register from './components/pages/auth/Register';
import Home from './components/pages/Home';
import Profile from './components/pages/User/Profile';
import MyPets from './components/pages/Pet/MyPets';
import EditPet from './components/pages/Pet/EditPet';
import AddPet from './components/pages/Pet/AddPet';
import PetDetails from './components/pages/Pet/PetDetails';
import MyAdoptions from './components/pages/Pet/MyAdoptions';

//* Context
import { UserProvider } from './context/UserContext';

function App() {
  return (
    <Router>
      <UserProvider>
        <div className="app">
          <Navbar />
          <Message />
          <main className="main">
            <Container>
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/user/profile" element={<Profile />} />
                <Route path="/register" element={<Register />} />
                <Route path="/pet/mypets" element={<MyPets />} />
                <Route path="/pet/add" element={<AddPet />} />
                <Route path="/pet/edit/:id" element={<EditPet />} />
                <Route path="/pet/myadoptions" element={<MyAdoptions />} />
                <Route path="/pet/:id" element={<PetDetails />} />
                <Route path="/" element={<Home />} />
              </Routes>
            </Container>
          </main>
          <Footer />
        </div>
      </UserProvider>
    </Router >
  );
}

export default App;
