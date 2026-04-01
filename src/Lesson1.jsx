// function Lesson1(props) {
//   return (
//     <div>
//       <h1>Name: {props.name} Age: {props.age}</h1>
     
//     </div>
//   );
// }

function Lesson1({ name, age }) {
  return (
    <div>
      <h1>Name: {name} Age: {age}</h1>
    </div>
  );
}

export default Lesson1;