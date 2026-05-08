import { Toaster } from 'react-hot-toast';
import Dashboard from './pages/Dashboard';

const App = () => {
  return (
    <>
      <Dashboard />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          className: 'dark:!bg-gray-900 dark:!text-white',
        }}
      />
    </>
  );
};

export default App;
