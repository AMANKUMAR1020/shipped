import React, { useEffect, useState } from "react";
import { client } from "../../api";
import { MdErrorOutline } from "react-icons/md";
import { useSelector } from "react-redux";
// import { useParams, Link } from "react-router-dom";
// import LoadingSkeleton from "../components/LoadingSkeleton";
// import ArtisteSong from "../components/ArtisteSong";
// import { BsFillPlayFill } from "react-icons/bs";
// import { AiFillEdit } from "react-icons/ai";

const CreatePlaylist = () => {
  const [data, setData] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);
  const [songIds, setSongIds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { token } = useSelector((state) => state.user);

  const fetchSongs = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await client.get("/songs");
      setData(res.data);
      setLoading(false);

      console.log("songs",res.data)
      
    } catch (error) {
      setError(true);
      setLoading(false);
      setErrorMsg(error)
    }
  };

  useEffect(() => {
    fetchSongs();
  }, []);

  const handleCollect = (id) => {
    const isContains = songIds.includes(id);
    
    if(songIds.length === 0){
        setSongIds([...songIds, id]);
        cheaking(id);

    }else if (!isContains) {
        setSongIds([...songIds, id]);
    }else {
        setSongIds(songIds.filter((songid) => id !== songid));
    }
//    console.log("songIds",songIds)
  };

  const cheaking = (id) => {
    return songIds.includes(id);
  };

  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true);
    setError(false);
    try {      
        await client.post("/playlists/create",{
        title,
        description,
        isPrivate,
        songIds
      },{
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type":"application/json"
        },
      }).then((res)=>{
            console.log("songsIds",res.data)
      });
    } catch (error) {
      setError(true);
      setLoading(false);
      setErrorMsg(error)
    }  
};

  if (error) {
    return (
      <>
        {errorMsg}
        <MdErrorOutline color="inherit" size={32} />
        <p>An error occurred</p>
      </>
    );
  }

  return (
    <>
      <h1 style={{ color: "blue", fontSize: "24px" }}>Playlist Creation</h1>
  
      <h3 style={{ color: "red" }}>Playlist title</h3>
      <input
        value={title}
        type="text"
        onChange={(e) => {
          setTitle(e.target.value);
        }}
      />
  
      <h3 style={{ color: "green" }}>Playlist description</h3>
      <input
        value={description}
        type="text"
        onChange={(e) => {
          setDescription(e.target.value);
        }}
      />
  
      <h3 style={{ color: "purple" }}>Playlist isPrivate</h3>
      <button onClick={() => setIsPrivate(!isPrivate)}>
        {isPrivate ? <p>true</p> : <p>false</p>}
      </button>
  
      <ul>
        {data.map((song) => (
          <li key={song._id} onClick={() => handleCollect(song._id)}>
            {cheaking(song._id) ? (
              <p>Selected</p>
            ) : (
              <p>
                {song.title} {"  "}
                {song.Artiste}
              </p>
            )}
          </li>
        ))}
      </ul>
  
      <button onClick={handleSubmit}>
        {loading ? <p>loading...</p> : <p>Create Playlist</p>}
      </button>
    </>
  );
};

export default CreatePlaylist;














// import { useEffect, useState } from "react";
// import { client } from "../api";
// import { useParams, Link } from "react-router-dom";
// import LoadingSkeleton from "../components/LoadingSkeleton";
// import { MdErrorOutline } from "react-icons/md";
// import {
// 	Box,
// 	Button,
// 	Divider,
// 	Flex,
// 	Heading,
// 	Image,
// 	Text,
// } from "@chakra-ui/react";
// import ArtisteSong from "../components/ArtisteSong";
// import { useDispatch, useSelector } from "react-redux";
// import { playTrack, setTrackList } from "../redux/slices/playerSlice";
// import { BsFillPlayFill } from "react-icons/bs";
// import { AiFillEdit } from "react-icons/ai";

// const CreatePlaylist = () => {
// 	const [data, setData] = useState(null);
// 	const [loading, setLoading] = useState(false);
// 	const [error, setError] = useState(false);

