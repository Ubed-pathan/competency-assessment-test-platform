import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './store';
import LoginForm from './components/auth/LoginForm';
import Loading from './components/ui/Loading';

// Placeholder components - we'll create these next
const Dashboard = () => <div>Dashboard Coming Soon</div>;
const AdminDashboard = () => <div>Admin Dashboard Coming Soon</div>;
const Assessment = () => <div>Assessment Coming Soon</div>;
const NotFound = () => <div>404 - Page Not Found</div>;

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<Loading fullScreen message="Loading application..." />} persistor={persistor}>
        <Router>
          <div className="App">
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<LoginForm />} />
              <Route path="/register" element={<div>Register Coming Soon</div>} />
              <Route path="/forgot-password" element={<div>Forgot Password Coming Soon</div>} />
              
              {/* Protected Routes */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/assessment/*" element={<Assessment />} />
              
              {/* Admin Routes */}
              <Route path="/admin/*" element={<AdminDashboard />} />
              
              {/* Default Routes */}
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </Router>
      </PersistGate>
    </Provider>
  );
}

export default App;
