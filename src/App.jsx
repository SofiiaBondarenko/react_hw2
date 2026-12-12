import Greeting from './components/greeting'
import Message from './components/Message'
import Button from './components/Button';
import './App.css'

function App() {
  function btnClick() {
    console.log('click');
  }

  return (
    <>
      <Greeting name={"Софія"} />
      <Message text={"react"} />
      <Button onClick={btnClick } />
    </>
  )
}

export default App
