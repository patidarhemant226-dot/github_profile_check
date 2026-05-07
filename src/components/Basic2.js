import react from 'react'

function Basic2() { 
    return (
        <div>
           <form>
               <input type="text" placeholder="Enter your name" id='name' required/>
               <input type="email" placeholder="Enter your email" id='email' required/>
               <input type="password" placeholder="Enter your password" id='password' required minlength="6"/>
               <button type="submit">Submit</button>
             
           </form>
        </div>
    )
}
export default Basic2;