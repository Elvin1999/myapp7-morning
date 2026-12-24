// import logo from "./logo.svg";
// import "./App.css";
// import { useEffect, useRef, useState } from "react";

// function VideoPlayer({ src, isPlaying }) {
//   const ref = useRef(null);

//   useEffect(() => {
//     if (isPlaying) {
//       ref.current.play();
//     } else {
//       ref.current.pause();
//     }
//   });

//   return <video ref={ref} src={src}></video>;
// }

// function App() {
//   const [isPlaying, setIsPlaying] = useState(false);

//   return (
//     <>
//       <button
//         onClick={() => {
//           setIsPlaying(!isPlaying);
//         }}
//       >
//         {isPlaying ? "Pause" : "Play"}
//       </button>
//       <VideoPlayer
//         isPlaying={isPlaying}
//         src="https://www.w3schools.com/html/mov_bbb.mp4"
//       />
//     </>
//   );
// }

// export default App;

// import React, { useEffect, useState } from "react";

// let renderCount = 0;
// export default function App() {
//   const [age, setAge] = useState(0);
//   const [name, setName] = useState("");
//   const [info, setInfo] = useState("");

//   // useEffect(() => {
//   //  setTimeout(() => {
//   //     ++renderCount;
//   //     console.log("Render completed -> "+renderCount);
//   //  }, 2000);
//   // });

//   // useEffect(() => {
//   //   ++renderCount;
//   //   console.log("Render completed -> " + renderCount);
//   // });

//   console.log("Component rendered");

//   // useEffect(() => {
//   //   ++renderCount;
//   //   console.log("Useeffect called in end -> " + renderCount);
//   // }, []);

//   // useEffect(() => {
//   //   ++renderCount;
//   //   console.log("Useeffect called in end -> " + renderCount);
//   // }, [name]);

//   return (
//     <div>
//       <h1>Info {info}</h1>

//       <h1>Age {age}</h1>
//       <h1>Name {name}</h1>
//       <button
//         onClick={() => {
//           setAge(age + 5);
//         }}
//       >
//         Set Age
//       </button>

//       <br />

//       <input value={name} onChange={(e) => setName(e.target.value)} />
//     </div>
//   );
// }



import React from 'react'
import AppTest from './AppTest'

export default function App() {
  return (
    <div>
      <AppTest />
    </div>
  )
}
