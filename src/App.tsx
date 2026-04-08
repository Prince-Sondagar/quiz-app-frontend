import { Toaster } from 'sonner';
import './App.css';
import Provider from './provider';
import Routers from './routes/Routers';


function App() {

  return (
    <>
      <Provider>
        <Routers />
      </Provider>

      <Toaster
        position="top-right"
        expand={false}
        richColors
        toastOptions={{
          duration: 5000,
        }}
      />
    </>
  )
}

export default App
