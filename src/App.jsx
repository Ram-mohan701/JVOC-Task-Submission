// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (

//     // <>
//     //   <section id="center">
//     //     <div className="hero">
//     //       <img src={heroImg} className="base" width="170" height="179" alt="" />
//     //       <img src={reactLogo} className="framework" alt="React logo" />
//     //       <img src={viteLogo} className="vite" alt="Vite logo" />
//     //     </div>
//     //     <div>
//     //       <h1>Get started</h1>
//     //       <p>
//     //         Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//     //       </p>
//     //     </div>
//     //     <button
//     //       type="button"
//     //       className="counter"
//     //       onClick={() => setCount((count) => count + 1)}
//     //     >
//     //       Count is {count}
//     //     </button>
//     //   </section>

//     //   <div className="ticks"></div>

//     //   <section id="next-steps">
//     //     <div id="docs">
//     //       <svg className="icon" role="presentation" aria-hidden="true">
//     //         <use href="/icons.svg#documentation-icon"></use>
//     //       </svg>
//     //       <h2>Documentation</h2>
//     //       <p>Your questions, answered</p>
//     //       <ul>
//     //         <li>
//     //           <a href="https://vite.dev/" target="_blank">
//     //             <img className="logo" src={viteLogo} alt="" />
//     //             Explore Vite
//     //           </a>
//     //         </li>
//     //         <li>
//     //           <a href="https://react.dev/" target="_blank">
//     //             <img className="button-icon" src={reactLogo} alt="" />
//     //             Learn more
//     //           </a>
//     //         </li>
//     //       </ul>
//     //     </div>
//     //     <div id="social">
//     //       <svg className="icon" role="presentation" aria-hidden="true">
//     //         <use href="/icons.svg#social-icon"></use>
//     //       </svg>
//     //       <h2>Connect with us</h2>
//     //       <p>Join the Vite community</p>
//     //       <ul>
//     //         <li>
//     //           <a href="https://github.com/vitejs/vite" target="_blank">
//     //             <svg
//     //               className="button-icon"
//     //               role="presentation"
//     //               aria-hidden="true"
//     //             >
//     //               <use href="/icons.svg#github-icon"></use>
//     //             </svg>
//     //             GitHub
//     //           </a>
//     //         </li>
//     //         <li>
//     //           <a href="https://chat.vite.dev/" target="_blank">
//     //             <svg
//     //               className="button-icon"
//     //               role="presentation"
//     //               aria-hidden="true"
//     //             >
//     //               <use href="/icons.svg#discord-icon"></use>
//     //             </svg>
//     //             Discord
//     //           </a>
//     //         </li>
//     //         <li>
//     //           <a href="https://x.com/vite_js" target="_blank">
//     //             <svg
//     //               className="button-icon"
//     //               role="presentation"
//     //               aria-hidden="true"
//     //             >
//     //               <use href="/icons.svg#x-icon"></use>
//     //             </svg>
//     //             X.com
//     //           </a>
//     //         </li>
//     //         <li>
//     //           <a href="https://bsky.app/profile/vite.dev" target="_blank">
//     //             <svg
//     //               className="button-icon"
//     //               role="presentation"
//     //               aria-hidden="true"
//     //             >
//     //               <use href="/icons.svg#bluesky-icon"></use>
//     //             </svg>
//     //             Bluesky
//     //           </a>
//     //         </li>
//     //       </ul>
//     //     </div>
//     //   </section>

//     //   <div className="ticks"></div>
//     //   <section id="spacer"></section>
//     // </>

//     <>
//     <h1>Hello Ram!</h1>
//     <p>Today i am start react js    </p>

//     </>
//   )
// }

// export default App






















//ye code toogle button ka hai

// import { useState, useEffect } from "react";
// import "./App.css";

// function App() {
//   const [isDarkMode, setIsDarkMode] = useState(false);

//   // Apply the theme whenever isDarkMode changes
//   useEffect(() => {
//     if (isDarkMode) {
//       document.body.classList.add("dark");
//     } else {
//       document.body.classList.remove("dark");
//     }
//   }, [isDarkMode]);

//   // Toggle theme
//   function toggleTheme() {
//     setIsDarkMode((prev) => !prev);
//   }

//   return (
//     <div className="app">
//       <button onClick={toggleTheme}>
//         {isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
//       </button>

//       <h1>React Theme Toggle</h1>
//     </div>
//   );
// }

// export default App;




import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <Footer />
    </>
  );
}

export default App;