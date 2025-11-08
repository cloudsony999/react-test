function App() {

  const name='Amitava Chatterjee';
  let x=10;
  let y=20;

function show(){
  return "We are learning React!!!"
}

  return (
    <div>
    <h1>This is React!!!!!</h1>
    <h1>This is Amitava</h1><hr />
    <p>This is a react class taught by {name}!!!!</p>
    <hr />
    <h1>the sum is {x+y}</h1>
    <h1>the multiple is {x*y}</h1>
    <h1>the message is {show()}</h1>
    </div>
  )
}

export default App
