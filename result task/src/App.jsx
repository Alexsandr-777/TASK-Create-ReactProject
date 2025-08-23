import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import dayjs from "dayjs";

function App() {
	//Декларатив
	const [count, setCount] = useState(0);
	const [date, setDate] = useState(dayjs().format("YYYY-MM-DD HH:mm:ss"));

	//Императив
	useEffect(() => {
		const timeOut = setTimeout(() => {
			setDate(dayjs().format("DD-MM-YYYY HH:mm:ss"));
		}, 1000);
		return () => clearTimeout(timeOut);
	}, [date]);
	//Декларатив
	return (
		<>
			<div>
				<a href="https://vite.dev" target="_blank">
					<img src={viteLogo} className="logo" alt="Vite logo" />
				</a>
				<a href="https://react.dev" target="_blank">
					<img
						src={reactLogo}
						className="logo react"
						alt="React logo"
					/>
				</a>
			</div>
			<h1>Vite + React</h1>
			<div className="card">
				//Императив
				<button onClick={() => setCount((count) => count + 1)}>
					count is {count}
				</button>
				//Декларатив
				<p>
					Edit <code>src/App.jsx</code> and save to test HMR
				</p>
			</div>
			<p className="read-the-docs">
				Click on the Vite and React logos to learn more
			</p>
			<div>{date}</div> // Декларатив
		</>
	);
}

export default App;
