import { createBrowserRouter, RouterProvider } from 'react-router';
import './App.css';
import HomePage from './pages/HomePage';
import { EsemenyProvider } from './contexts/EsemenyContext';

const router = createBrowserRouter([
  {
    path:"/", element: <HomePage/>
  }
])
function App() {
  return (
    <div className="App">
      <header className="App-header">
        Esemenyek neked
      </header>
      <article>
        <EsemenyProvider>
          <RouterProvider router={router}/>
        </EsemenyProvider>
      </article>
    </div>
  );
}

export default App;
