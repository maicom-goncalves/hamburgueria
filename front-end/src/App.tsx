
import Input from './components/Input'

function App() {
  
  return (
    <>
      <div>
        <p className="bg-black p-6">
          <Input  title="Email" type="email"/>
          &nbsp;
          <Input  title="Password" type="password"/>
        </p>
      </div>
    </>
  )
}

export default App
