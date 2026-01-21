// import logo from './logo.svg';
// import './App.css';
// import Header from './components/Header';
// import Form from './components/Form';
// import Footer from './components/Footer';
import { useState } from 'react';
import DisplayMessage from './components/DisplayMessage';


function App(){
  const[message,setMessage]=useState("Initial Message");

  return(
    <div>
      <DisplayMessage message={message} />
      <button onClick={()=>
        setMessage("Message Updated!")}>Update Message</button>
 
    </div>
  );
}

export default App;

// function App() {
//   return (
//     <>
//         <Header />
//     <Form />
//     <Footer />
//     </>

//   )
// }


