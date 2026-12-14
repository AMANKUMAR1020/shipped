import { resetPlayer, setTrackList, playTrack, setPlaying } from '../../redux/slices/playerSlice';
import { MusicPlayer } from "../../components/MusicPlayer";
import { Link, useNavigate, useParams } from "react-router-dom";
import ArtisteSong from "../../components/ArtisteSong";
import { AiOutlineLoading } from "react-icons/ai";
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from 'react';
import { client } from "../../api";
import SongList from "../SongList";
import '../style/ArtistePage.css'

export default function ArtistePage() {

    const { id } = useParams()
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);
    const { user, token } = useSelector((state) => state.user);
    const { currentTrack, trackList, currentIndex } = useSelector((state) => state.player);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    console.log("enter in ArtistePage");

    const getUserId = async () => {
        setLoading(true);
        setError(false);
        await client
            .get(`users/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then((res) => {
                setLoading(false);
                setData(res.data);
            })
            .catch(() => {
                setLoading(false);
                setError(true);
            });
        console.log("user.id", user.id);
    };

    useEffect(() => {
        if (token) {
            getUserId();
            dispatch(resetPlayer());
        }
        setPlaying(false);
    }, []);

  const onPlay = (song) => {
        let index = data.userCreateSongs?.findIndex((s) => s._id === song._id);
        if (index !== undefined && index !== null) {
			console.log(index, data.userCreateSongs)
            dispatch(setTrackList({ list: data.userCreateSongs, index }));
            dispatch(playTrack(song));
        }

		if(index === undefined && index === null){
			index = data.userFavoritesSongs?.findIndex((s) => s._id === song._id);
			if (index !== undefined && index !== null) {
				console.log(index, data.userFavoritesSongs)
				dispatch(setTrackList({ list: data.userFavoritesSongs, index }));
				dispatch(playTrack(song));
			}
		}

		if(index === undefined && index === null){
			index = data.userPlaylist?.findIndex((s) => s._id === song._id);
			if (index !== undefined && index !== null) {
				console.log(index, data.userPlaylist)
				dispatch(setTrackList({ list: data.userPlaylist, index }));
				dispatch(playTrack(song));
			}
		}
        
    };

    if(!token){
      return <>
          ArtistePage
      </>
    }

    return (
        <>
            <h1>ArtistePage</h1>
            {!loading && !error && !data && (<p>{"You haven't any songs yet..."}</p>)}

            <div>
                <h1 className='headTag'>User</h1>
                {/* <button onClick={()=>{navigate('/profile/edit')}}>	Profile Edit </button> */}

                <h2 className='paraTag'>{data?.user?.username}</h2>
                <h2 className='paraTag'>{data?.user?.name}</h2>
                <img src={data?.user?.image} alt={data?.user?.username} width="150px" height="150px"/>
            </div>

            <div>
                <h1>userCreateSongs</h1>
                {/* <button onClick={()=>{navigate('/profile/createsong')}}>Upload New</button> */}

                {loading && data?.userCreateSongs?.length < 1 && <p>You have not created any songs</p>}
                {error && (<p>Sorry, an error occurred</p>)}
                <div>
                    {data?.userCreateSongs?.map((song) => (
                        <ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
                    ))}
                </div>
            </div>

            <div>
                <h1>userFavoritesSongs</h1>
                {loading && data?.userFavoritesSongs?.length < 1 && <p>You have not favorited any songs</p>}
                {error && (<p>Sorry, an error occurred</p>)}
                <div>
                    {data?.userFavoritesSongs?.map((song) => (
                        <ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
                    ))}
                </div>
            </div>

            <div>
                <h1>userPlaylist</h1>
                {loading && data?.userPlaylist?.length < 1 && <p>You have not created any playlists</p>}
                {error && (<p>Sorry, an error occurred</p>)}
                <div>
                    {data?.userPlaylist?.map((song) => (
                        <ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
                    ))}
                </div>
            </div>
            {currentTrack && <MusicPlayer />}
        </>
    );
}















// import { resetPlayer, setTrackList, playTrack, setPlaying } from '../../redux/slices/playerSlice';
// import { MusicPlayer } from "../../components/MusicPlayer";
// import { Link, useNavigate, useParams } from "react-router-dom";
// import ArtisteSong from "../../components/ArtisteSong";
// import { AiOutlineLoading } from "react-icons/ai";
// import { useSelector, useDispatch } from "react-redux";
// import { useState, useEffect } from 'react';
// import { client } from "../../api";
// import SongList from "../SongList";

// export default function ArtistePage() {

//     const { id } = useParams()
//     const [data, setData] = useState({});
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(false);
//     const { user, token } = useSelector((state) => state.user);
//     const { currentTrack, trackList, currentIndex } = useSelector((state) => state.player);
//     const dispatch = useDispatch();
//     const navigate = useNavigate();

//     console.log("enter in ArtistePage");

//     const getUserId = async () => {
//         setLoading(true);
//         setError(false);
//         await client
//             .get(`users/${id}`, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             })
//             .then((res) => {
//                 setLoading(false);
//                 setData(res.data);
//             })
//             .catch(() => {
//                 setLoading(false);
//                 setError(true);
//             });
//         console.log("user.id", user.id);
//     };

//     useEffect(() => {
//         if (token) {
//             getUserId();
//             dispatch(resetPlayer());
//         }
//         setPlaying(false);
//     }, []);

//   const onPlay = (song) => {
//         let index = data.userCreateSongs?.findIndex((s) => s._id === song._id);
//         if (index !== undefined && index !== null) {
// 			console.log(index, data.userCreateSongs)
//             dispatch(setTrackList({ list: data.userCreateSongs, index }));
//             dispatch(playTrack(song));
//         }

// 		if(index === undefined && index === null){
// 			index = data.userFavoritesSongs?.findIndex((s) => s._id === song._id);
// 			if (index !== undefined && index !== null) {
// 				console.log(index, data.userFavoritesSongs)
// 				dispatch(setTrackList({ list: data.userFavoritesSongs, index }));
// 				dispatch(playTrack(song));
// 			}
// 		}

// 		if(index === undefined && index === null){
// 			index = data.userPlaylist?.findIndex((s) => s._id === song._id);
// 			if (index !== undefined && index !== null) {
// 				console.log(index, data.userPlaylist)
// 				dispatch(setTrackList({ list: data.userPlaylist, index }));
// 				dispatch(playTrack(song));
// 			}
// 		}
        
//     };

//     if(!token){
//       return <>
//           ArtistePage
//       </>
//     }

//     return (
//         <>
//             <h1>ArtistePage</h1>
//             {!loading && !error && !data && (<p>{"You haven't any songs yet..."}</p>)}

//             <div>
//                 <h1>User</h1>
//                 {/* <button onClick={()=>{navigate('/profile/edit')}}>	Profile Edit </button> */}

//                 <h2>{data?.user?.username}</h2>
//                 <h2>{data?.user?.name}</h2>
//                 <img src={data?.user?.image} alt={data?.user?.username} width="150px" height="150px"/>
//             </div>

//             <div>
//                 <h1>userCreateSongs</h1>
//                 {/* <button onClick={()=>{navigate('/profile/createsong')}}>Upload New</button> */}

//                 {loading && data?.userCreateSongs?.length < 1 && <p>You have not created any songs</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}
//                 <div>
//                     {data?.userCreateSongs?.map((song) => (
//                         <ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
//                     ))}
//                 </div>
//             </div>

//             <div>
//                 <h1>userFavoritesSongs</h1>
//                 {loading && data?.userFavoritesSongs?.length < 1 && <p>You have not favorited any songs</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}
//                 <div>
//                     {data?.userFavoritesSongs?.map((song) => (
//                         <ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
//                     ))}
//                 </div>
//             </div>

//             <div>
//                 <h1>userPlaylist</h1>
//                 {loading && data?.userPlaylist?.length < 1 && <p>You have not created any playlists</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}
//                 <div>
//                     {data?.userPlaylist?.map((song) => (
//                         <ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
//                     ))}
//                 </div>
//             </div>
//             {currentTrack && <MusicPlayer />}
//         </>
//     );
// }















// import { useEffect, useState } from "react";
// import ArtisteSong from "../components/ArtisteSong";
// import { AiOutlineLoading } from "react-icons/ai";
// import { client } from "../api";
// import { Link, useParams } from "react-router-dom";
// import { MusicPlayer } from "../components/MusicPlayer";
// import { useSelector, useDispatch } from "react-redux";
// import { setTrackList, playTrack } from "../redux/slices/playerSlice";

// const ArtistePage = () => {
//   const [artisteSong, setArtisteSong] = useState([]);
//   const [artisteUsername, setArtisteUsername] = useState('');
//   const { currentTrack } = useSelector((state) => state.player);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(false);
//   const dispatch = useDispatch();
//   const { id } = useParams();

//   const fetchArtiste = async () => {
//     setLoading(true);
//     setError(false);
//     await client
//       .get(`/users/${id}`)
//       .then((res) => {
//         setArtisteSong(res.data.userFavorites);
//         setArtisteUsername(res.data.user.username);
//         setLoading(false);
//         console.log("you enter in artiste page")
//         console.log(res.data)
//       })
//       .catch((e) => {
//         console.log(e);
//         setError(true);
//         setLoading(false);
//       });
//   };

//   useEffect(() => {
//     fetchArtiste();
//   }, []);

//   const onPlay = (song) => {
//     const index = artisteSong?.findIndex((s) => s._id === song._id);

//     dispatch(setTrackList({ list: artisteSong, index }));
//     dispatch(playTrack(song));
//   };

//   return (
//     <Box
//       p={6}
//       pb={32}
//       minH="100vh"
//       pt={{ base: 20, md: 6 }}
//       pl={{ base: 4, md: 14, xl: 0 }}
//     >
//       <Box mb={6}>
//         <Heading
//           fontSize={{ base: "xl", md: "2xl" }}
//           fontWeight="semibold"
//           mb={{ base: 1, md: 3 }}
//         >
//           Artiste
//         </Heading>
//         <Text fontSize="sm" color="zinc.400">
//           {id}
//         </Text>
//       </Box>

//       {loading && artisteSong.length < 1 && (
//         <Flex align="center" justify="center" color="accent.main" minH="20rem">
//           <AiOutlineLoading className="spin" size={36} />
//           <Text>No favorites found</Text>
//         </Flex>
//       )}
//       <Grid
//         templateColumns={{
//           base: "repeat(2, 1fr)",
//           md: "repeat(3, 1fr)",
//           lg: "repeat(4, 1fr)",
//           xl: "repeat(5, 1fr)",
//         }}
//         gap={6}
//       >
//         <Text fontSize="sm" color="zinc.400">
//           {id}
//         </Text>
//         <Text fontSize="sm" color="zinc.400">
//           {artisteUsername}
//         </Text>

//         {!loading && (
//           <Box>
//             {artisteSong.map((song) => (
//               <ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
//             ))}
//           </Box>
//         )}
//       </Grid>
//       {error && (
//         <Box>
//           <Text>Sorry, an error occurred</Text>
//         </Box>
//       )}

//       {currentTrack && <MusicPlayer />}
//     </Box>
//   );
// };

// export default ArtistePage;















// import { useEffect, useState } from "react";
// import ArtisteSong from "../components/ArtisteSong";
// import { AiOutlineLoading } from "react-icons/ai";
// import { Box, Flex, Grid, Heading, Text } from "@chakra-ui/react";
// import { client } from "../api";
// import { Link,useParams } from "react-router-dom";
// import { MusicPlayer } from "../components/MusicPlayer";
// import { useSelector,useDispatch } from "react-redux";
// import { setTrackList,playTrack } from "../redux/slices/playerSlice";
// const ArtistePage = () => {
// 	const [artisteSong, setArtisteSong] = useState([]);
// 	const [artisteUsername, setArtisteUsername] = useState('');
//     const { currentTrack } = useSelector((state) => state.player);

//     const [loading, setLoading] = useState(true);
// 	const [error, setError] = useState(false);
//     const dispatch = useDispatch();
//     const {id} = useParams()

// 	const fetchArtistes = async () => {
// 		setLoading(true);
// 		setError(false);
// 		await client
// 			.get(`artiste/songs/${id}`)// in this all artiste favrites songs will be come 
//             //with songURL and coverImage
// 			.then((res) => {
// 				setArtisteSong(res.data.songs);
//                 setArtisteUsername(res.data.username);
// 				setLoading(false);
// 			})
// 			.catch((e) => {
//                 console.log(e)
// 				setError(true);
// 				setLoading(false);
// 			});
// 	};

// 	useEffect(() => {
// 		fetchArtistes();
// 	}, []);

//     const onPlay = (song) => {
//         const index = artisteSong?.findIndex((s) => s._id == song._id);

//         dispatch(setTrackList({ list: artisteSong, index }));
//         dispatch(playTrack(song));
//     };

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
// 					Artiste
// 				</Heading>
// 				<Text fontSize="sm" color="zinc.400">{id}</Text>
// 			</Box>
			
// 			{loading && artisteSong.length < 1 && (
//                 <Flex align="center" justify="center" color="accent.main" minH="20rem">
//                     <AiOutlineLoading className="spin" size={36} />
// 					<Text>No favorites is found</Text>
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
//                 <Text fontSize="sm" color="zinc.400">{id}</Text>
//                 <Text fontSize="sm" color="zinc.400">{artisteUsername}</Text>
                
//                 {!loading && (
//                     <Box>
//                     {artisteSong.songs.map((song) => (
//                         <ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
//                     ))}
//                     </Box>
//                 )}
// 			</Grid>
// 			{error && (
// 				<Box>
// 					<Text>Sorry, an error occured</Text>
// 				</Box>
// 			)}

//             {currentTrack && <MusicPlayer />}
// 		</Box>
// 	);
// };

// export default ArtistePage;