// 	const { id } = useParams();

// 	const dispatch = useDispatch();
// 	const { user } = useSelector((state) => state.user);
// 	const isUserPlaylist = user?.id === data?.userId;

// 	const CreatePlaylist = async () => {
// 		setLoading(true);
// 		setError(false);
// 		await client
// 			.get('/playlists/create')
// 			.then((res) => {
// 				setData(res.data);
// 				setLoading(false);
// 			})
// 			.catch(() => {
// 				setError(true);
// 				setLoading(false);
// 			});
// 	};

// 	useEffect(() => {
// 		fetchPlaylist();
// 	}, []);

// 	const handlePlay = () => {
// 		dispatch(setTrackList({ list: data?.songs }));
// 		dispatch(playTrack(data?.songs[0]));
// 	};

// 	const onSongPlay = (song) => {
// 		const index = data?.songs.findIndex((s) => s._id == song._id);

// 		dispatch(setTrackList({ list: data?.songs, index }));
// 		dispatch(playTrack(song));
// 	};

// 	if (loading) {
// 		return <LoadingSkeleton />;
// 	}

// 	if (error) {
// 		return (
// 			<Flex align="center" justify="center" minH="100vh">
// 				<Flex direction="column" align="center" color="accent.light">
// 					<MdErrorOutline color="inherit" size={32} />
// 					<Text color="zinc.400" textAlign="center">
// 						An error occured
// 					</Text>
// 				</Flex>
// 			</Flex>
// 		);
// 	}

// 	return (
// 		<Box
// 			minH="100vh"
// 			p={{ base: 2, md: 4 }}
// 			pl={{ base: 4, md: 14, xl: 0 }}
// 			pb={{ base: 32, md: 32 }}
// 			pt={{ base: 12, md: 4 }}>
// 			<Box pt={6}>
// 				<Flex
// 					direction={{ base: "column", md: "row" }}
// 					align="flex-start"
// 					justify="flex-start"
// 					gap={5}>
// 					<Box minWidth={{ base: "10rem", md: "14rem" }} h="14rem">
// 						<Image
// 							src="https://firebasestorage.googleapis.com/v0/b/socialstream-ba300.appspot.com/o/music_app_files%2Fplaylist_cover.jpg?alt=media&token=546adcad-e9c3-402f-8a57-b7ba252100ec"
// 							alt={data?.title}
// 							w="full"
// 							h="full"
// 							objectFit="cover"
// 							rounded="lg"
// 						/>
// 					</Box>
// 					<Box>
// 						<Heading
// 							as="h5"
// 							fontSize="xs"
// 							color="accent.light"
// 							mb={2}
// 							fontWeight={400}>
// 							Playlist
// 						</Heading>
// 						<Heading
// 							as="h1"
// 							fontSize={{ base: "xl", md: "3xl" }}
// 							color="zinc.100"
// 							mb={{ base: 1, md: 4 }}
// 							fontWeight={600}>
// 							{data?.title}
// 						</Heading>
// 						<Text fontSize="sm" color="zinc.400">
// 							{data?.description}
// 						</Text>
// 						{isUserPlaylist && (
// 							<Link to={`/playlists/edit/${id}`}>
// 								<Button
// 									variant="outline"
// 									leftIcon={<AiFillEdit />}
// 									size="sm"
// 									mt={2}
// 									_hover={{}}>
// 									Edit
// 								</Button>
// 							</Link>
// 						)}
// 					</Box>
// 				</Flex>
// 				<Box mt={12}>
// 					<Flex align="center" gap={6} mb={4}>
// 						<Heading
// 							as="h3"
// 							fontSize={{ base: "lg", md: "xl" }}
// 							fontWeight={600}>
// 							{data?.songs?.length} Songs
// 						</Heading>
// 						<Button
// 							onClick={handlePlay}
// 							display="inline-flex"
// 							alignItems="center"
// 							variant="unstyled"
// 							bg="accent.light"
// 							color="white"
// 							rounded="2rem"
// 							fontSize={{ base: "sm", md: "md" }}
// 							py={1}
// 							px={4}
// 							leftIcon={<BsFillPlayFill size={20} />}>
// 							Play All
// 						</Button>
// 					</Flex>
// 					<Divider w="full" h="1px" border="0" bg="zinc.600" mb={3} />

