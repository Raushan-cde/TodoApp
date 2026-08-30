function EventProps () {

    const handleWelcomeUser = (user) => {
        alert(`Hey ${user} How are You ?`)
    }


     const handleMouseHover = () => {
        alert("Heyy Dont Touch Me (Oooouchhh)🫦🤭")
    }

    return (
        <>
        <WelcomeUser onClick={() => handleWelcomeUser("Raushan")} onMouseEnter = {handleMouseHover}/>
        </>
    )
}

export default EventProps;



const WelcomeUser = (props) => {

    const handleGreetings = () => {
        console.log("Good Morning EveryOne")
        props.onClick();
    }
    return(
        <>
        <button onClick={props.onClick}>Click</button>
        <br/>
         <br/>
        <button onMouseEnter={props.onMouseEnter}>Touch Me Babbyy🫦</button>
         <br/>
          <br/>
        <button onClick={handleGreetings}>Greetings</button>
        </>
    )
}