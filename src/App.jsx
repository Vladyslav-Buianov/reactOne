import './App.css'
// import { Fragment } from 'react'

const title = "Hello world!";
const message = "I'm verity";
const image = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkm99dOdmRY5uVk-3eyVDjcL-oC4szlDod60IdWMeF1w&s=10";
const desk = "Verity";
const user = {
  name: "Vladyslav",
  age: 13,
}

const link = "https://www.youtube.com/@VladyUK03-Play-yt";

function App() {

  return(
    // <Fragment>
    //   <h1>Hello world!</h1>
    //   <p>I'm verity</p>
    // </Fragment>
    <>
      <h1>{title}</h1>
      <p>{message}</p>
      <img src={image} alt={desk} />
      <p>{user.name}</p>
      <p>{user.age}</p>
      <a href={link} target='_blank'>Link to YouTube</a>
    </>
  )
}

export default App