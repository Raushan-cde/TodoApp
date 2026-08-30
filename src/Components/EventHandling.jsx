import './EV.css';

function EventHandling () {
    function handleButtonClick (event) {
        console.log(event)
        console.log(event.target)
        console.log(event.type)
     
        alert('Hey I am on ClickEvent');
    }

    function handleWecomeUser (user) {
        console.log(`Hey ${user} Welcome`)
    }

    return (
        <>
        <div className='handle'>

        <button onClick={handleButtonClick}>Click Me!</button>

        <button onClick={() => handleWecomeUser("Raushan")}>Click Me!</button>
         <button onClick={() => handleWecomeUser("Ranjan")}>Click Me!</button>
        </div>
        </>
    )
}

export default EventHandling;