
function UserGreeting(props) {
    /*if(props.isLogged){
        return <h2 className = "welcome-message">Welcome back, {props.username}!</h2>
    }
    else{
        return <h2 classNmae = "login-prompt">Please sign up.</h2>
    }
    //return({props.isLogged ? <h1>Welcome back, {props.username}!</h1> : <h1>Please sign up.</h1> )*/
    const welcomeMessage = <h2 className='welcome-message'>Welcome back, {props.username}!</h2>
    const loginPrompt = <h2 className='login-prompt'>Please sign up.</h2>
    return(props.isLogged ?welcomeMessage : loginPrompt)  
}
//use prop types and default props as needed
export default UserGreeting