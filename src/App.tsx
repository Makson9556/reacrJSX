// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App

function App() {
  const myName: string = "Твоє ім'я"; 

  const favoriteSite = {
    name: "Google",
    url: "https://www.google.com/",
  };

  const a: number = 10;
  const b: number = 25;
  const sum = a + b;

  const colors: string[] = ["Червоний", "Синій", "Зелений"];

  return (
    <div>
      <h1>{myName}</h1>

      <p>Ласкаво просимо до нашого сайту!</p>

      <img
        src="https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.kitekat.ru%2Farticles%2Fpochemu-koshki-murchat&psig=AOvVaw0Sd_Z2mYLtKNGat8sWK-4t&ust=1765372422935000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCJi4g_rKsJEDFQAAAAAdAAAAABAE"
        alt="Кiт"
      />

      <p>
        Улюблений сайт:{" "}
        <a href={favoriteSite.url} target="_blank" rel="noreferrer">
          {favoriteSite.name}
        </a>
      </p>

      <p>Сума чисел {a} і {b} дорівнює: {sum}</p>

      <ul>
        {colors.map((color, index) => (
          <li key={index}>{color}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;