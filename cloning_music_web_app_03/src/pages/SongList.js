// import { Box, Button, Divider, Flex, Heading, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link,useNavigate } from "react-router-dom";
import { client } from "../api";
import ArtisteSong from "../components/ArtisteSong";
import { playTrack, setTrackList } from "../redux/slices/playerSlice";
import { AiOutlineLoading } from "react-icons/ai";
import { MusicPlayer } from "../components/MusicPlayer";
import './style/SongList.css'

const SongList = () => {
	const [songs, setSongs] = useState([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(false);
	const [errorMsg, setErrorMsg] = useState('');
	const { user, token } = useSelector((state) => state.user);
	const { currentTrack } = useSelector((state) => state.player);
	const dispatch = useDispatch();
    const naviagate = useNavigate();

	const fetchSongs = async () => {
		setLoading(true);
		setError(false);
		await client
			.get("/songs")
			.then((res) => {
				setLoading(false);
				setSongs(res.data);
			})
			.catch((e) => {
				setLoading(false);
				setError(true);
				setErrorMsg(e);
			});
	};

	useEffect(() => {
		fetchSongs();
		// fetchfavorites();
		// fetchTopSongs();
	}, []);

	const onPlay = (song) => {
		const index = songs?.findIndex((s) => s._id == song._id);

		dispatch(setTrackList({ list: songs, index }));
		dispatch(playTrack(song));
	};

	// if (!user) {
	// 	return (<div>
	// 	Please login
	// 	</div>);
	// }

	return (
		<div className="Container">
			<h1 className="Heading">SongList</h1>

			{loading && songs.length < 1 && (<AiOutlineLoading className="AiOutlineLoading" size={36} />)}
		 	{error && (<p className="Empty-Song-List-Message">Sorry, an error occured</p>)}
		 	
			<div className="SongList">
			{songs?.map((song) => (
				<ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
			))}
		 	</div>
		 	
			{!loading && !error && songs.length < 1 && (<p className="ErrorMessage">{"You haven't any songs yet..."}</p>)}

            {currentTrack && <MusicPlayer />}
		</div>
	);
};

export default SongList;
















// import { Box, Button, Divider, Flex, Heading, Text } from "@chakra-ui/react";
// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link,useNavigate } from "react-router-dom";
// import { client } from "../api";
// import ArtisteSong from "../components/ArtisteSong";
// import { playTrack, setTrackList } from "../redux/slices/playerSlice";
// import { AiOutlineLoading } from "react-icons/ai";
// import { MusicPlayer } from "../components/MusicPlayer";

// const SongList = () => {
// 	const [favorites, setFavorites] = useState([]);
// 	const [loading, setLoading] = useState(false);
// 	const [error, setError] = useState(false);
// 	const { user, token } = useSelector((state) => state.user);
// 	const { currentTrack } = useSelector((state) => state.player);
// 	const dispatch = useDispatch();
//     const naviagate = useNavigate();

// 	const fetchFavorites = async () => {
// 		setLoading(true);
// 		setError(false);
// 		await client
// 			.get("/songs")
// 			.then((res) => {
// 				setLoading(false);
// 				setFavorites(res.data);
// 			})
// 			.catch(() => {
// 				setLoading(false);
// 				setError(true);
// 			});
// 	};

// 	useEffect(() => {
// 		//token && fetchFavorites();
// 		fetchFavorites();
// 	}, []);

// 	const onPlay = (song) => {
// 		const index = favorites?.findIndex((s) => s._id == song._id);

// 		dispatch(setTrackList({ list: favorites, index }));
// 		dispatch(playTrack(song));
// 	};

// 	if (!user) {
// 		return (
// 			<Flex align="center" justify="center" h="100vh">
// 				<Flex direction="column" align="center" gap={4}>
// 					<Text textAlign="center" color="zinc.500">
// 						Please login to see your favorites
// 					</Text>
// 					<Link to="/auth/login">
// 						<Button variant="unstyled" bg="accent.main" px={6}>
// 							Login
// 						</Button>
// 					</Link>
// 				</Flex>
// 			</Flex>
// 		);
// 	}

// 	return (
// 		<Box
// 			p={4}
// 			pb={32}
// 			minH="100vh"
// 			pt={{ base: 20, md: 6 }}
// 			pl={{ base: 4, md: 14, xl: 0 }}>
// 			<Box mb={6}>
// 				<Heading
// 					fontSize={{ base: "lg", md: "2xl" }}
// 					fontWeight="semibold"
// 					mb={1}>
// 					Favorites
// 				</Heading>
// 				<Text fontSize="sm" color="zinc.400">
// 					Your favorite songs
// 				</Text>
// 				<Button onClick={()=>{naviagate('/profile')}}>All favorite</Button>
// 			</Box>
// 			<Divider h="1px" border={0} bg="gray.500" />
// 			{loading && favorites.length < 1 && (
// 				<Flex align="center" justify="center" color="accent.main" minH="20rem">
// 					<AiOutlineLoading className="spin" size={36} />
// 				</Flex>
// 			)}
// 			{error && (
// 				<Text color="zinc.300" my={2}>
// 					Sorry, an error occured
// 				</Text>
// 			)}
// 			<Flex direction="column" gap={4} mt={4}>
// 				{favorites?.map((song) => (
// 					<ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
// 				))}
// 			</Flex>
// 			{!loading && !error && favorites.length < 1 && (
// 				<Text>{"You haven't liked any songs yet..."}</Text>
// 			)}

//             {currentTrack && <MusicPlayer />}
// 		</Box>
// 	);
// };

// export default SongList;
