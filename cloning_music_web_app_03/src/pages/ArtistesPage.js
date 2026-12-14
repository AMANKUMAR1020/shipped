import { useEffect, useState } from "react";
import { AiOutlineLoading } from "react-icons/ai";
//import { Box, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import { client } from "../api";
import { Link } from "react-router-dom";
import './style/ArtistesPage.css'

const ArtistesPage = () => {
	const [artistes, setArtistes] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(false);

	const fetchArtistes = async () => {
		setLoading(true);
		setError(false);
		await client
			.get("users/allusers")
			.then((res) => {
				setArtistes(res.data);
				setLoading(false);
			})
			.catch(() => {
				setError(true);
				setLoading(false);
			});
	};

	useEffect(() => {
		fetchArtistes();
	}, []);

	return (
		<>
		<h1 className="title">Artistes</h1>
		<p className="description">Discover new artistes</p>
		<div className="artistes-container">
			{loading && artistes.length < 1 && (<AiOutlineLoading className="spin" size={36} />)}

				{artistes.map((artiste) => (
					<div key={artiste._id}>
						<img src={artiste.image} alt={artiste.username} width="150px" height="150px"/>
						
						<Link to={`${artiste._id}`}> <p>{artiste.name}</p> </Link>
					</div>

					//<Artiste key={artiste._id} artiste={artiste} />
				))}

			{error && (<div>Sorry, an error occured</div>)}
		</div>
		</>
	);
};












// import { useEffect, useState } from "react";
// import { AiOutlineLoading } from "react-icons/ai";
// //import { Box, Flex, Grid, Heading, Text } from "@chakra-ui/react";
// import { client } from "../api";
// import { Link } from "react-router-dom";

// const ArtistesPage = () => {
// 	const [artistes, setArtistes] = useState([]);
// 	const [loading, setLoading] = useState(true);
// 	const [error, setError] = useState(false);

// 	const fetchArtistes = async () => {
// 		setLoading(true);
// 		setError(false);
// 		await client
// 			.get("users/allusers")
// 			.then((res) => {
// 				setArtistes(res.data);
// 				setLoading(false);
// 			})
// 			.catch(() => {
// 				setError(true);
// 				setLoading(false);
// 			});
// 	};

// 	useEffect(() => {
// 		fetchArtistes();
// 	}, []);

// 	return (
// 		<>
// 		<h1>Artistes</h1>
// 		<p>Discover new artistes</p>
// 		<div>
// 			{loading && artistes.length < 1 && (<AiOutlineLoading className="spin" size={36} />)}

// 				{artistes.map((artiste) => (
// 					<div key={artiste._id}>
// 						<img src={artiste.image} alt={artiste.username} width="150px" height="150px"/>
						
// 						<Link to={`${artiste._id}`}> <p>{artiste.name}</p> </Link>
// 					</div>

// 					//<Artiste key={artiste._id} artiste={artiste} />
// 				))}

// 			{error && (<div>Sorry, an error occured</div>)}
// 		</div>
// 		</>
// 	);
// };












// export function Artiste({ artiste }) {
//     return (
//       <>
//           <Link to={`/artistes/${artiste?._id}`}>
// 	          <Text>{artiste.username}</Text>
//           </Link>
//       </>
//     );
//   }
  

export default ArtistesPage;



















// import { useEffect, useState } from "react";
// import { AiOutlineLoading } from "react-icons/ai";
// import { Box, Flex, Grid, Heading, Text } from "@chakra-ui/react";
// import { client } from "../api";
// import { Link } from "react-router-dom";

// const ArtistesPage = () => {
// 	const [artistes, setArtistes] = useState([]);
// 	const [loading, setLoading] = useState(true);
// 	const [error, setError] = useState(false);

// 	const fetchArtistes = async () => {
// 		setLoading(true);
// 		setError(false);
// 		await client
// 			.get("users/allusers")
// 			.then((res) => {
// 				setArtistes(res.data);
// 				setLoading(false);
// 			})
// 			.catch(() => {
// 				setError(true);
// 				setLoading(false);
// 			});
// 	};

// 	useEffect(() => {
// 		fetchArtistes();
// 	}, []);

// 	return (
// 		<Box
// 			p={6}
// 			pb={32}
// 			minH="100vh"
// 			pt={{ base: 20, md: 6 }}
// 			pl={{ base: 4, md: 14, xl: 0 }}>
// 			<Box mb={6}>
// 				<Heading
// 					fontSize={{ base: "xl", md: "2xl" }}
// 					fontWeight="semibold"
// 					mb={{ base: 1, md: 3 }}>
// 					Artistes
// 				</Heading>
// 				<Text fontSize="sm" color="zinc.400">
// 					Discover new artistes
// 				</Text>
// 			</Box>
// 			{loading && artistes.length < 1 && (
// 				<Flex align="center" justify="center" color="accent.main" minH="20rem">
// 					<AiOutlineLoading className="spin" size={36} />
// 				</Flex>
// 			)}
// 			<Grid
// 				templateColumns={{
// 					base: "repeat(2, 1fr)",
// 					md: "repeat(3, 1fr)",
// 					lg: "repeat(4, 1fr)",
// 					xl: "repeat(5, 1fr)",
// 				}}
// 				gap={6}>
// 				{artistes.map((artiste) => (
// 					<Artiste key={artiste._id} artiste={artiste} />
// 				))}
// 			</Grid>
// 			{error && (
// 				<Box>
// 					<Text>Sorry, an error occured</Text>
// 				</Box>
// 			)}
// 		</Box>
// 	);
// };

// export function Artiste({ artiste }) {
//     return (
//       <>
//           <Link to={`/artistes/${artiste?._id}`}>
//           <Text>{artiste.username}</Text>
//             {/* <Text>{artiste._id}</Text> */}
//           </Link>
//           {/* {artiste.songs.map((song) => (
//             <Text key={song}>{song}</Text>
//           ))} */}
//       </>
//     );
//   }
  

// export default ArtistesPage;
