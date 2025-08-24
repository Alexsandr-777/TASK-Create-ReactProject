import { createElement, Fragment, useEffect, useState } from "react";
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
	return createElement(
		Fragment,
		null,

		createElement(
			"div",
			null,
			createElement(
				"a",
				{ href: "https://vite.dev", target: "_blank" },
				createElement("img", {
					src: viteLogo,
					className: "logo",
					alt: "Vite logo",
				})
			),
			createElement(
				"a",
				{ href: "https://react.dev", target: "_blank" },
				createElement("img", {
					src: reactLogo,
					className: "logo react",
					alt: "React logo",
				})
			)
		),
		createElement("h1", null, "Vite + React"),
		createElement(
			"div",
			{ className: "card" },
			createElement(
				"button",
				{ onClick: () => setCount((count) => count + 1) },
				"count is ${count}"
			),
			createElement(
				"p",
				null,
				"Edit",
				createElement(
					"code",
					null,
					"src/App.jsx",
					"and save to test HMR"
				)
			)
		),
		createElement(
			"p",
			{ className: "read-the-docs" },
			"Click on the Vite and React logos to learn more"
		),
		createElement("div", null, date)
	);
}

export default App;

// import { createElement, Fragment, useEffect, useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
// import "./App.css";
// import dayjs from "dayjs";

// function App() {
// 	//Декларатив
// 	const [count, setCount] = useState(0);
// 	const [date, setDate] = useState(dayjs().format("YYYY-MM-DD HH:mm:ss"));

// 	//Императив
// 	useEffect(() => {
// 		const timeOut = setTimeout(() => {
// 			setDate(dayjs().format("DD-MM-YYYY HH:mm:ss"));
// 		}, 1000);
// 		return () => clearTimeout(timeOut);
// 	}, [date]);
// 	//Декларатив
// 	return (
// 		<>
// 			<div>
// 				<a href="https://vite.dev" target="_blank">
// 					<img src={viteLogo} className="logo" alt="Vite logo" />
// 				</a>
// 				<a href="https://react.dev" target="_blank">
// 					<img
// 						src={reactLogo}
// 						className="logo react"
// 						alt="React logo"
// 					/>
// 				</a>
// 			</div>
// 			<h1>Vite + React</h1>
// 			<div className="card">
// 				//Императив
// 				<button onClick={() => setCount((count) => count + 1)}>
// 					count is {count}
// 				</button>
// 				//Декларатив
// 				<p>
// 					Edit <code>src/App.jsx</code> and save to test HMR
// 				</p>
// 			</div>
// 			<p className="read-the-docs">
// 				Click on the Vite and React logos to learn more
// 			</p>
// 			<div>{date}</div> // Декларатив
// 		</>
// 	);
// }

// export default App;