// 					<Flex direction="column" gap={4}>
// 						{data?.songs?.map((song) => (
// 							<ArtisteSong
// 								key={song?._id}
// 								song={song}
// 								handlePlay={onSongPlay}
// 							/>
// 						))}
// 					</Flex>
// 				</Box>
// 			</Box>
// 		</Box>
// 	);
// };

// export default CreatePlaylist;



















// import { useEffect, useState } from "react";
// import { client } from "../api";
// import { useParams, Link } from "react-router-dom";
// import LoadingSkeleton from "../components/LoadingSkeleton";
// import { MdErrorOutline } from "react-icons/md";
// import ArtisteSong from "../components/ArtisteSong";
// import { useDispatch, useSelector } from "react-redux";
// import { playTrack, setTrackList } from "../redux/slices/playerSlice";
// import { BsFillPlayFill } from "react-icons/bs";
// import { AiFillEdit } from "react-icons/ai";

// const CreatePlaylist = () => {
// 	const [data, setData] = useState([]);
//     const [title,setTitle] = useState('');
//     const [description,setDescription] = useState('');
//     const [isPrivate, setIsPrivate] = useState('');
//     const [songIds, setSongIds] = useState([]);
// 	const [loading, setLoading] = useState(false);
// 	const [error, setError] = useState(false);

// 	const dispatch = useDispatch();
// 	const { user } = useSelector((state) => state.user);
// 	const isUserPlaylist = user?.id === data?.userId;

// 	const fetchSongs = async () => {
// 		setLoading(true);
// 		setError(false);
// 		await client
// 			.get('/songs')
// 			.then((res) => {
// 				setData(res.data);
// 				setLoading(false);
// 			})
// 			.catch(() => {
// 				setError(true);
// 				setLoading(false);
// 			});
// 	};

// 	useEffect(() => {
// 		fetchSongs();
// 	}, []);


// 	if (loading) {
// 		return <LoadingSkeleton />;
// 	}

//     const handleCollect = (id)=>{
//         const isContains = songIds.includes(id);
        
//         if(isContains){
//             setSongIds(songIds.filter((songid)=> return id !==songid))
//         }else{
//             setSongIds({songIds , id})
//         }
//     }

//     const cheaking = (id)=>{return songIds.includes(id);}

// 	if (error) {
// 		return(
//         <>
//             <MdErrorOutline color="inherit" size={32} />
//             <p>An error occured</p>
//         </>);
// 	}

// 	return (
//         <>
//         <h1>Playlist Creation</h1>

//         {error && errorMsg && <h3>{errorMsg}</h3>}

//             <h3>Playlist title</h3>
//             <input
//                 value={title}
//                 type="text"
//                 onChange={(e) => {
//                     setTitle(e.target.value);
//                 }}
//             />

//             <h3>Playlist description</h3>
//             <input
//                 value={description}
//                 type="text"
//                 onChange={(e) => {
//                     setDescription(e.target.value);
//                 }}
//             />

//             <h2>Playlist isPrivate</h2>
//             <button onClick={() => {setIsPrivate(!isPrivate)}}>
//                 {isPrivate ? <p>true</p> : <p>false</p>}
//             </button>

//             <ul>
//                 {data.map((song)=>{
//                     <li key={song._id} onClick={()=>{handleCollect(song._id)}}>
//                         { cheaking(song._id) ? <p>{song.title}{"  "}{song.Artiste}</p> : <p>Selected</p>}
//                     </li>
//                 })}
//             </ul>
//         <button onClick={handleSubmit}>{loading ? <p>loading...</p> : <p>Create Playlist</p>}</button>
            
//     </>);
// };

// export default CreatePlaylist;
