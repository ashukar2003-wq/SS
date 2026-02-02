import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { persistor, store } from './core/store/index.js';
import { LoadingSpinner } from './shared/components/feedback/LoadingSpinner.jsx';
import { NotificationManager } from './shared/components/feedback/NotificationManager.jsx';
import { ToastContainer } from './shared/components/ui/index.js';
import { AppRouter } from './shared/router/AppRouter.jsx';

/**
 * Root App Component
 * Entry point for the entire application with global providers and setup
 */
function App() {
  return (
    <Provider store={store}>
      <PersistGate
        loading={<LoadingSpinner fullscreen text="Loading application..." />}
        persistor={persistor}
      >
        <div className="App">
          {/* Main application router */}
          <AppRouter />

          {/* Global notification system */}
          <NotificationManager />

          {/* Redux-connected Toast Container */}
          <ToastContainer position="top-right" />
        </div>
      </PersistGate>
    </Provider>
  );
}

export default App;
