import React, {useState} from 'react'

export default function UseStateHook() {
    //const [count, setCount] = useState(0);
    const[isUserLoggedIn, setIsUserLoggedIn] = useState(true);

  return (
    <div>
        {/* <h1>counter</h1>
        <h2>count {count}</h2>
        <button onClick={()=> setCount(count + 1)}>Increment</button><br/><br/>
        <button onClick={()=> setCount(count - 1)}>Decrement</button><br/><br/>
        <button onClick={()=> setCount(0)}>Reset</button> */}

        <h1>Conditional Rendering</h1>
        { isUserLoggedIn ? (
            <div>
                <h2>Welcome Back</h2>
                <button onClick={()=> setisUserLoggedIn(false)}>Logout</button>
            </div>):(<div>
                <h2>Please Login</h2>
                <button onClick={()=> setisUserLoggedIn(true)}>Login</button>
            </div>)}

    </div>
  )
}
