
import './App.css'
import ToDo from './ToDo';
import Actor from './Actor';
import Singer from './Singers';
import Library from './Library';

function App() {

    const books = [
      {id:1, bookName : "Bangla", price: 250 },
      {id:1, bookName : "English", price: 220 },
      {id:1, bookName : "Math", price: 290 },
      {id:1, bookName : "Accounting", price: 350 },
    ]

    const actors = ["Shehab", "Jeba", "Asma", "Yesmin", "Islam"];

    const singers = [
      {id:1, name: "Shehab", age:18},
      {id:2, name: "Jeba", age:28},
      {id:3, name: "Asma", age:38},
      {id:4, name: "Yesmin", age:58},
    ]
  // const time = 50;

  return (
    <>
      <h1>React Core Concepts</h1>

       <Library books={books}></Library>
      {
        actors.map(actor => <Actor actor={actor}></Actor>)
      }

      {
        singers.map(singer => <Singer singer={singer} id="s"></Singer> )
      }

      {/* <ToDo task='Learn React' isDone={true} time={time}></ToDo>
      <ToDo task='Revice JS' isDone={false}></ToDo>
      <ToDo task='lets break shower' isDone={true}></ToDo> */}

      {/* <Person></Person>
      <Developer name = "sehabul islam" tech ='JS'></Developer>
      <Developer name ="jeba asma" tech ='Phython'></Developer>
      <Developer name ="yesmin" tech ='react'></Developer>
      <Student name = 'Shehab' dapart='Bangla' class='12'></Student>
      <Student name = 'Shefat' dapart='Economics' class='Honors'></Student>
      <Student name = 'Sakib' dapart='English' class='10'></Student>
      <Player name='Shehab' goal='5' match='10'></Player>
      <Player name='Shefat' goal='8' match='11'></Player>
      <Salami event ='Eid Ul Fitor' salami="1000"></Salami>
      <Salami event ='Pass Korci' salami="500"></Salami>
      <MobilePhone name='vivo v50' brand='vivo' price='30000'></MobilePhone> */}
    </>
  )
}
// function MobilePhone ({name,brand,price}){
//   console.log(name,brand,price);
//   return(
//     <div className='student'>
//       <h2>Mobile Name: {name}</h2>
//       <h4>Brand Name: {brand}</h4>
//       <h4>Price: {price}</h4>
//     </div>
//   )
// }
// function Salami({event,salami}){
//   // console.log(event,salami);
//   return(
//     <div className='student'>
//       <h3>Salami For : {event}</h3>
//       <p>Amount : {salami} </p>
//     </div>
//   )
// }
// // const {name,goal,match} = {name:'Shehab', goalL:'5', match:'10'};
// function Player({name,goal,match}){
//   // console.log(keys);
//   return(
//     <div className='student'>
//       <h3>Name : {name}</h3>
//       <p>Goal : {goal}</p>
//       <p>Match : {match}</p>
//     </div>
//   )
// }
// function Developer(props){
//   // console.log(props);
//   return(
//     <div style={{
//       border : '2px solid green',
//       borderRadius: '20px',
//       marginTop : '5px'
//     }}>
//       <h3>Developer : {props.name}</h3>
//       <p>Technology : {props.tech}</p>
//     </div>
//   )
// }
// function Person(){
//   const personStyle = {
//     color: "red"
//   }
//   return(
//     <p id='' title='tooltip' style={personStyle}>Iam a Person</p>
//   )
// }
// function Student (property){
// console.log(property);
  // return (
  //   <div className='student'>
  //     <p>Name : {property.name}</p>
  //     <p>Department : {property.dapart}</p>
  //     <p>Class : {property.class}</p>
  //   </div>
  // )
// }

export default App
