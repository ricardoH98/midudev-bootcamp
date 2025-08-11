/* 
const Title = ({course}) => <h1>{course}</h1>
*/

const Header = (props) => {
  return <h1>{props.course}</h1>
}

const Content = (props) => {
  console.log(props)
  return (
    <div>
      <Part namePart={props.parts[0]['name']} exercises={props.parts[0]['exercises']}></Part>
      <Part namePart={props.parts[1]['name']} exercises={props.parts[1]['exercises']}></Part>
      <Part namePart={props.parts[2]['name']} exercises={props.parts[2]['exercises']}></Part>
    </div>
  )
}

const Part = ({ namePart, exercises }) => <p>{namePart} {exercises}</p>

const Total = (props) => <p>Number of exercises {props.parts[0]['exercises'] + props.parts[1]['exercises'] + props.parts[2]['exercises']}</p>


// const App = () => {
//   const course = 'Half Stack application development'
//   const part1 = 'Fundamentals of React'
//   const exercises1 = 10
//   const part2 = 'Using props to pass data'
//   const exercises2 = 7
//   const part3 = 'State of a component'
//   const exercises3 = 14

//   return (
//     <div>
//       <Header course={course} />
//       <Content p1={part1} p2={part2} p3={part3} e1={exercises1} e2={exercises2} e3={exercises3}></Content>
//       <Total e1={exercises1} e2={exercises2} e3={exercises3} ></Total>
//     </div>
//   )
// }


// Ejercicios 1.3

// const App = () => {
//   const course = 'Half Stack application development'
//   const part1 = {
//     name: 'Fundamentals of React',
//     exercises: 10
//   }
//   const part2 = {
//     name: 'Using props to pass data',
//     exercises: 7
//   }
//   const part3 = {
//     name: 'State of a component',
//     exercises: 14
//   }

//   return (
//     <div>
//       <h1>{course}</h1>
//       <p>{part1.name} {part1.exercises}</p>
//       <p>{part2.name} {part2.exercises}</p>
//       <p>{part3.name} {part3.exercises}</p>
//       <p>Number of exercises {part1.exercises + part2.exercises + part3.exercises}</p>
//     </div>
//   )
// }


// Ejercicio 1.4

// const App = () => {
//   const course = 'Half Stack application development'
//   const parts = [
//     {
//       name: 'Fundamentals of React',
//       exercises: 10
//     },
//     {
//       name: 'Using props to pass data',
//       exercises: 7
//     },
//     {
//       name: 'State of a component',
//       exercises: 14
//     }
//   ]

//   return (
//     <div>
//       <Header course={course}></Header>
//       <Content parts={parts}></Content>
//       <Total parts={parts}></Total>
//     </div>
//   )
// }

// Ejercicio 1.5

const App = () => {
  const course = {
    name: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10
      },
      {
        name: 'Using props to pass data',
        exercises: 7
      },
      {
        name: 'State of a component',
        exercises: 14
      }
    ]
  }

  return (
    <div>
      <Header course={course.name}></Header>
      <Content parts={course.parts}></Content>
      <Total parts={course.parts} />
    </div>
  )
}

export default App