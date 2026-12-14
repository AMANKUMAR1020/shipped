import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { client } from "../api";
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
 import '../pages/style/ArtisteSong.css'

const ArtisteSong = ({ song, handlePlay }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const { currentTrack, isPlaying } = useSelector((state) => state.player);

  const { user, token } = useSelector((state) => state.user);
  const isCurrentTrack = currentTrack?._id === song?._id;

  const handleLike = async (id, e) => {
    e.preventDefault();
	const songId = id;
    await client
      .patch(
        "/songs/like",
        {
          songId
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )
      .then((res) => {
        setLoading(false);
        console.log(res.data);
      })
      .catch((e) => {
        setLoading(false);
        setError(true);
        setErrorMsg(e);
      });

    cheacking(id);
  };

  const cheacking = (id) => {
    return song?.likes.includes(id);
  };

  const playSong = () => {
    handlePlay(song);
  };

  return (
    <div className="songlist">
      <img
        className="songlistimg"
        src={song?.coverImage}
        alt={song?.title}
        width="100px"
        height="100px"
      />
      <p className="songlistText">{song?.title}</p>
      <p className="songlistText">{song?.Artiste}</p>
      <p className="songlistText" onClick={(e) => { handleLike(user._id, e) }}>
        {cheacking(user._id) ? <FaHeart /> : <CiHeart />}
      </p>

      {isCurrentTrack && (
        <div className="songlist">
          <p className="songlistText">Playing</p>
        </div>
      )}

      {isCurrentTrack && isPlaying ? null : (
        <div className="songlist">
          <button className="songlistText" onClick={playSong}>
            Play
          </button>
        </div>
      )}
    </div>
  );
};

export default ArtisteSong;


















// // import {
// // 	Box,
// // 	Button,
// // 	Flex,
// // 	Hide,
// // 	Image,
// // 	Text,
// // 	useDisclosure,
// // 	useToast,
// // } from "@chakra-ui/react";
// // import { useRef } from "react";
// import { AiFillHeart, AiFillPlayCircle, AiOutlineHeart } from "react-icons/ai";
// import { useDispatch, useSelector } from "react-redux";
// import { BsSoundwave } from "react-icons/bs";
// //import LoginModal from "./LoginModal";
// import { client } from "../api";
// import { CiHeart } from "react-icons/ci";
// import { FaHeart } from "react-icons/fa";
// import { useState,useEffect } from "react";

// const ArtisteSong = ({ song, handlePlay }) => {
// 	const [loading, setLoading] = useState(false);
// 	const [error, setError] = useState(false);
// 	const [errorMsg, setErrorMsg] = useState('');
// 	const { currentTrack, isPlaying } = useSelector((state) => state.player);

// 	const { user,token } = useSelector((state) => state.user);
// 	const isCurrentTrack = currentTrack?._id === song?._id;
// 	console.log(currentTrack, isPlaying)

// 	const handleLike = async (id,e)=>{
// 		e.preventDefault();
// 		await client
// 			.patch("/songs/like",{
// 				songId:id
// 			},{
// 				headers: {
// 				  Authorization: `Bearer ${token}`,
// 				  "Content-Type":"application/json"
// 				},
// 			})
// 			.then((res) => {
// 				setLoading(false);
// 				console.log(res.data)
// 			})
// 			.catch((e) => {
// 				setLoading(false);
// 				setError(true);
// 				setErrorMsg(e);
// 		});

// 		cheacking(id);
// 	}

// 	const cheacking = (id) => {
// 		return song?.likes.includes(id)
// 	}

// 	const playSong = () => {
// 		handlePlay(song);
// 	};

// 	// if(error || loading){
// 	// return(
// 	// 	<div>
// 	// 		{loading && <p>Loading...</p>}
// 	// 		{error ? errorMsg : <p></p>}
// 	// 	</div>
// 	// )}

// 	return (
// 		<div class="songlist">
// 			<img class="songlistimg" src={song?.coverImage} alt={song?.title} width="100px" height="100px"/>
// 			<p class="songlistText">{song?.title}</p>
// 			<p class="songlistText">{song?.Artiste}</p>
// 			<p class="songlistText" onClick={(e)=>{handleLike(user._id, e)}}>
// 				{cheacking(user._id) ? <FaHeart/> : <CiHeart/>} </p>

// 			{isCurrentTrack && (
// 			<div class="songlist">
// 				<p class="songlistText"> <BsSoundwave size={20}/> Playing</p>
// 			</div>)}

// 			{isCurrentTrack && isPlaying ? null : (
// 			<div class="songlist">
// 				<button class="songlistText" onClick={playSong}><AiFillPlayCircle /></button>
// 			</div>)}
		
// 		</div>
// 	);
// };

// export default ArtisteSong;

















// // import {
// // 	Box,
// // 	Button,
// // 	Flex,
// // 	Hide,
// // 	Image,
// // 	Text,
// // 	useDisclosure,
// // 	useToast,
// // } from "@chakra-ui/react";
// // import { useRef } from "react";
// import { AiFillHeart, AiFillPlayCircle, AiOutlineHeart } from "react-icons/ai";
// import { useDispatch, useSelector } from "react-redux";
// import { BsSoundwave } from "react-icons/bs";
// //import LoginModal from "./LoginModal";
// import { CiHeart } from "react-icons/ci";
// import { FaHeart } from "react-icons/fa";

// const ArtisteSong = ({ song, handlePlay }) => {
// 	const { currentTrack, isPlaying } = useSelector((state) => state.player);
// 	const { user } = useSelector((state) => state.user);
// 	const isCurrentTrack = currentTrack?._id === song?._id;
// 	console.log(currentTrack, isPlaying)

// 	const handleLike = async (id,e)=>{
// 		e.preventDefault();

// 		await client
// 			.patch("/songs/")
// 			.then((res) => {
// 				setLoading(false);
// 				setSongs(res.data);
// 			})
// 			.catch((e) => {
// 				setLoading(false);
// 				setError(true);
// 				setErrorMsg(e);
// 			});

// 	}

// 	const playSong = () => {
// 		handlePlay(song);
// 	};

// 	return (
// 		<div class="songlist">
// 			<img class="songlistimg" src={song?.coverImage} alt={song?.title} width="100px" height="100px"/>
// 			<p class="songlistText">{song?.title}</p>
// 			<p class="songlistText">{song?.Artiste}</p>
// 			<p class="songlistText" onClick={()=>{handleLike(song._id, e)}}>
// 				{song?.likes.includes(user._id) ? <FaHeart/> : <CiHeart/>} </p>

// 			{isCurrentTrack && (
// 			<div class="songlist">
// 				<p class="songlistText"> <BsSoundwave size={20}/> Playing</p>
// 			</div>)}

// 			{isCurrentTrack && isPlaying ? null : (
// 			<div class="songlist">
// 				<button class="songlistText" onClick={playSong}><AiFillPlayCircle /></button>
// 			</div>)}
		
// 		</div>
// 	);
// };

// export default ArtisteSong;


















// import {
// 	Box,
// 	Button,
// 	Flex,
// 	Hide,
// 	Image,
// 	Text,
// 	useDisclosure,
// 	useToast,
// } from "@chakra-ui/react";
// import { useRef } from "react";
// import { AiFillHeart, AiFillPlayCircle, AiOutlineHeart } from "react-icons/ai";
// import { useDispatch, useSelector } from "react-redux";
// import { BsSoundwave } from "react-icons/bs";
// //import LoginModal from "./LoginModal";

// const ArtisteSong = ({ song, handlePlay }) => {
// 	const { currentTrack, isPlaying } = useSelector((state) => state.player);
// 	const isCurrentTrack = currentTrack?._id === song?._id;

// 	console.log(currentTrack, isPlaying)

// 	const playSong = () => {
// 		handlePlay(song);
// 	};

// 	// const likeSong = async () => {
// 	// 	await client
// 	// 		.patch(`/songs/like/${song?._id}`, null, {
// 	// 			headers: {
// 	// 				Authorization: `Bearer ${token}`,
// 	// 			},
// 	// 		})
// 	// 		.then((res) => {
// 	// 			dispatch(setUser(res.data));
// 	// 			toast({
// 	// 				description: "Your favorites have been updated",
// 	// 				status: "success",
// 	// 			});
// 	// 		})
// 	// 		.catch(() => {
// 	// 			toast({
// 	// 				description: "An error occured",
// 	// 				status: "error",
// 	// 			});
// 	// 		});
// 	// };

// 	// const handleLike = () => {
// 	// 	if (!token) {
// 	// 		dispatch(
// 	// 			setModalMessage("Please login to save songs to your favorites.")
// 	// 		);
// 	// 		onOpen();
// 	// 	} else {
// 	// 		likeSong();
// 	// 	}
// 	// };

// 	return (
// 		<>
// 			{/* <LoginModal ref={modalRef} onClose={onClose} isOpen={isOpen} /> */}
// 			<Flex
// 				align="center"
// 				justify="space-between"
// 				py={2}
// 				px={{ base: 1, md: 3 }}
// 				w="full"
// 				bg="zinc.900"
// 				rounded="lg">
// 				<Flex gap={{ base: 2, md: 4 }} align="center">
// 					<Image
// 						src={song.coverImage}
// 						alt={song.title}
// 						w={{ base: "3rem", md: "5rem" }}
// 						h={{ base: "3rem", md: "5rem" }}
// 						rounded="lg"
// 						objectFit="cover"
// 					/>
// 					<Box>
// 						<Flex align="center" gap={2}>
// 							<Text fontSize={{ base: "sm", md: "lg" }}>{song?.title}</Text>
// 							{isCurrentTrack && (
// 								<Flex align="center" color="accent.main">
// 									<BsSoundwave size={20} />
// 									<Text
// 										fontSize="xs"
// 										fontWeight={600}
// 										color="accent.main"
// 										ml={2}>
// 										Playing
// 									</Text>
// 								</Flex>
// 							)}
// 						</Flex>
// 						<Text color="zinc.400" fontSize={{ base: "xs", md: "sm" }}>
// 							{song?._id}
// 						</Text>
// 					</Box>
// 				</Flex>
// 				<Flex align="center" gap={3} pr={3}>
// 					{isCurrentTrack && isPlaying ? null : (
// 						<Button
// 							onClick={playSong}
// 							variant="unstyled"
// 							color="accent.light"
// 							fontSize={{ base: 24, md: 36 }}
// 							p={0}
// 							display="inline-flex"
// 							alignItems="center"
// 							justifyContent="center">
// 							<AiFillPlayCircle />
// 						</Button>
// 					)}
// 					<Hide below="md">
// 						<Text fontSize="sm" color="zinc.400">
// 						3:20	{/* {song?.duration?.split(".")?.join(":")} */}
// 						</Text>
// 					</Hide>
// 				</Flex>
// 			</Flex>
// 		</>
// 	);
// };

// export default ArtisteSong;
