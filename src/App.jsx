import CounterApp from './app/Counter.jsx'

import './App.css'

function App() {

  return (
    <div className='flex flex-col items-center gap-4 p-6 bg-white rounded-lg shadow-md'>
      <h1 className='text-2xl text-black font-bold text-center'>Zustand Tutorial with Counter App</h1>
      <div className='flex gap-8'>
        <CounterApp /> 
      </div>
    </div>
      
  )
}

export default App
