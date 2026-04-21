import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider }      from './context/AuthContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { TeamProvider }      from './context/TeamContext';
import ProtectedLayout       from './components/layout/ProtectedLayout';

// Pages
import PokedexPage       from './pages/PokedexPage';
import PokemonDetailPage from './pages/PokemonDetailPage';
import RegionsPage       from './pages/RegionsPage';
import RegionDetailPage  from './pages/RegionDetailPage';
import FavoritesPage     from './pages/FavoritesPage';
import ProfilePage       from './pages/ProfilePage';
import LoginPage         from './pages/LoginPage';
import RegisterPage      from './pages/RegisterPage';
import TeamPage          from './pages/TeamPage';

// Styles
import './index.css';
import './styles/layout.css';
import './styles/pokemon.css';

export default function App() {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <TeamProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/login"    element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              <Route element={<ProtectedLayout />}>
                <Route path="/"             element={<PokedexPage />} />
                <Route path="/pokemon/:id"  element={<PokemonDetailPage />} />
                <Route path="/regions"      element={<RegionsPage />} />
                <Route path="/regions/:id"  element={<RegionDetailPage />} />
                <Route path="/favorites"    element={<FavoritesPage />} />
                <Route path="/profile"      element={<ProfilePage />} />
                <Route path="/team"         element={<TeamPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </TeamProvider>
      </FavoritesProvider>
    </AuthProvider>
  );
}
