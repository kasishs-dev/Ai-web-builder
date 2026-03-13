import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout, reset } from '../redux/slices/authSlice';
import { Layout, LogOut, LayoutDashboard, Rocket, ShoppingBag } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const onLogout = () => {
    dispatch(logout());
    dispatch(reset());
    navigate('/');
  };

  return (
    <nav className="fixed w-full z-50 glass border-b border-white/10 px-6 py-4 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2 group">
        <Rocket className="w-8 h-8 text-primary-500 group-hover:rotate-12 transition-transform" />
        <span className="text-xl font-bold tracking-tight">AI<span className="text-primary-500">Builder</span></span>
      </Link>

      <div className="flex items-center gap-6">
        <Link to="/marketplace" className="flex items-center gap-2 hover:text-primary-400 transition-colors">
          <ShoppingBag className="w-4 h-4" />
          <span>Marketplace</span>
        </Link>
        {user ? (
          <>
            <Link to="/dashboard" className="flex items-center gap-2 hover:text-primary-400 transition-colors">
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </Link>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-primary-400 transition-colors">Login</Link>
            <Link to="/register" className="px-5 py-2 rounded-full bg-primary-600 hover:bg-primary-500 text-white font-medium transition-colors">
              Get Started
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
