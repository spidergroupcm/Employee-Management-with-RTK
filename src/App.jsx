import Employees from "./component/Employees/Employees"
import Footer from "./component/footer/Footer"
import Navbar from "./component/navbar/Navbar"

function App() {

  return (
    <div className="min-h-screen w-full flex flex-col">
    <Navbar/>
    <Employees/>
    <div className="flex-1">

    </div>
    <Footer/>
    </div>
  )
}

export default App
