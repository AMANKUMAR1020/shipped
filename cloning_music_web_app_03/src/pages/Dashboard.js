// import { Box, Button, Divider, Flex, Heading, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link,useNavigate,Outlet } from "react-router-dom";
import { logoutUser } from "../redux/slices/userSlice";
// import { client } from "../api";
// import ArtisteSong from "../components/ArtisteSong";
// import { playTrack, setTrackList } from "../redux/slices/playerSlice";
// import { AiOutlineLoading } from "react-icons/ai";
// import { MusicPlayer } from "../components/MusicPlayer";
import SongList from './SongList'
//import ArtistesPage from './ArtistesPage'

const Dashboard = () => {
//    const [loading, setLoading] = useState(false);
//    const [error, setError] = useState(false);
   const { user, token } = useSelector((state) => state.user);
//	const { currentTrack } = useSelector((state) => state.player);
   const navigate = useNavigate();
   const dispatch = useDispatch();

   const Logout = () => {console.log('Logout done');  dispatch(logoutUser()); navigate('/');}
   const GetArtistes = ()=>{console.log('GetArtsites page'); navigate('/artistes');}
   const GetProfile = ()=>{console.log('GetProfile page'); navigate('/profile');}
   const GetPlaylist = ()=>{console.log('GetPlaylist page'); navigate('/playlist');}

   return (
    <>
      <h2 style={{ color: 'blue', fontSize: '24px' }}>Dashboard</h2>
      <img
        src={user.image}
        alt={user.username}
        style={{ width: '60px', height: '60px' }}
      />
  
      <p style={{ fontWeight: 'bold' }}>{user ? user.username : ''}</p>
      <button style={{ backgroundColor: 'green', color: 'white' }} onClick={Logout}>
        Logout
      </button>
      <button style={{ backgroundColor: 'blue', color: 'white' }} onClick={GetArtistes}>
        GetArtistes
      </button>
      <button style={{ backgroundColor: 'purple', color: 'white' }} onClick={GetPlaylist}>
        GetPlaylist
      </button>
      <button style={{ backgroundColor: 'orange', color: 'white' }} onClick={GetProfile}>
        {token ? user.username : ''}
      </button>
  
      <SongList />
      <Outlet />
    </>
  );
  
}















// // import { Box, Button, Divider, Flex, Heading, Text } from "@chakra-ui/react";
//  import { useEffect, useState } from "react";
//  import { useDispatch, useSelector } from "react-redux";
//  import { Link,useNavigate,Outlet } from "react-router-dom";
//  import { logoutUser } from "../redux/slices/userSlice";
// // import { client } from "../api";
// // import ArtisteSong from "../components/ArtisteSong";
// // import { playTrack, setTrackList } from "../redux/slices/playerSlice";
// // import { AiOutlineLoading } from "react-icons/ai";
// // import { MusicPlayer } from "../components/MusicPlayer";
// import SongList from './SongList'
// //import ArtistesPage from './ArtistesPage'

// const Dashboard = () => {
//     const [loading, setLoading] = useState(false);
// 	const [error, setError] = useState(false);
// 	const { user, token } = useSelector((state) => state.user);
// //	const { currentTrack } = useSelector((state) => state.player);
//     const navigate = useNavigate();
// 	const dispatch = useDispatch();

//     const Logout = () => {console.log('Logout done');  dispatch(logoutUser()); navigate('/');}
//     const GetArtistes = ()=>{console.log('GetArtsites page'); navigate('/artistes');}
//     const GetProfile = ()=>{console.log('GetProfile page'); navigate('/profile');}
//     const GetPlaylist = ()=>{console.log('GetPlaylist page'); navigate('/playlist');}

//     return (
//         <>
//         <h2>Dashboard</h2>
//         <img src={user.image}  alt={user.username} width="30px" height="30px"/>
        
//         <p>{user ? user.username : ''}</p>
//         <button onClick={Logout}>Logout</button>
//         <button onClick={GetArtistes}>GetArtistes</button>
//         <button onClick={GetPlaylist}>GetPlaylist</button>
//         <button onClick={GetProfile}>{token ? user.username : ''}</button>

//  //       <TopSongList/>
//         <SongList/>
//  //       <Navbar/>
//  //       <ArtistesPage/>
//         <Outlet/>
//         </>
//     )
// }




// oweroiw
// const TopSongList = () => {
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
// 			.get("/songs/top")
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
// seif





export default Dashboard