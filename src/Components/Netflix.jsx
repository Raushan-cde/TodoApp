


// function Netflix () {

// const name = "Reacher";
// const ratings = '9.6';

// let age = 19;

// function returnGenre () {
//   const genre = 'Thriller';
//   return genre;
// }

// // let canWatch = 'Not Available';
// // if(age >= 18) canWatch = 'Watch Now'

// const canWatch = () => {
//   if(age >= 18) return 'Watch Now'
//   return 'Not Available';
// }

// // if (age < 18) {
// //   return (
// //     <>
// //      <div>
// //       <img src="Reacher.jpg" alt="Reacher.jpg" height="300px" width="40%" />
// //     </div>
// //       <h1>Name : {name}</h1>
// //       <h3>Rating : {ratings}</h3>
// //       <p>Reacher is an American action crime television series developed by Nick Santora for Amazon Prime Video. Based on the Jack Reacher novel series by Lee Child, it stars Alan Ritchson as the title character, a self-proclaimed drifter and former U.S. Army military police officer with formidable strength, intellect, and abilities. During his travels, Reacher crosses paths with dangerous criminals and battles them.
// //         The first season, based on the first novel in the series, Killing Floor, was released on February 4, 2022. </p>
// //         <p>Genre : {returnGenre()}</p>
// //         <button>Not Available</button>
// //         </>
// //   )
// // }

//   return (
//     <>
//      <div>
//       <img src="Reacher.jpg" alt="Reacher.jpg" height="300px" width="40%" />
//     </div>
//       <h1>Name : {name}</h1>
//       <h3>Rating : {ratings}</h3>
//       <p>Reacher is an American action crime television series developed by Nick Santora for Amazon Prime Video. Based on the Jack Reacher novel series by Lee Child, it stars Alan Ritchson as the title character, a self-proclaimed drifter and former U.S. Army military police officer with formidable strength, intellect, and abilities. During his travels, Reacher crosses paths with dangerous criminals and battles them.
//         The first season, based on the first novel in the series, Killing Floor, was released on February 4, 2022. </p>
//         <p>Genre : {returnGenre()}</p>
//         {/* <button>{age >= 18 ? 'Watch Now' : 'Not Available'}</button> */}
//         {/* <button>{canWatch}</button> */}
//         <button>{canWatch()}</button>
//         </>
//   )
// };

// export default Netflix;


// export const Header = () => {
//   return (
//     <>
//     <p>CopyRight @RaushanGupta</p>
//     </>
//   )
// }

//   export const Footer = () => {
//   return (
//     <>
//     <p>CopyRight @Raushan</p>
//     </>
//   )
// }

// import series from "../Api/series.json";
// import CardSeries from "./CardSeries";

// function Netflix ()  {
//   return (
//     <ul>

//   {series.map((currElm) => { 
//     return <CardSeries key={currElm.id} currElm = {currElm}/>
// })} 
// </ul>
// )
// }


// export default Netflix;




import series from "../Api/series.json";
import CardSeries from "./CardSeries";

function Netflix ()  {
  return (
    <ul className="grid grid-three--cols">

  {series.map((currElm) => { 
    return <CardSeries key={currElm.id} data = {currElm}/>
})} 
</ul>
)
}


export default Netflix;