import { useState } from "react";
import { Outlet, useNavigate } from 'react-router-dom';
import { useDispatch } from "react-redux";
import { client } from "../../api/index";
import { loginUser, setUser } from "../../redux/slices/userSlice";
import { resetPlayer } from "../../redux/slices/playerSlice";
import useTitle from "../useTitle";
import Timer from "../Timer";

const LoginPage = () => {

	useTitle('Login Page');

	const [error, setError] = useState(null);
	const [loading, setLoading] = useState(false);
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const navigate = useNavigate();
	const dispatch = useDispatch();

	// Validate the username and password fields
	const validateFields = () => {
		if (username === "" || password === "") {
			setError("All fields are required!");
			return false;
		} else {
			setError(null);
			return true;
		}
	};

	// Handle the login action
	const handleLogin = async (e) => {
		e.preventDefault();  // Prevent form submission (page reload)
		if (validateFields()) {
			setLoading(true);
			try {
				const res = await client.post("/users/login", { username, password });
				console.log(username,password)
				dispatch(resetPlayer());
				dispatch(loginUser(res.data));
				dispatch(setUser(res.data.user));

				// Navigate to the dashboard after successful login
				navigate('/dash');
			} catch (err) {
				setError(err?.response?.data?.message || "An error occurred.");
			} finally {
				setLoading(false);
			}
		}
	};

	// Show loading screen while waiting for the response
	if (loading) {
		return (
			<>
				<Timer />
			</>
		);
	}

	return (
		<>
			<h1 className="headline1">Login</h1>
			<div className="formparant">
				<form className="form" onSubmit={handleLogin}>
					<input
						type="text"
						placeholder="Enter Username here..."
						className="login_input"
						value={username}
						onChange={(e) => setUsername(e.target.value)}
					/>
					<input
						type="password"
						placeholder="Enter Password here..."
						className="login_input"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
					/>
					{error && <p className="error">{error}</p>}
					<button className="login_button" type="submit" disabled={loading}>
						{loading ? "Logging in..." : "Login"}
					</button>
					<article className="text">
						new here{" "}
						<p onClick={() => navigate('/auth/register')} className="naviagate_link">
							create account
						</p>
					</article>
				</form>
			</div>
			<Outlet />
		</>
	);
};

export default LoginPage;


















// import { useState } from "react";
// import { Outlet, useNavigate } from 'react-router-dom';
// import { useDispatch } from "react-redux";
// import { client } from "../../api/index";
// import { loginUser,setUser } from "../../redux/slices/userSlice";
// import { resetPlayer } from "../../redux/slices/playerSlice";
// // import '../style/Register.css'
// // import MyNavbar from "../MyNavbar";
// // import Footer from "../Footer";
// import useTitle from "../useTitle";
// import Timer from "../Timer";
// const LoginPage = () => {

// 	useTitle('Login Page')

// 	const [error, setError] = useState(null);
// 	const [loading, setLoading] = useState(false);
// 	const [username, setUsername] = useState("");
// 	const [password, setPassword] = useState("");
// 	const navigate = useNavigate();
// 	const dispatch = useDispatch();

// 	const validateFields = () => {
// 		if (username === "" || password === "") {
// 			setError("All fields are required!");
// 			return false;
// 		} else {
// 			setError(null);
// 			return true;
// 		}
// 	};

// 	console.log(username, password)

// 	const handleLogin = async () => {
// 		if (validateFields()) {
// 			setLoading(true);
// 			await client.post("/users/login", {username,password,})
// 				.then((res) => {
// 					dispatch(resetPlayer());
// 					dispatch(loginUser(res.data));

// 					console.log(res.data)
// 					dispatch(setUser(res.data.user))

// 					navigate('/dash')
// 				})
// 				.catch((err) => {
// 					setError(err?.response?.data?.message);
// 				});
// 				setLoading(false);
// 		}
// 	};

// 	// if(loading){
// 	// 	return (<>
// 	// 		<Timer/>
// 	// 	</>)
// 	// }

// 	return (
// 	<>
// 	{/* <MyNavbar/> */}

// 	<h1 className="headline1">Login</h1>
// 	<div className="formparant">
// 		<form className="form">
// 			<input type="text" placeholder="Enter Username here..." className="login_input"
// 				value={username}
// 				onChange={(e) => setUsername(e.target.value)}
// 			/>
// 			<input type="password" placeholder="Enter Password here..." className="login_input"
// 				value={password}
// 				onChange={(e) => setPassword(e.target.value)}
// 			/>

// 			{/* <div className="div">
// 				<label htmlFor="username" className="label">Username</label>
// 				<input type="text" placeholder="Enter Username here..." name="username" className="input"
// 				value={username}
// 				onChange={(e) => setUsername(e.target.value)}
// 				/>
// 			</div>

// 			<div className="div">
// 				<label htmlFor="password" className="label">Password</label>
// 				<input type="password" placeholder="Enter Password here..." name="password" className="input"
// 				value={password}
// 				onChange={(e) => setPassword(e.target.value)}
// 				/>
// 			</div> */}
// 			{error && <p className="error">{error}</p>}
// 			<button className="login_button" onClick={handleLogin}>Login</button>

// 			{/* <div className="button-div">
// 				<button className="button" onClick={()=>{navigate(-1)}}>Back</button>
// 				<button className="button" onClick={handleLogin}>Login</button>
// 			</div> */}
// 			<article className="text">new here <p onClick={()=>navigate('/auth/register')} className="naviagate_link">create account</p></article>
// 		</form>
// 	</div>
// 	<Outlet/>
// 	{/* <Footer/> */}
// 	</>
// 	);
	
// };

// export default LoginPage;
