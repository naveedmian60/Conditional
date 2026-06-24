import { useState } from 'react'
import './App.css'
import ComponentA from './components/A';
import ComponentB from './components/B';
import ComponentC from './components/C';

function App() {
  // const isLogin = true;
  // // if (isLogin) {
  // const hasMessage = "Hi Naveed!"
  //   return(
  //     // <div>
  //     //   <h1>Welcome your login</h1>
  //     // </div>
  //     <div>
  //       {
  //         hasMessage
  //         ?
  //         <h1>{hasMessage}</h1>
  //         :
  //         null
  //       }
  //     </div>
  //   )
  // }
  // const option = "a";
  // let content = <h1>Naveed Ahmad</h1>
  // if (option === "a") {
  //   content = <ComponentA/>
  // }else if (option === "b"){
  //   content = <ComponentB/>
  // }else{
  //   content = <ComponentC/>        
  // }
  // const [toggle , setToggle] = useState(false);
  const [statusOption, setStatusOption] = useState("loading");
  const status = {
    loading: <h1>Loading.......</h1>,
    success: <h1>successfull</h1>,
    error: <h1>error!</h1>
  }
  return (
    <>
      {/* <div>
      {
        hasMessage
        ?
        <h1>{hasMessage}</h1>
        :
        null
      }
    </div>     */}
      {/* <div>{content}</div> */}
      {/* {
      toggle ? (
        <h1>toggle true ho chuka ha</h1>
      ) : (
        <h1>toggle false ho chuka ha </h1>
      )
    }
<button onClick={()=>{
  setToggle(!toggle)
}}> click me</button> */}
      {
        status[statusOption]
      }
<button onClick={() =>{
  setStatusOption('loading')
}}>Loading</button>
<button onClick={() =>{
  setStatusOption('success')
}}>Success</button>
<button onClick={() =>{
  setStatusOption('error')
}}>Error</button>
    </>
  )
}

export default App
