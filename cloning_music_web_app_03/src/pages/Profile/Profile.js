import { resetPlayer, setTrackList, playTrack, setPlaying } from '../../redux/slices/playerSlice';
import { MusicPlayer } from "../../components/MusicPlayer";
import { Link, useNavigate } from "react-router-dom";
import ArtisteSong from "../../components/ArtisteSong";
import { AiOutlineLoading } from "react-icons/ai";
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from 'react';
import { client } from "../../api";
import SongList from "../SongList";
import '../style/Profile.css'

import { storage } from '../../firebase';
import { ref, getDownloadURL, uploadBytesResumable, deleteObject } from 'firebase/storage';


export default function Profile() {
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const { user, token } = useSelector((state) => state.user);
    const { currentTrack, trackList, currentIndex } = useSelector((state) => state.player);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    

    console.log("enter in Profile");

    const getUserId = async () => {
        setLoading(true);
        setError(false);
        
        await client
            .get(`users/${user.id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then((res) => {
                setLoading(false);
                setData(res.data);
                console.log(res.data)
            })
            .catch(() => {
                setLoading(false);
                setError(true);
            });
        console.log("user", user);
    };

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

   const handleDeletePlaylist = async(id,e) => {
        e.preventDefault();

        setLoading(true);
        setError(false);
        
        await client
            .delete(`playlists/${id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }).then((res) => {
                setLoading(false);
                console.log("delete successfully playlist",res.data);
//              setData(res.data);

                getUserId();
                dispatch(resetPlayer());

                setPlaying(false);                            
            })
            .catch((e) => {
                setLoading(false);
                setError(true);
                
                setErrorMsg(e);
                console.log(e);
            });
    };
    
    const handleDeleteImg = async (imgUrl) => {
        const desertRef = ref(storage, imgUrl);
      
        if (desertRef) {
          await deleteObject(desertRef)
            .then(() => {
              console.log('deleteSuccessfully');
            })
            .catch((error) => {
              console.log(error);
            });
        } else {
          return;
        }
      };
      
      const handleDeleteSong = async (songUrl) => {
        const desertRef = ref(storage, songUrl);
      
        if (desertRef) {
          await deleteObject(desertRef)
            .then(() => {
              console.log('deleteSuccessfully');
            })
            .catch((error) => {
              console.log(error);
            });
        } else {
          return;
        }
      };
      
      const handleDelete = async (id, e) => {
        e.preventDefault();
      
        setLoading(true);
        setError(false);
      
        try {
          await handleDeleteImg(id.coverImage);
          await handleDeleteSong(id.songUrl);
        } catch (error) {
          setLoading(false);
          setError(true);
      
          setErrorMsg(error);
          console.log(error);
        }
      
        await client
          .delete(`songs/${id}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })
          .then((res) => {
            setLoading(false);
            console.log('delete successfully', res.data);
      
            getUserId();
            dispatch(resetPlayer());
      
            setPlaying(false);
          })
          .catch((e) => {
            setLoading(false);
            setError(true);
      
            setErrorMsg(e);
            console.log(e);
          });
      };
      

    const trimming = (desc) => {
        if (desc?.length > 15) {
          return desc?.slice(0, 15) + "...";
        }
        return desc;
    };

    useEffect(() => {
        if (token) {
            getUserId();
            dispatch(resetPlayer());
        }
        setPlaying(false);
    }, []);

    return (
            <>
            <h1 style={{ color: 'blue' }}>Profile</h1>
            {!loading && !error && !data && (<p>{"You haven't any songs yet..."}</p>)}

            <div>
                <h1>User</h1>
                <button onClick={() => { navigate('/edit') }}>Profile Edit</button>

                <h2>{data?.user?.username}</h2>
                <h2>{data?.user?.name}</h2>
                <img src={data?.user?.image} alt={data?.user?.username} width="150px" height="150px" />
            </div>

            <div>
                <h1>userCreateSongs</h1>
                <button onClick={() => { navigate('/createsong') }}>Upload New</button>

                {loading && data?.userCreateSongs?.length < 1 && <p>You have not created any songs</p>}
                {error && (<p>Sorry, an error occurred</p>)}

                <div>
                {data?.userCreateSongs?.map((song) => (
                    <span>
                    <ArtisteSong key={song?._id} song={song} handlePlay={onPlay} />
                    <button onClick={(e) => { handleDelete(song?._id, e) }}>Delete</button>
                    </span>
                ))}
                </div>
            </div>

            <div>
                <h1>userFavoritesSongs</h1>
                {loading && data?.userFavoritesSongs?.length < 1 && <p>You have not favorited any songs</p>}
                {error && (<p>Sorry, an error occurred</p>)}
                <div>
                {data?.userFavoritesSongs?.map((song) => (
                    <span>
                    <ArtisteSong key={song?._id} song={song} handlePlay={onPlay} />
                    <button onClick={(e) => { handleDelete(song?._id, e) }}>Delete</button>
                    </span>
                ))}
                </div>
            </div>

            <div>
                <h1>userPlaylist</h1>
                {loading && data?.userPlaylist?.length < 1 && <p>You have not created any playlists</p>}
                {error && (<p>Sorry, an error occurred</p>)}
                <div>
                <button onClick={() => { navigate('/createplaylist') }}>Create Playlist</button>

                {data?.userPlaylist?.map((playlist) => (
                    <div key={playlist?._id}>

                    <p onClick={() => { navigate(`/playlist/${playlist?._id}`) }}>{playlist?.title}</p>
                    <p>{trimming(playlist?.description)}</p>

                    <button onClick={(e) => { handleDeletePlaylist(playlist?._id, e) }}> Delete </button>
                    <button onClick={(e) => { navigate(`/editplaylist/${playlist?._id}`) }}>Edit</button>
                    </div>
                ))}
                </div>
            </div>

            {currentTrack && <MusicPlayer />}
            </>

    );
    
}


















// import { resetPlayer, setTrackList, playTrack, setPlaying } from '../../redux/slices/playerSlice';
// import { MusicPlayer } from "../../components/MusicPlayer";
// import { Link, useNavigate } from "react-router-dom";
// import ArtisteSong from "../../components/ArtisteSong";
// import { AiOutlineLoading } from "react-icons/ai";
// import { useSelector, useDispatch } from "react-redux";
// import { useState, useEffect } from 'react';
// import { client } from "../../api";
// import SongList from "../SongList";
// import '../style/Profile.css'

// import { storage } from '../../firebase';
// import { ref, getDownloadURL, uploadBytesResumable, deleteObject } from 'firebase/storage';


// export default function Profile() {
//     const [data, setData] = useState({});
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(false);
//     const [errorMsg, setErrorMsg] = useState("");
//     const { user, token } = useSelector((state) => state.user);
//     const { currentTrack, trackList, currentIndex } = useSelector((state) => state.player);
//     const dispatch = useDispatch();
//     const navigate = useNavigate();
    

//     console.log("enter in Profile");

//     const getUserId = async () => {
//         setLoading(true);
//         setError(false);
        
//         await client
//             .get(`users/${user.id}`, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             })
//             .then((res) => {
//                 setLoading(false);
//                 setData(res.data);
//                 console.log(res.data)
//             })
//             .catch(() => {
//                 setLoading(false);
//                 setError(true);
//             });
//         console.log("user", user);
//     };

//     const onPlay = (song) => {
//         let index = data.userCreateSongs?.findIndex((s) => s._id === song._id);
//         if (index !== undefined && index !== null) {
//             console.log(index, data.userCreateSongs)
//             dispatch(setTrackList({ list: data.userCreateSongs, index }));
//             dispatch(playTrack(song));
//         }

//         if(index === undefined && index === null){
//             index = data.userFavoritesSongs?.findIndex((s) => s._id === song._id);
//             if (index !== undefined && index !== null) {
//                 console.log(index, data.userFavoritesSongs)
//                 dispatch(setTrackList({ list: data.userFavoritesSongs, index }));
//                 dispatch(playTrack(song));
//             }
//         }

//         if(index === undefined && index === null){
//             index = data.userPlaylist?.findIndex((s) => s._id === song._id);
//             if (index !== undefined && index !== null) {
//                 console.log(index, data.userPlaylist)
//                 dispatch(setTrackList({ list: data.userPlaylist, index }));
//                 dispatch(playTrack(song));
//             }
//         }
        
//     };

//    const handleDeletePlaylist = async(id,e) => {
//         e.preventDefault();

//         setLoading(true);
//         setError(false);
        
//         await client
//             .delete(`playlists/${id}`,
//             {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             }).then((res) => {
//                 setLoading(false);
//                 console.log("delete successfully playlist",res.data);
// //              setData(res.data);

//                 getUserId();
//                 dispatch(resetPlayer());

//                 setPlaying(false);                            
//             })
//             .catch((e) => {
//                 setLoading(false);
//                 setError(true);
                
//                 setErrorMsg(e);
//                 console.log(e);
//             });
//     };
    
//       const handleDeleteImg = async (imgUrl) => {
//         const desertRef = ref(storage, imgUrl);

//         if(desertRef){
//             await deleteObject(desertRef)
//                .then(() => {
//                  console.log('deleteSuccessfully');
//                })
//                .catch((error) => {
//                  console.log(error);
//              });
//            }else{
//             return
//            }
//         }
    

//       const handleDeleteSong = async (songUrl) => {
//         const desertRef = ref(storage, songUrl);

//         if(desertRef){
//             await deleteObject(desertRef)
//               .then(() => {
//                 console.log('deleteSuccessfully');
//               })
//               .catch((error) => {
//                 console.log(error);
//             });
//         }else{
//             return
//            }
//       };



//     const handleDelete = async (id, e) => {
//         e.preventDefault();

//         setLoading(true);
//         setError(false);

//         try{
//             handleDeleteImg(id.coverImage);
//             handleDeleteSong(id.songUrl);
//         }catch(error){
//             setLoading(false);
//             setError(true);
            
//             setErrorMsg(error);
//             console.log(error);
//         }

        
//         await client
//             .delete(`songs/${id}`, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             }).then((res) => {
//                 setLoading(false);
//                 console.log("delete successfully",res.data);
// //              setData(res.data);

//                 getUserId();
//                 dispatch(resetPlayer());

//                 setPlaying(false);                            
//             })
//             .catch((e) => {
//                 setLoading(false);
//                 setError(true);
                
//                 setErrorMsg(e);
//                 console.log(e);
//             });
//     };

//     const trimming = (desc) => {
//         if (desc?.length > 15) {
//           return desc?.slice(0, 15) + "...";
//         }
//         return desc;
//     };

//     useEffect(() => {
//         if (token) {
//             getUserId();
//             dispatch(resetPlayer());
//         }
//         setPlaying(false);
//     }, []);

//     return (
//             <>
//             <h1 style={{ color: 'blue' }}>Profile</h1>
//             {!loading && !error && !data && (<p>{"You haven't any songs yet..."}</p>)}

//             <div>
//                 <h1>User</h1>
//                 <button onClick={() => { navigate('/edit') }}>Profile Edit</button>

//                 <h2>{data?.user?.username}</h2>
//                 <h2>{data?.user?.name}</h2>
//                 <img src={data?.user?.image} alt={data?.user?.username} width="150px" height="150px" />
//             </div>

//             <div>
//                 <h1>userCreateSongs</h1>
//                 <button onClick={() => { navigate('/createsong') }}>Upload New</button>

//                 {loading && data?.userCreateSongs?.length < 1 && <p>You have not created any songs</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}

//                 <div>
//                 {data?.userCreateSongs?.map((song) => (
//                     <span>
//                     <ArtisteSong key={song?._id} song={song} handlePlay={onPlay} />
//                     <button onClick={(e) => { handleDelete(song?._id, e) }}>Delete</button>
//                     </span>
//                 ))}
//                 </div>
//             </div>

//             <div>
//                 <h1>userFavoritesSongs</h1>
//                 {loading && data?.userFavoritesSongs?.length < 1 && <p>You have not favorited any songs</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}
//                 <div>
//                 {data?.userFavoritesSongs?.map((song) => (
//                     <span>
//                     <ArtisteSong key={song?._id} song={song} handlePlay={onPlay} />
//                     <button onClick={(e) => { handleDelete(song?._id, e) }}>Delete</button>
//                     </span>
//                 ))}
//                 </div>
//             </div>

//             <div>
//                 <h1>userPlaylist</h1>
//                 {loading && data?.userPlaylist?.length < 1 && <p>You have not created any playlists</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}
//                 <div>
//                 <button onClick={() => { navigate('/createplaylist') }}>Create Playlist</button>

//                 {data?.userPlaylist?.map((playlist) => (
//                     <div key={playlist?._id}>

//                     <p onClick={() => { navigate(`/playlist/${playlist?._id}`) }}>{playlist?.title}</p>
//                     <p>{trimming(playlist?.description)}</p>

//                     <button onClick={(e) => { handleDeletePlaylist(playlist?._id, e) }}> Delete </button>
//                     <button onClick={(e) => { navigate(`/editplaylist/${playlist?._id}`) }}>Edit</button>
//                     </div>
//                 ))}
//                 </div>
//             </div>

//             {currentTrack && <MusicPlayer />}
//             </>

//     );
    
// }

















// import { resetPlayer, setTrackList, playTrack, setPlaying } from '../../redux/slices/playerSlice';
// import { MusicPlayer } from "../../components/MusicPlayer";
// import { Link, useNavigate } from "react-router-dom";
// import ArtisteSong from "../../components/ArtisteSong";
// import { AiOutlineLoading } from "react-icons/ai";
// import { useSelector, useDispatch } from "react-redux";
// import { useState, useEffect } from 'react';
// import { client } from "../../api";
// import SongList from "../SongList";

// export default function Profile() {
//     const [data, setData] = useState({});
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(false);
//     const [errorMsg, setErrorMsg] = useState("");
//     const { user, token } = useSelector((state) => state.user);
//     const { currentTrack, trackList, currentIndex } = useSelector((state) => state.player);
//     const dispatch = useDispatch();
//     const navigate = useNavigate();

//     console.log("enter in Profile");

//     const getUserId = async () => {
//         setLoading(true);
//         setError(false);
        
//         await client
//             .get(`users/${user.id}`, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             })
//             .then((res) => {
//                 setLoading(false);
//                 setData(res.data);
//                 console.log(res.data)
//             })
//             .catch(() => {
//                 setLoading(false);
//                 setError(true);
//             });
//         console.log("user", user);
//     };

//     const onPlay = (song) => {
//         let index = data.userCreateSongs?.findIndex((s) => s._id === song._id);
//         if (index !== undefined && index !== null) {
//             console.log(index, data.userCreateSongs)
//             dispatch(setTrackList({ list: data.userCreateSongs, index }));
//             dispatch(playTrack(song));
//         }

//         if(index === undefined && index === null){
//             index = data.userFavoritesSongs?.findIndex((s) => s._id === song._id);
//             if (index !== undefined && index !== null) {
//                 console.log(index, data.userFavoritesSongs)
//                 dispatch(setTrackList({ list: data.userFavoritesSongs, index }));
//                 dispatch(playTrack(song));
//             }
//         }

//         if(index === undefined && index === null){
//             index = data.userPlaylist?.findIndex((s) => s._id === song._id);
//             if (index !== undefined && index !== null) {
//                 console.log(index, data.userPlaylist)
//                 dispatch(setTrackList({ list: data.userPlaylist, index }));
//                 dispatch(playTrack(song));
//             }
//         }
        
//     };

//    const handleDeletePlaylist = async(id,e) => {
//         e.preventDefault();

//         setLoading(true);
//         setError(false);
        
//         await client
//             .delete(`playlists/${id}`,
//             {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             }).then((res) => {
//                 setLoading(false);
//                 console.log("delete successfully playlist",res.data);
// //              setData(res.data);

//                 getUserId();
//                 dispatch(resetPlayer());

//                 setPlaying(false);                            
//             })
//             .catch((e) => {
//                 setLoading(false);
//                 setError(true);
                
//                 setErrorMsg(e);
//                 console.log(e);
//             });
//     };

//     const handleDelete = async (id, e) => {
//         e.preventDefault();

//         setLoading(true);
//         setError(false);
        
//         await client
//             .delete(`songs/${id}`, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             }).then((res) => {
//                 setLoading(false);
//                 console.log("delete successfully",res.data);
// //              setData(res.data);

//                 getUserId();
//                 dispatch(resetPlayer());

//                 setPlaying(false);                            
//             })
//             .catch((e) => {
//                 setLoading(false);
//                 setError(true);
                
//                 setErrorMsg(e);
//                 console.log(e);
//             });
//     };

//     const trimming = (desc) => {
//         if (desc?.length > 15) {
//           return desc?.slice(0, 15) + "...";
//         }
//         return desc;
//     };

//     useEffect(() => {
//         if (token) {
//             getUserId();
//             dispatch(resetPlayer());
//         }
//         setPlaying(false);
//     }, []);

//     return (
//         <>
//             <h1>Profile</h1>
//             {!loading && !error && !data && (<p>{"You haven't any songs yet..."}</p>)}

//             <div>
//                 <h1>User</h1>
//                 {/* <Link to={"edit"}> <button>Profile Edit</button> </Link> */}
//                 <button onClick={()=>{navigate('/edit')}}>	Profile Edit </button>

//                 <h2>{data?.user?.username}</h2>
//                 <h2>{data?.user?.name}</h2>
//                 <img src={data?.user?.image} alt={data?.user?.username} width="150px" height="150px"/>
//             </div>

//             <div>
//                 <h1>userCreateSongs</h1>
//                 {/* <Link to={"createsong"}> <button>Upload New</button> </Link> */}
//                 <button onClick={()=>{navigate('/createsong')}}>Upload New</button>

//                 {loading && data?.userCreateSongs?.length < 1 && <p>You have not created any songs</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}

//                 <div>
//                     {data?.userCreateSongs?.map((song) => (
//                         <span>
//                             <ArtisteSong key={song?._id} song={song} handlePlay={onPlay} />
//                             <button onClick={(e) => {handleDelete(song?._id,e)}}>Delete</button>
//                         </span>
//                     ))}
//                 </div>
//             </div>

//             <div>
//                 <h1>userFavoritesSongs</h1>
//                 {loading && data?.userFavoritesSongs?.length < 1 && <p>You have not favorited any songs</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}
//                 <div>
//                     {data?.userFavoritesSongs?.map((song) => (
//                         <span>
//                             <ArtisteSong key={song?._id} song={song} handlePlay={onPlay} />
//                             <button onClick={(e) => {handleDelete(song?._id,e)}}>Delete</button>
//                         </span>
//                     ))}
//                 </div>
//             </div>

//             <div>
//                 <h1>userPlaylist</h1>
//                 {loading && data?.userPlaylist?.length < 1 && <p>You have not created any playlists</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}
//                 <div>
//                     <button onClick={() =>{navigate('/createplaylist')}}>Create Playlist</button>

//                     {data?.userPlaylist?.map((playlist) => (
//                         <div key={playlist?._id}>

//                             <p onClick={() => {navigate(`/playlist/${playlist?._id}`)}}>{playlist?.title}</p>
//                             <p>{trimming(playlist?.description)}</p>

//                             <button onClick={(e) => {handleDeletePlaylist(playlist?._id,e)}}> Delete </button>
//                             {/* <button onClick={(e) =>{handlePlaylistEdit(playlist?._id,e)}}>Edit</button> */}
//                             <button onClick={(e) =>{navigate(`/editplaylist/${playlist?._id}`)}}>Edit</button>
//                         </div>
//                     ))}
//                 </div>
//             </div>

//             {currentTrack && <MusicPlayer />}
//         </>
//     );
// }








// import { resetPlayer, setTrackList, playTrack, setPlaying } from '../../redux/slices/playerSlice';
// import { MusicPlayer } from "../../components/MusicPlayer";
// import { Link, useNavigate } from "react-router-dom";
// import ArtisteSong from "../../components/ArtisteSong";
// import { AiOutlineLoading } from "react-icons/ai";
// import { useSelector, useDispatch } from "react-redux";
// import { useState, useEffect } from 'react';
// import { client } from "../../api";
// import SongList from "../SongList";

// export default function Profile() {
//     const [data, setData] = useState({});
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(false);
//     const [errorMsg, setErrorMsg] = useState("");
//     const { user, token } = useSelector((state) => state.user);
//     const { currentTrack, trackList, currentIndex } = useSelector((state) => state.player);
//     const dispatch = useDispatch();
//     const navigate = useNavigate();

//     console.log("enter in Profile");

//     const getUserId = async () => {
//         setLoading(true);
//         setError(false);
        
//         await client
//             .get(`users/${user.id}`, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             })
//             .then((res) => {
//                 setLoading(false);
//                 setData(res.data);
//                 console.log(res.data)
//             })
//             .catch(() => {
//                 setLoading(false);
//                 setError(true);
//             });
//         console.log("user", user);
//     };

//     const onPlay = (song) => {
//         let index = data.userCreateSongs?.findIndex((s) => s._id === song._id);
//         if (index !== undefined && index !== null) {
//             console.log(index, data.userCreateSongs)
//             dispatch(setTrackList({ list: data.userCreateSongs, index }));
//             dispatch(playTrack(song));
//         }

//         if(index === undefined && index === null){
//             index = data.userFavoritesSongs?.findIndex((s) => s._id === song._id);
//             if (index !== undefined && index !== null) {
//                 console.log(index, data.userFavoritesSongs)
//                 dispatch(setTrackList({ list: data.userFavoritesSongs, index }));
//                 dispatch(playTrack(song));
//             }
//         }

//         if(index === undefined && index === null){
//             index = data.userPlaylist?.findIndex((s) => s._id === song._id);
//             if (index !== undefined && index !== null) {
//                 console.log(index, data.userPlaylist)
//                 dispatch(setTrackList({ list: data.userPlaylist, index }));
//                 dispatch(playTrack(song));
//             }
//         }
        
//     };

//    const handleDeletePlaylist = async(id,e) => {
//         e.preventDefault();

//         setLoading(true);
//         setError(false);
        
//         await client
//             .delete(`playlists/${id}`,{
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             }).then((res) => {
//                 setLoading(false);
//                 console.log("delete successfully playlist",res.data);
// //              setData(res.data);

//                 getUserId();
//                 dispatch(resetPlayer());

//                 setPlaying(false);                            
//             })
//             .catch((e) => {
//                 setLoading(false);
//                 setError(true);
                
//                 setErrorMsg(e);
//                 console.log(e);
//             });
//     };

//     const handleDelete = async (id, e) => {
//         e.preventDefault();

//         setLoading(true);
//         setError(false);
        
//         await client
//             .delete(`songs/${id}`, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             }).then((res) => {
//                 setLoading(false);
//                 console.log("delete successfully",res.data);
// //              setData(res.data);

//                 getUserId();
//                 dispatch(resetPlayer());

//                 setPlaying(false);                            
//             })
//             .catch((e) => {
//                 setLoading(false);
//                 setError(true);
                
//                 setErrorMsg(e);
//                 console.log(e);
//             });
//     };


//     const trimming = (desc) => {
//         if (desc.length > 15) {
//           return desc.slice(0, 15) + "...";
//         }
//         return desc;
//     };

//     // const handlePlaylistEdit = (id,e)=>{
//     //     e.preventDefault();
//     //     navigate(`/profile/editplaylist/${id}`);
//     // }

//     useEffect(() => {
//         if (token) {
//             getUserId();
//             dispatch(resetPlayer());
//         }
//         setPlaying(false);
//     }, []);

//     return (
//         <>
//             <h1>Profile</h1>
//             {!loading && !error && !data && (<p>{"You haven't any songs yet..."}</p>)}

//             <div>
//                 <h1>User</h1>
//                 {/* <Link to={"edit"}> <button>Profile Edit</button> </Link> */}
//                 <button onClick={()=>{navigate('/profile/edit')}}>	Profile Edit </button>

//                 <h2>{data?.user?.username}</h2>
//                 <h2>{data?.user?.name}</h2>
//                 <img src={data?.user?.image} alt={data?.user?.username} width="150px" height="150px"/>
//             </div>

//             <div>
//                 <h1>userCreateSongs</h1>
//                 {/* <Link to={"createsong"}> <button>Upload New</button> </Link> */}
//                 <button onClick={()=>{navigate('/profile/createsong')}}>Upload New</button>

//                 {loading && data?.userCreateSongs?.length < 1 && <p>You have not created any songs</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}

//                 <div>
//                     {data?.userCreateSongs?.map((song) => (
//                         <span>
//                             <ArtisteSong key={song?._id} song={song} handlePlay={onPlay} />
//                             <button onClick={(e) => {handleDelete(song?._id,e)}}>Delete</button>
//                         </span>
//                     ))}
//                 </div>
//             </div>

//             <div>
//                 <h1>userFavoritesSongs</h1>
//                 {loading && data?.userFavoritesSongs?.length < 1 && <p>You have not favorited any songs</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}
//                 <div>
//                     {data?.userFavoritesSongs?.map((song) => (
//                         <span>
//                             <ArtisteSong key={song?._id} song={song} handlePlay={onPlay} />
//                             <button onClick={(e) => {handleDelete(song?._id,e)}}>Delete</button>
//                         </span>
//                     ))}
//                 </div>
//             </div>

//             <div>
//                 <h1>userPlaylist</h1>
//                 {loading && data?.userPlaylist?.length < 1 && <p>You have not created any playlists</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}
//                 <div>
//                     <button onClick={() =>{navigate('/profile/createplaylist')}}>Create Playlist</button>

//                     {data?.userPlaylist?.map((playlist) => (
//                         <div key={playlist._id}>

//                             <p onClick={() => {navigate(`/profile/playlist/${playlist._id}`)}}>{playlist.title}</p>
//                             <p>{trimming(playlist.description)}</p>

//                             <button onClick={(e) => {handleDeletePlaylist(playlist?._id,e)}}> Delete </button>
//                             {/* <button onClick={(e) =>{handlePlaylistEdit(playlist?._id,e)}}>Edit</button> */}
//                             <button onClick={(e) =>{navigate(`/profile/editplaylist/${id}`)}}>Edit</button>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//             {currentTrack && <MusicPlayer />}
//         </>
//     );
// }
















// import { resetPlayer, setTrackList, playTrack, setPlaying } from '../../redux/slices/playerSlice';
// import { MusicPlayer } from "../../components/MusicPlayer";
// import { Link, useNavigate } from "react-router-dom";
// import ArtisteSong from "../../components/ArtisteSong";
// import { AiOutlineLoading } from "react-icons/ai";
// import { useSelector, useDispatch } from "react-redux";
// import { useState, useEffect } from 'react';
// import { client } from "../../api";
// import SongList from "../SongList";

// export default function Profile() {
//     const [data, setData] = useState({});
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(false);
//     const [errorMsg, setErrorMsg] = useState("");
//     const { user, token } = useSelector((state) => state.user);
//     const { currentTrack, trackList, currentIndex } = useSelector((state) => state.player);
//     const dispatch = useDispatch();
//     const navigate = useNavigate();

//     console.log("enter in Profile");

//     const getUserId = async () => {
//         setLoading(true);
//         setError(false);
        
//         await client
//             .get(`users/${user._id}`, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             })
//             .then((res) => {
//                 setLoading(false);
//                 setData(res.data);
//                 console.log(res.data)
//             })
//             .catch(() => {
//                 setLoading(false);
//                 setError(true);
//             });
//         console.log("user", user);
//     };

//     useEffect(() => {
//         if (token) {
//             getUserId();
//             dispatch(resetPlayer());
//         }
//         setPlaying(false);
//     }, []);

//     const onPlay = (song) => {
//         let index = data.userCreateSongs?.findIndex((s) => s._id === song._id);
//         if (index !== undefined && index !== null) {
//             console.log(index, data.userCreateSongs)
//             dispatch(setTrackList({ list: data.userCreateSongs, index }));
//             dispatch(playTrack(song));
//         }

//         if(index === undefined && index === null){
//             index = data.userFavoritesSongs?.findIndex((s) => s._id === song._id);
//             if (index !== undefined && index !== null) {
//                 console.log(index, data.userFavoritesSongs)
//                 dispatch(setTrackList({ list: data.userFavoritesSongs, index }));
//                 dispatch(playTrack(song));
//             }
//         }

//         if(index === undefined && index === null){
//             index = data.userPlaylist?.findIndex((s) => s._id === song._id);
//             if (index !== undefined && index !== null) {
//                 console.log(index, data.userPlaylist)
//                 dispatch(setTrackList({ list: data.userPlaylist, index }));
//                 dispatch(playTrack(song));
//             }
//         }
        
//     };

//     const handleDelete = async (id, e) => {
//         e.preventDefault();

//         setLoading(true);
//         setError(false);
        
//         await client
//             .delete(`songs/${id}`, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             }).then((res) => {
//                 setLoading(false);
//                 console.log("delete successfully",res.data);
// //              setData(res.data);

//                 getUserId();
//                 dispatch(resetPlayer());

//                 setPlaying(false);                            
//             })
//             .catch((e) => {
//                 setLoading(false);
//                 setError(true);
                
//                 setErrorMsg(e);
//                 console.log(e);
//             });
//     };

//     return (
//         <>
//             <h1>Profile</h1>
//             {!loading && !error && !data && (<p>{"You haven't any songs yet..."}</p>)}

//             <div>
//                 <h1>User</h1>
//                 {/* <Link to={"edit"}> <button>Profile Edit</button> </Link> */}
//                 <button onClick={()=>{navigate('/edit')}}>	Profile Edit </button>

//                 <h2>{data?.user?.username}</h2>
//                 <h2>{data?.user?.name}</h2>
//                 <img src={data?.user?.image} alt={data?.user?.username} width="150px" height="150px"/>
//             </div>

//             <div>
//                 <h1>userCreateSongs</h1>
//                 {/* <Link to={"createsong"}> <button>Upload New</button> </Link> */}
//                 <button onClick={()=>{navigate('/createsong')}}>Upload New</button>

//                 {loading && data?.userCreateSongs?.length < 1 && <p>You have not created any songs</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}

//                 <div>
//                     {data?.userCreateSongs?.map((song) => (
//                         <span>
//                             <ArtisteSong key={song?._id} song={song} handlePlay={onPlay} />
//                             <button onClick={(e) => {handleDelete(song?._id,e)}}>Delete</button>
//                         </span>
//                     ))}
//                 </div>
//             </div>

//             <div>
//                 <h1>userFavoritesSongs</h1>
//                 {loading && data?.userFavoritesSongs?.length < 1 && <p>You have not favorited any songs</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}
//                 <div>
//                     {data?.userFavoritesSongs?.map((song) => (
//                         <span>
//                             <ArtisteSong key={song?._id} song={song} handlePlay={onPlay} />
//                             <button onClick={(e) => {handleDelete(song?._id,e)}}>Delete</button>
//                         </span>
//                     ))}
//                 </div>
//             </div>

//             <div>
//                 <h1>userPlaylist</h1>
//                 {loading && data?.userPlaylist?.length < 1 && <p>You have not created any playlists</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}
//                 <div>
//                     {data?.userPlaylist?.map((song) => (
//                     <>
//                         <div key={playlist._id}>
//                             <Link to={`${playlist._id}`}><p>{playlist.title}</p></Link>
//                             <p>{trimming(playlist.description)}</p>
//                         </div>
//                         <span>
//                             <ArtisteSong key={song?._id} song={song} handlePlay={onPlay} />
//                             <button onClick={(e) => {handleDelete(song?._id,e)}}>Delete</button>
//                         </span>
//                     </>
//                     ))}
//                 </div>
//             </div>
//             {currentTrack && <MusicPlayer />}
//         </>
//     );
// }
















// import { resetPlayer, setTrackList, playTrack, setPlaying } from '../../redux/slices/playerSlice';
// import { MusicPlayer } from "../../components/MusicPlayer";
// import { Link, useNavigate } from "react-router-dom";
// import ArtisteSong from "../../components/ArtisteSong";
// import { AiOutlineLoading } from "react-icons/ai";
// import { useSelector, useDispatch } from "react-redux";
// import { useState, useEffect } from 'react';
// import { client } from "../../api";
// import SongList from "../SongList";

// export default function Profile() {
//     const [data, setData] = useState({});
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(false);
//     const [errorMsg, setErrorMsg] = useState("");
//     const { user, token } = useSelector((state) => state.user);
//     const { currentTrack, trackList, currentIndex } = useSelector((state) => state.player);
//     const dispatch = useDispatch();
//     const navigate = useNavigate();

//     console.log("enter in Profile");

//     const getUserId = async () => {
//         setLoading(true);
//         setError(false);
        
//         await client
//             .get(`users/${user._id}`, {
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
//         console.log("user.id", user);
//     };

//     useEffect(() => {
//         if (token) {
//             getUserId();
//             dispatch(resetPlayer());
//         }
//         setPlaying(false);
//     }, [handleDelete]);

//     const onPlay = (song) => {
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

//     const handleDelete = async ({id, e}) => {
//         e.preventBydefault();

//         setLoading(true);
//         setError(false);
        
//         await client
//             .delete(`songs/${id}`, {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             }).then((res) => {
//                 setLoading(false);
//                 console.log("delete successfully",res.data);
// //              setData(res.data);

                
//             })
//             .catch((e) => {
//                 setLoading(false);
//                 setError(true);
                
//                 setErrorMsg(e);
//                 console.log(e);
//             });
//     };

//     return (
//         <>
//             <h1>Profile</h1>
//             {!loading && !error && !data && (<p>{"You haven't any songs yet..."}</p>)}

//             <div>
//                 <h1>User</h1>
//                 {/* <Link to={"edit"}> <button>Profile Edit</button> </Link> */}
//                 <button onClick={()=>{navigate('/edit')}}>	Profile Edit </button>

//                 <h2>{data?.user?.username}</h2>
//                 <h2>{data?.user?.name}</h2>
//                 <img src={data?.user?.image} alt={data?.user?.username} width="150px" height="150px"/>
//             </div>

//             <div>
//                 <h1>userCreateSongs</h1>
//                 {/* <Link to={"createsong"}> <button>Upload New</button> </Link> */}
//                 <button onClick={()=>{navigate('/createsong')}}>Upload New</button>

//                 {loading && data?.userCreateSongs?.length < 1 && <p>You have not created any songs</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}

//                 <div>
//                     {data?.userCreateSongs?.map((song) => (
//                         <span>
//                             <ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
//                             <button key={song._id} onClick={() => {handleDelete(song._id)}}>Delete</button>
//                         </span>
//                     ))}
//                 </div>
//             </div>

//             <div>
//                 <h1>userFavoritesSongs</h1>
//                 {loading && data?.userFavoritesSongs?.length < 1 && <p>You have not favorited any songs</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}
//                 <div>
//                     {data?.userFavoritesSongs?.map((song) => (
//                         <span>
//                             <ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
//                             <button key={song._id} onClick={() => {handleDelete(song._id)}}>Delete</button>
//                         </span>
//                     ))}
//                 </div>
//             </div>

//             <div>
//                 <h1>userPlaylist</h1>
//                 {loading && data?.userPlaylist?.length < 1 && <p>You have not created any playlists</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}
//                 <div>
//                     {data?.userPlaylist?.map((song) => (
//                         <span>
//                             <ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
//                             <button key={song._id} onClick={() => {handleDelete(song._id)}}>Delete</button>
//                         </span>
//                     ))}
//                 </div>
//             </div>
//             {currentTrack && <MusicPlayer />}
//         </>
//     );
// }







// import { resetPlayer, setTrackList, playTrack, setPlaying } from '../../redux/slices/playerSlice';
// import { MusicPlayer } from "../../components/MusicPlayer";
// import { Link, useNavigate } from "react-router-dom";
// import ArtisteSong from "../../components/ArtisteSong";
// import { AiOutlineLoading } from "react-icons/ai";
// import { useSelector, useDispatch } from "react-redux";
// import { useState, useEffect } from 'react';
// import { client } from "../../api";
// import SongList from "../SongList";

// export default function Profile() {
//     const [data, setData] = useState();
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(false);
//     const { user, token } = useSelector((state) => state.user);
//     const { currentTrack, trackList, currentIndex } = useSelector((state) => state.player);
//     const dispatch = useDispatch();
//     const navigate = useNavigate();

//     console.log("enter in Profile");

//     const getUserId = async () => {
//         setLoading(true);
//         setError(false);
//         await client
//             .get(`users/${user.id}`, {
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

//     const onPlay = (song) => {
//         let index = data.userCreateSongs?.findIndex((s) => s._id === song._id);
//         if (index !== undefined && index !== null) {
//             dispatch(setTrackList({ list: data.userCreateSongs, index }));
//             dispatch(playTrack(song));
//         }

//         index = data.userFavoritesSongs?.findIndex((s) => s._id === song._id);
//         if (index !== undefined && index !== null) {
//             dispatch(setTrackList({ list: data.userFavoritesSongs, index }));
//             dispatch(playTrack(song));
//         }

//         index = data.userPlaylist?.findIndex((s) => s._id === song._id);
//         if (index !== undefined && index !== null) {
//             dispatch(setTrackList({ list: data.userPlaylist, index }));
//             dispatch(playTrack(song));
//         }
//     };

//     return (
//         <>
//             <h1>Profile</h1>
//             {!loading && !error && !data && (<p>{"You haven't any songs yet..."}</p>)}

//             <div>
//                 <h1>User</h1>
//                 <Link to={"/edit"}> <button>Profile Edit</button> </Link>
//                 <h2>{data?.user?.username}</h2>
//                 <h2>{data?.user?.name}</h2>
//                 <img src={data?.user?.image} alt={data?.user?.username} />
//             </div>

//             <div>
//                 <h1>userCreateSongs</h1>
//                 <Link to={"/createsong"}> <button>Upload New</button> </Link>
//                 {loading && data.userCreateSongs?.length < 1 && <p>You have not created any songs</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}
//                 <div>
//                     {data.userCreateSongs?.map((song) => (
//                         <ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
//                     ))}
//                 </div>
//             </div>

//             <div>
//                 <h1>userFavoritesSongs</h1>
//                 {loading && data.userFavoritesSongs?.length < 1 && <p>You have not favorited any songs</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}
//                 <div>
//                     {data.userFavoritesSongs?.map((song) => (
//                         <ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
//                     ))}
//                 </div>
//             </div>

//             <div>
//                 <h1>userPlaylist</h1>
//                 {loading && data.userPlaylist?.length < 1 && <p>You have not created any playlists</p>}
//                 {error && (<p>Sorry, an error occurred</p>)}
//                 <div>
//                     {data.userPlaylist?.map((song) => (
//                         <ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
//                     ))}
//                 </div>
//             </div>
//             {currentTrack && <MusicPlayer />}
//         </>
//     );
// }















// //import { Box, Button, Divider, Flex, Heading, Text} from "@chakra-ui/react"
// import {resetPlayer,setTrackList,playTrack,setPlaying} from '../../redux/slices/playerSlice'
// import { MusicPlayer } from "../../components/MusicPlayer"
// import { Link,useNavigate } from "react-router-dom"
// import ArtisteSong from "../../components/ArtisteSong";
// import { AiOutlineLoading } from "react-icons/ai";
// import { useSelector,useDispatch } from "react-redux"
// import {useState,useEffect} from 'react'
// import { client } from "../../api"
// import SongList from "../SongList";

// export default function Profile(){

// 	    const [data, setData] = useState([]);
// 		const [loading, setLoading] = useState(false);
// 		const [error, setError] = useState(false);
// 		const { user, token } = useSelector((state) => state.user);
// 		const { currentTrack,trackList,currentIndex } = useSelector((state) => state.player);
// 		const dispatch = useDispatch();
// 		const naviagate = useNavigate()
	
// 	    console.log("enter in Profile")

// 		const getUserId = async () => {
// 			setLoading(true);
// 			setError(false);
// 			//const id = user.id
// 			await client
// 				.get(`users/${user.id}`,
// 				{
// 					headers: {
// 						Authorization: `Bearer ${token}`,
// //						"Content-Type":"application/json"
// 					},
// 				})
// 				.then((res) => {
// 					setLoading(false);
// 					setData(res.data);
// 	            //    dispatch(resetPlayer())
// 				})
// 				.catch(() => {
// 					setLoading(false);
// 					setError(true);
// 				});
// 			console.log("user.id",user.id)
// 		};
	
// 	useEffect(() => {
// 		token && getUserId();
// 		setPlaying(false);
// 	}, []);
	
// 	// lwefknw
// 	// 	const handleDelete = async (songid)=>{
// 	//         setLoading(true);
// 	// 		setError(false);
// 	// 		await client
// 	// 			.delete("songs/delete",{songid:songid},
// 	// 				{headers: {
// 	// 					Authorization: `Bearer ${token}`,
// 	// //					"Content-Type": "application/json",
// 	// 				},
// 	// 			})
// 	// 			.then((res) => {
// 	// 				setLoading(false);
// 	// 				console.log(res.data);
// 	// 			})
// 	// 			.catch(() => {
// 	// 				setLoading(false);
// 	// 				setError(true);
// 	// 			});
// 	//     }
// 	// 	uhfiw
	
// 		useEffect(() => {
// 	//		token && handleDelete();
// 			setPlaying(false);
// 		}, []);
	
// 		const onPlay = (song) => {	
// 			const index = data.userCreateSongs?.findIndex((s) => s._id == song._id)
// 			if(index !== undefined || index !== null){
// 				dispatch(setTrackList({ list: data.userCreateSongs, index }));
// 				console.log("setTrackList({ list: data.userCreateSongs, index })")
// 				dispatch(playTrack(song));
// 				console.log("(playTrack(song))")
// 			}

// 			index = data.userFavoritesSongs?.findIndex((s) => s._id == song._id)
// 			if(index !== undefined || index !== null){
// 				dispatch(setTrackList({ list: data.userFavoritesSongs, index }));
// 				console.log("setTrackList({ list: data.userFavoritesSongs, index })")
// 				dispatch(playTrack(song));
// 				console.log("(playTrack(song))")
// 			}

// 			index = data.userPlaylist?.findIndex((s) => s._id == song._id);
// 			if(index !== undefined || index !== null){
// 				dispatch(setTrackList({ list: data.userPlaylist, index }));
// 				console.log("setTrackList({ list: data.userPlaylist, index })")
// 				dispatch(playTrack(song));
// 				console.log("(playTrack(song))")	
// 			}
// 		};
		
// 		return (
// 		<>
// 			{/* <button onClick={()=>{naviagate('/song')}}>All songs</button>
// 			<Link to={"/upload"}><Button>Upload New</Button></Link> */}

// 			<h1>Profile</h1>
// 			{!loading && !error && data.length < 1 && (<p>{"You haven't any songs yet..."}</p>)}

// 			<div>
// 				<h1>User</h1>
// 				<Link to={"/edit"}> <button>Profile Edit</button> </Link>
// 				<h2>{data?.user?.username}</h2>
// 				<h2>{data?.user?.name}</h2>
// 				<img src={data?.user?.image} alt={data?.user?.username}/>
// 			</div>

// 			<div>
// 				<h1>userCreateSongs</h1>
// 				<Link to={"/createsong"}> <button>Upload New</button> </Link>
// 				{loading && data.userCreateSongs.length < 1 && <p>You are not create any song</p>}
// 				{error && (<p>Sorry, an error occured</p>)}
// 				<div>
// 				{data.userCreateSongs?.map((song) => (
// 						<ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
// 						// <Button key={song._id} onClick={()=>{handleDelete(song._id)}}>Delete</Button>
// 				))}</div>
// 			</div>

// 			<div>
// 				<h1>userFavoritesSongs</h1>
// 				{loading && data.userFavoritesSongs.length < 1 && <p>You are not userFavoritesSongs any song</p>}
// 				{error && (<p>Sorry, an error occured</p>)}
// 				<div>
// 				{data.userFavoritesSongs?.map((song) => (
// 						<ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
// 						// <Button key={song._id} onClick={()=>{handleDelete(song._id)}}>Delete</Button>
// 				))}</div>
// 			</div>
			
// 			<div>
// 				<h1>userPlaylist</h1>
// 				{/* <Link to={"/createplaylist"}> <button>Create New playlist</button> </Link> */}
// 				{loading && data.userPlaylist.length < 1 && <p>You are not userPlaylist any song</p>}
// 				{error && (<p>Sorry, an error occured</p>)}
// 				<div>
// 				{data.userPlaylist?.map((song) => (
// 						<ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
// 						// <Button key={song._id} onClick={()=>{handleDelete(song._id)}}>Delete</Button>
// 				))}</div>
// 			</div>
// 			{currentTrack && <MusicPlayer />}
// 		</>
// 		)
// 	}
















// //import { Box, Button, Divider, Flex, Heading, Text} from "@chakra-ui/react"
// import {resetPlayer,setTrackList,playTrack,setPlaying} from '../../redux/slices/playerSlice'
// import { MusicPlayer } from "../../components/MusicPlayer"
// import { Link,useNavigate } from "react-router-dom"
// import ArtisteSong from "../../components/ArtisteSong";
// import { AiOutlineLoading } from "react-icons/ai";
// import { useSelector,useDispatch } from "react-redux"
// import {useState,useEffect} from 'react'
// import { client } from "../../api"
// //import SongList from "../SongList";

// export default function Profile(){

// 	    const [data, setData] = useState([]);
// 		const [loading, setLoading] = useState(false);
// 		const [error, setError] = useState(false);
// 		const { user, token } = useSelector((state) => state.user);
// 		const { currentTrack,trackList,currentIndex } = useSelector((state) => state.player);
// 		const dispatch = useDispatch();
// 		const naviagate = useNavigate()
	
// 	    console.log("enter in Profile")

// 		const getUserId = async () => {
// 			setLoading(true);
// 			setError(false);
// 			//const id = user.id
// 			await client
// 				.get(`users/${user.id}`,
// 				{
// 					headers: {
// 						Authorization: `Bearer ${token}`,
// //						"Content-Type":"application/json"
// 					},
// 				})
// 				.then((res) => {
// 					setLoading(false);
// 					setData(res.data);
// 	            //    dispatch(resetPlayer())
// 				})
// 				.catch(() => {
// 					setLoading(false);
// 					setError(true);
// 				});
// 			console.log("user.id",user.id)
// 		};
	
// 	useEffect(() => {
// 		token && getUserId();
// 		setPlaying(false);
// 	}, []);
	
// 	// lwefknw
// 	// 	const handleDelete = async (songid)=>{
// 	//         setLoading(true);
// 	// 		setError(false);
// 	// 		await client
// 	// 			.delete("songs/delete",{songid:songid},
// 	// 				{headers: {
// 	// 					Authorization: `Bearer ${token}`,
// 	// //					"Content-Type": "application/json",
// 	// 				},
// 	// 			})
// 	// 			.then((res) => {
// 	// 				setLoading(false);
// 	// 				console.log(res.data);
// 	// 			})
// 	// 			.catch(() => {
// 	// 				setLoading(false);
// 	// 				setError(true);
// 	// 			});
// 	//     }
// 	// 	uhfiw
	
// 		useEffect(() => {
// 	//		token && handleDelete();
// 			setPlaying(false);
// 		}, []);
	
// 		const onPlay = (song) => {	
// 			const index = data.userCreateSongs?.findIndex((s) => s._id == song._id)
// 			if(index !== undefined || index !== null){
// 				dispatch(setTrackList({ list: data.userCreateSongs, index }));
// 				console.log("setTrackList({ list: data.userCreateSongs, index })")
// 				dispatch(playTrack(song));
// 				console.log("(playTrack(song))")
// 			}

// 			index = data.userFavoritesSongs?.findIndex((s) => s._id == song._id)
// 			if(index !== undefined || index !== null){
// 				dispatch(setTrackList({ list: data.userFavoritesSongs, index }));
// 				console.log("setTrackList({ list: data.userFavoritesSongs, index })")
// 				dispatch(playTrack(song));
// 				console.log("(playTrack(song))")
// 			}

// 			index = data.userPlaylist?.findIndex((s) => s._id == song._id);
// 			if(index !== undefined || index !== null){
// 				dispatch(setTrackList({ list: data.userPlaylist, index }));
// 				console.log("setTrackList({ list: data.userPlaylist, index })")
// 				dispatch(playTrack(song));
// 				console.log("(playTrack(song))")	
// 			}
// 		};
		
// 		return (
// 		<>
// 			{/* <button onClick={()=>{naviagate('/song')}}>All songs</button>
// 			<Link to={"/upload"}><Button>Upload New</Button></Link> */}

// 			<h1>Profile</h1>
// 			{!loading && !error && data.length < 1 && (<p>{"You haven't any songs yet..."}</p>)}

// 			<div>
// 				<h1>User</h1>
// 				<Link to={"/edit"}> <button>Profile Edit</button> </Link>
// 				<h2>{data?.user?.username}</h2>
// 				<h2>{data?.user?.name}</h2>
// 				<img src={data?.user?.image} alt={data?.user?.username}/>
// 			</div>

// 			<div>
// 				<h1>userCreateSongs</h1>
// 				<Link to={"/createsong"}> <button>Upload New</button> </Link>
// 				{loading && data.userCreateSongs.length < 1 && <p>You are not create any song</p>}
// 				{error && (<p>Sorry, an error occured</p>)}
// 				<div>
// 				{data.userCreateSongs?.map((song) => (
// 						<ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
// 						// <Button key={song._id} onClick={()=>{handleDelete(song._id)}}>Delete</Button>
// 				))}</div>
// 			</div>

// 			<div>
// 				<h1>userFavoritesSongs</h1>
// 				{loading && data.userFavoritesSongs.length < 1 && <p>You are not userFavoritesSongs any song</p>}
// 				{error && (<p>Sorry, an error occured</p>)}
// 				<div>
// 				{data.userFavoritesSongs?.map((song) => (
// 						<ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
// 						// <Button key={song._id} onClick={()=>{handleDelete(song._id)}}>Delete</Button>
// 				))}</div>
// 			</div>
			
// 			<div>
// 				<h1>userPlaylist</h1>
// 				{/* <Link to={"/createplaylist"}> <button>Create New playlist</button> </Link> */}
// 				{loading && data.userPlaylist.length < 1 && <p>You are not userPlaylist any song</p>}
// 				{error && (<p>Sorry, an error occured</p>)}
// 				<div>
// 				{data.userPlaylist?.map((song) => (
// 						<ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
// 						// <Button key={song._id} onClick={()=>{handleDelete(song._id)}}>Delete</Button>
// 				))}</div>
// 			</div>
// 			{currentTrack && <MusicPlayer />}
// 		</>
// 		)
// 	}
	













// // import { Box, Button, Divider, Flex, Heading, Text} from "@chakra-ui/react"
// // import {resetPlayer,setTrackList,playTrack,setPlaying} from '../../redux/slices/playerSlice'
// // import { MusicPlayer } from "../../components/MusicPlayer"
// // import { Link,useNavigate } from "react-router-dom"
// // import ArtisteSong from "../../components/ArtisteSong";
// // import { AiOutlineLoading } from "react-icons/ai";
// // import { useSelector,useDispatch } from "react-redux"
// // import {useState,useEffect} from 'react'
// // import { client } from "../../api"
// // import SongList from "../SongList";

// export default function Profile(){

// //     const [favorites, setFavorites] = useState([]);
// // 	const [loading, setLoading] = useState(false);
// // 	const [error, setError] = useState(false);
// // 	const { user, token } = useSelector((state) => state.user);
// // 	const { currentTrack,trackList,currentIndex } = useSelector((state) => state.player);
// // 	const dispatch = useDispatch();
// // 	const naviagate = useNavigate()

// //     console.log("enter in Profile")
// // 	const fetchFavorites = async () => {
// // 		setLoading(true);
// // 		setError(false);
// // 		await client
// // 			.get("users/favorites", {
// // 				headers: {
// // 					Authorization: `Bearer ${token}`,
// // 				},
// // 			})
// // 			.then((res) => {
// // 				setLoading(false);
// // 				setFavorites(res.data);
// //             //    dispatch(resetPlayer())
// // 			})
// // 			.catch(() => {
// // 				setLoading(false);
// // 				setError(true);
// // 			});
// // 	};

// // 	const handleDelete = async (songid)=>{
// //         setLoading(true);
// // 		setError(false);
// // 		await client
// // 			.delete("songs/delete",{songid:songid},
// // 				{headers: {
// // 					Authorization: `Bearer ${token}`,
// // //					"Content-Type": "application/json",
// // 				},
// // 			})
// // 			.then((res) => {
// // 				setLoading(false);
// // 				console.log(res.data);
// // 			})
// // 			.catch(() => {
// // 				setLoading(false);
// // 				setError(true);
// // 			});
// //     }

// // 	useEffect(() => {
// // //		token && handleDelete();
// // 		setPlaying(false);
// // 	}, []);

// // 	useEffect(() => {
// // 		token && fetchFavorites();
// // 		setPlaying(false);
// // 	}, []);

// // 	const onPlay = (song) => {
// // 		const index = favorites?.findIndex((s) => s._id == song._id);
// // 		dispatch(setTrackList({ list: favorites, index }));
// //         console.log("setTrackList({ list: favorites, index })")
// // 		dispatch(playTrack(song));
// //         console.log("(playTrack(song))")
// // 	};
	
// 	return (
// 		<>
// 		Profile
// 		</>
// 	// 	<Box
// 	// 		p={4}
// 	// 		pb={32}
// 	// 		minH="100vh"
// 	// 		pt={{ base: 20, md: 6 }}
// 	// 		pl={{ base: 4, md: 14, xl: 0 }}>
// 	// 		<Box mb={6}>
// 	// 			<Heading
// 	// 				fontSize={{ base: "lg", md: "2xl" }}
// 	// 				fontWeight="semibold"
// 	// 				mb={1}>
// 	// 				Favorites
// 	// 			</Heading>
// 	// 			<Text fontSize="sm" color="zinc.400">Your favorite songs</Text>
// 	// 			<Text fontSize="sm" color="zinc.400">{user.username}{token}</Text>
// 	// 			<Button onClick={()=>{naviagate('/song')}}>All songs</Button>
// 	// 			<Link to={"/upload"}><Button>Upload New</Button></Link>
// 	// 		</Box>
// 	// 		<Divider h="1px" border={0} bg="gray.500" />
			
// 	// 		{loading && favorites.length < 1 && (
// 	// 			<Flex align="center" justify="center" color="accent.main" minH="20rem">
// 	// 				<AiOutlineLoading className="spin" size={36} />
// 	// 			</Flex>)}

// 	// 		{error && (<Text color="zinc.300" my={2}>Sorry, an error occured</Text>)}

// 	// 		<Flex direction="column" gap={4} mt={4}>
// 	// 			{favorites?.map((song) => (
// 	// 				<>
// 	// 					<ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
// 	// 					<Button key={song._id} onClick={()=>{handleDelete(song._id)}}>Delete</Button>
// 	// 				</>
// 	// 			))}
// 	// 		</Flex>
// 	// 		{!loading && !error && favorites.length < 1 && (<Text>{"You haven't liked any songs yet..."}</Text>)}
//     //         {currentTrack && <MusicPlayer />}
//     // </Box>
// 	)
// }















// import { Box, Button, Divider, Flex, Heading, Text} from "@chakra-ui/react"
// import {resetPlayer,setTrackList,playTrack,setPlaying} from '../redux/slices/playerSlice'
// import { MusicPlayer } from "../components/MusicPlayer"
// import { Link,useNavigate } from "react-router-dom"
// import ArtisteSong from "../components/ArtisteSong";
// import { AiOutlineLoading } from "react-icons/ai";
// import { useSelector,useDispatch } from "react-redux"
// import {useState,useEffect} from 'react'
// import { client } from "../api"
// import SongList from "./SongList";

// export default function Profile(){
//     const [favorites, setFavorites] = useState([]);
// 	const [loading, setLoading] = useState(false);
// 	const [error, setError] = useState(false);
// 	const { user, token } = useSelector((state) => state.user);
// 	const { currentTrack,trackList,currentIndex } = useSelector((state) => state.player);
// 	const dispatch = useDispatch();
// 	const naviagate = useNavigate()

//     console.log("enter in Profile")
// 	const fetchFavorites = async () => {
// 		setLoading(true);
// 		setError(false);
// 		await client
// 			.get("users/favorites", {
// 				headers: {
// 					Authorization: `Bearer ${token}`,
// 				},
// 			})
// 			.then((res) => {
// 				setLoading(false);
// 				setFavorites(res.data);
//             //    dispatch(resetPlayer())
// 			})
// 			.catch(() => {
// 				setLoading(false);
// 				setError(true);
// 			});
// 	};

// 	useEffect(() => {
// 		token && fetchFavorites();
// 		setPlaying(false);
// 	}, []);

// 	const onPlay = (song) => {
// 		const index = favorites?.findIndex((s) => s._id == song._id);

// 		dispatch(setTrackList({ list: favorites, index }));
//         console.log("setTrackList({ list: favorites, index })")
// 		dispatch(playTrack(song));
//         console.log("(playTrack(song))")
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
// 				<Text fontSize="sm" color="zinc.400">
// 					{user.username}
// 					{token}
// 				</Text>
// 				<Button onClick={()=>{naviagate('/song')}}>All songs</Button>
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
// 			{

// 			}
// 			<Flex direction="column" gap={4} mt={4}>
// 				{favorites?.map((song) => (
// 					<>
// 						<ArtisteSong key={song._id} song={song} handlePlay={onPlay} />
// 					</>
// 				))}
// 			</Flex>
// 			{!loading && !error && favorites.length < 1 && (
// 				<Text>{"You haven't liked any songs yet..."}</Text>
// 			)}
//             {currentTrack && <MusicPlayer />}
//     </Box>)
// }














// import { Box, Button, Divider, Flex, Heading, Text} from "@chakra-ui/react"
// import {resetPlayer,setTrackList,playTrack,setPlaying} from '../redux/slices/playerSlice'
// import { MusicPlayer } from "../components/MusicPlayer"
// import { Link,useNavigate } from "react-router-dom"
// import ArtisteSong from "../components/ArtisteSong";
// import { AiOutlineLoading } from "react-icons/ai";
// import { useSelector,useDispatch } from "react-redux"
// import {useState,useEffect} from 'react'
// import { client } from "../api"

// export default function Profile(){
//     const [favorites, setFavorites] = useState([]);
// 	const [loading, setLoading] = useState(false);
// 	const [error, setError] = useState(false);
// 	const { user, token } = useSelector((state) => state.user);
// 	const { currentTrack } = useSelector((state) => state.player);
// 	const dispatch = useDispatch();
// 	const naviagate = useNavigate()

//     console.log("enter in Profile")
// 	const fetchFavorites = async () => {
// 		setLoading(true);
// 		setError(false);
// 		await client
// 			.get("users/favorites", {
// 				headers: {
// 					Authorization: `Bearer ${token}`,
// 				},
// 			})
// 			.then((res) => {
// 				setLoading(false);
// 				setFavorites(res.data);
//             //    dispatch(resetPlayer())
// 			})
// 			.catch(() => {
// 				setLoading(false);
// 				setError(true);
// 			});
// 	};

// 	useEffect(() => {
// 		token && fetchFavorites();
// 		setPlaying(false);
// 	}, []);

// 	const onPlay = (song) => {
// 		const index = favorites?.findIndex((s) => s._id == song._id);

// 		dispatch(setTrackList({ list: favorites, index }));
//         console.log("setTrackList({ list: favorites, index })")
// 		dispatch(playTrack(song));
//         console.log("(playTrack(song))")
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
// 				<Text fontSize="sm" color="zinc.400">
// 					{user.username}
// 					{token}
// 				</Text>
// 				<Button onClick={()=>{naviagate('/song')}}>All songs</Button>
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
//     </Box>)
// }