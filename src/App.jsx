import './App.css'
import Info from './components/info'
import Data from './components/data'



function App() {
  return (
    <div className='wrapper'>
      <div className='main'>
        <div className='container'>
          <div className='row'>
            <div className='col-sm-5 info'>
      <Info />
      </div>
      <div className='col-sm-7 form'>
      <Data />
      </div>
          </div>
        </div>
      </div>
    </div>
   
  )
}

export default App

