import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { client } from "../../api/index";
import { storage } from '../../firebase';
import { ref, getDownloadURL, uploadBytesResumable, deleteObject } from 'firebase/storage';

export default function SongUpload() {
  const [title, setTitle] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [songUrl, setSongUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [progresspercentimg, setProgresspercentimg] = useState(0);
  const [progresspercentsong, setProgresspercentsong] = useState(0);

  const { user, token } = useSelector((state) => state.user);
  const navigate = useNavigate();

  const handleSubmitImg = (e) => {
    e.preventDefault();
    console.log("handleSubmitImg")

    const file = e.target.files[0];
    console.log(file)
    
    if (!file) return;
    const storageRef = ref(storage, `pictures/${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
        setProgresspercentimg(progress);
      },
      (error) => {
        alert(error);
        setErrorMsg(error);
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
          setCoverImage(downloadURL);
        });
      }
    );
  };

  const handleSubmitSong = (e) => {
    e.preventDefault();

    const file = e.target.files[0];
    if (!file) return;
    const storageRef = ref(storage, `songs/${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
        setProgresspercentsong(progress);
      },
      (error) => {
        alert(error);
        setErrorMsg(error);
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
          setSongUrl(downloadURL);
          console.log(downloadURL);
        });
      }
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const saveSong = async () => {
      setLoading(true);
      setError(false);
      try {
        await client.post("songs/create", {
          title,
          coverImage,
          songUrl,
        }, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }).then((res) => {
          console.log("created successfully", res.data);
        });
        setLoading(false);
        setTitle("");
        setCoverImage("");
        setSongUrl("");
        navigate(-1);
      } catch (error) {
        setErrorMsg(error.message);
        setError(true);
        setLoading(false);
      }
    };

    saveSong();
  };

  useEffect(() => {
    // handleSubmit();
  }, []);

  return (
    <>
      <h1 style={{ color: 'blue', textAlign: 'center', fontSize: '32px', marginBottom: '20px' }}>Song Upload</h1>

      {error && errorMsg && <h3 style={{ color: 'red', textAlign: 'center' }}>{errorMsg}</h3>}

      <h2 style={{ color: 'blue', fontSize: '24px', marginBottom: '10px' }}>Song title</h2>
      <input
        value={title}
        type="text"
        onChange={(e) => {
          setTitle(e.target.value);
        }}
        style={{ backgroundColor: 'lightgray', padding: '10px', borderRadius: '5px', marginBottom: '10px', width: '100%' }}
      />

      <h2 style={{ color: 'blue', fontSize: '24px', marginBottom: '10px' }}>Song coverImage</h2>
      <input
//        value={coverImage}
        type="file"
        accept="image/png, image/jpeg"
        onChange={handleSubmitImg}
        style={{ backgroundColor: 'lightgray', padding: '10px', borderRadius: '5px', marginBottom: '10px', width: '100%' }}
      />
      {!coverImage && (<div className="innerbar" style={{ width: `${progresspercentimg}%` }}>{progresspercentimg}%</div>)}
      {coverImage && <img src={coverImage} alt="image" height={70} weight={80} />}

      <h2 style={{ color: 'blue', fontSize: '24px', marginBottom: '10px' }}>Song Url</h2>
      <input
        type="file"
//        value={songUrl}
        accept="audio/*"
        onChange={handleSubmitSong}
        style={{ backgroundColor: 'lightgray', padding: '10px', borderRadius: '5px', marginBottom: '10px', width: '100%' }}
      />
      {!songUrl && (<div className="innerbar" style={{ width: `${progresspercentsong}%` }}>{progresspercentsong}%</div>)}
      {songUrl && <audio controls src={songUrl} alt="image" height={70} weight={80}></audio>}

      <button
        onClick={handleSubmit}
        style={{ backgroundColor: 'blue', color: 'white', padding: '10px 20px', borderRadius: '5px', border: 'none', fontSize: '20px', cursor: 'pointer' }}
      >
        Upload Song
      </button>
      {loading && <p style={{ textAlign: 'center' }}>Loading...</p>}
      <Outlet />
    </>
  );
}















// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link, Outlet, useNavigate } from "react-router-dom";
// import { client } from "../../api/index";
// import { storage } from '../../firebase';
// import { ref, getDownloadURL, uploadBytesResumable, deleteObject } from 'firebase/storage';


// export default function SongUpload() {
//   const [title, setTitle] = useState("");
//   const [coverImage, setCoverImage] = useState("");
//   const [songUrl, setSongUrl] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");
//   const [progresspercentimg, setProgresspercentimg] = useState(0);
//   const [progresspercentsong, setProgresspercentsong] = useState(0);


//   const { user, token } = useSelector((state) => state.user);
//   const navigate = useNavigate();

//   const handleSubmitImg = (e) => {
//     e.preventDefault();

//     const file = e.target[0]?.files[0];

//     if (!file) return;
//     const storageRef = ref(storage, `pictures/${file.name}`);
//     const uploadTask = uploadBytesResumable(storageRef, file);

//     uploadTask.on(
//       'state_changed',
//       (snapshot) => {
//         const progress = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
//         setProgresspercentimg(progress);
//       },
//       (error) => {
//         alert(error);
//         errorMsg(error);
//       },
//       () => {
//         getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
//           setCoverImage(downloadURL);
//         });
//       }
//     );
//   };

//   const handleSubmitSong = (e) => {
//     e.preventDefault();

//     const file = e.target[0]?.files[0];
//     if (!file) return;
//     const storageRef = ref(storage, `songs/${file.name}`);
//     const uploadTask = uploadBytesResumable(storageRef, file);

//     uploadTask.on(
//       'state_changed',
//       (snapshot) => {
//         const progress = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
//         setProgresspercentsong(progress);
//       },
//       (error) => {
//         alert(error);
//         setErrorMsg(error);
//       },
//       () => {
//         getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
//           setSongUrl(downloadURL);
//           console.log(downloadURL);
//         });
//       });
//     };
  
  

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const saveSong = async () => {
//       setLoading(true);
//       setError(false);
//       try {
//         await client.post("songs/create",{
//             title,
//             coverImage,
//             songUrl,
//           },{
//             headers: {
//               Authorization: `Bearer ${token}`,
//               "Content-Type": "application/json",
//             },}
//         ).then((res)=>{
//           console.log("creted successfully", res.data)
//         })
//         setLoading(false);
//         setTitle("");

//         setCoverImage("");
//         setSongUrl("");

//        navigate(-1);

//       } catch (error) {
//         setErrorMsg(error.message);
//         setError(true);
//         setLoading(false);
//       }
//     };

//     saveSong();
//   };

//   useEffect(() => {
// //    handleSubmit();
//   }, []);

//   return (
//     <>
//       <h1 style={{ color: 'blue', textAlign: 'center', fontSize: '32px', marginBottom: '20px' }}>Song Upload</h1>
  
//       {error && errorMsg && <h3 style={{ color: 'red', textAlign: 'center' }}>{errorMsg}</h3>}
  
//       <h2 style={{ color: 'blue', fontSize: '24px', marginBottom: '10px' }}>Song title</h2>
//       <input
//         value={title}
//         type="text"
//         onChange={(e) => {
//           setTitle(e.target.value);
//         }}
//         style={{ backgroundColor: 'lightgray', padding: '10px', borderRadius: '5px', marginBottom: '10px', width: '100%' }}
//       />
  
//       <h2 style={{ color: 'blue', fontSize: '24px', marginBottom: '10px' }}>Song coverImage</h2>
//       <input
//         value={coverImage}
//         type="file"
//         accept="image/png, image/jpeg"
//         onChange={handleSubmitImg}
//         style={{ backgroundColor: 'lightgray', padding: '10px', borderRadius: '5px', marginBottom: '10px', width: '100%' }}
//       />
//       {!imgUrl && (<div className="innerbar" style={{ width: `${progresspercentimg}%` }}>{progresspercentimg}%</div>)}
      
//       {imgUrl && <img src={imgUrl} alt="image" height={70} weight={80} />}
  
//       <h2 style={{ color: 'blue', fontSize: '24px', marginBottom: '10px' }}>Song Url</h2>
//       <input
//         type="file"
//         value={songUrl}
//         accept="audio/*"
//         onChange={handleSubmitSong}
//         style={{ backgroundColor: 'lightgray', padding: '10px', borderRadius: '5px', marginBottom: '10px', width: '100%' }}
//       />
//       {!songUrl && (<div className="innerbar" style={{ width: `${progresspercentsong}%` }}>{progresspercentsong}%</div>)}
//       {songUrl && <audio controls src={songUrl} alt="image" height={70} weight={80}></audio> }
  
//       <button
//         onClick={handleSubmit}
//         style={{ backgroundColor: 'blue', color: 'white', padding: '10px 20px', borderRadius: '5px', border: 'none', fontSize: '20px', cursor: 'pointer' }}
//       >
//         Upload Song
//       </button>
//       {loading && <p style={{ textAlign: 'center' }}>Loading...</p>}
//       <Outlet />
//     </>
//   );
// }















// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link, Outlet, useNavigate } from "react-router-dom";
// import { client } from "../../api/index";

// export default function SongUpload() {
//   const [title, setTitle] = useState("");
//   const [coverImage, setCoverImage] = useState("");
//   const [songUrl, setSongUrl] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");

//   const { user, token } = useSelector((state) => state.user);
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const saveSong = async () => {
//       setLoading(true);
//       setError(false);
//       try {
//         await client.post("songs/create",{
//             title,
//             coverImage,
//             songUrl,
//           },{
//             headers: {
//               Authorization: `Bearer ${token}`,
//               "Content-Type": "application/json",
//             },}
//         ).then((res)=>{
//           console.log("creted successfully", res.data)
//         })
//         setLoading(false);
//         setTitle("");

//         setCoverImage("");
//         setSongUrl("");

//        navigate(-1);

//       } catch (error) {
//         setErrorMsg(error.message);
//         setError(true);
//         setLoading(false);
//       }
//     };

//     saveSong();
//   };

//   useEffect(() => {
// //    handleSubmit();
//   }, []);

//   return (
//     <>
//       <h1 style={{ color: 'blue', textAlign: 'center', fontSize: '32px', marginBottom: '20px' }}>Song Upload</h1>
  
//       {error && errorMsg && <h3 style={{ color: 'red', textAlign: 'center' }}>{errorMsg}</h3>}
  
//       <h2 style={{ color: 'blue', fontSize: '24px', marginBottom: '10px' }}>Song title</h2>
//       <input
//         value={title}
//         type="text"
//         onChange={(e) => {
//           setTitle(e.target.value);
//         }}
//         style={{ backgroundColor: 'lightgray', padding: '10px', borderRadius: '5px', marginBottom: '10px', width: '100%' }}
//       />
  
//       <h2 style={{ color: 'blue', fontSize: '24px', marginBottom: '10px' }}>Song coverImage</h2>
//       <input
//         value={coverImage}
//         type="text"
//         onChange={(e) => {
//           setCoverImage(e.target.value);
//         }}
//         style={{ backgroundColor: 'lightgray', padding: '10px', borderRadius: '5px', marginBottom: '10px', width: '100%' }}
//       />
  
//       <h2 style={{ color: 'blue', fontSize: '24px', marginBottom: '10px' }}>Song Url</h2>
//       <input
//         value={songUrl}
//         type="text"
//         onChange={(e) => {
//           setSongUrl(e.target.value);
//         }}
//         style={{ backgroundColor: 'lightgray', padding: '10px', borderRadius: '5px', marginBottom: '10px', width: '100%' }}
//       />
  
//       <button
//         onClick={handleSubmit}
//         style={{ backgroundColor: 'blue', color: 'white', padding: '10px 20px', borderRadius: '5px', border: 'none', fontSize: '20px', cursor: 'pointer' }}
//       >
//         Upload Song
//       </button>
//       {loading && <p style={{ textAlign: 'center' }}>Loading...</p>}
//       <Outlet />
//     </>
//   );
//   }














// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link, Outlet, useNavigate } from "react-router-dom";
// import { client } from "../../api/index";

// export default function SongUpload() {
//   const [title, setTitle] = useState("");
//   const [coverImage, setCoverImage] = useState("");
//   const [songUrl, setSongUrl] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(false);
//   const [errorMsg, setErrorMsg] = useState("");

//   const { user, token } = useSelector((state) => state.user);
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const saveSong = async () => {
//       setLoading(true);
//       setError(false);
//       try {
//         await client.post("songs/create",{
//             title,
//             coverImage,
//             songUrl,
//           },{
//             headers: {
//               Authorization: `Bearer ${token}`,
//               "Content-Type": "application/json",
//             },}
//         ).then((res)=>{
//           console.log("creted successfully", res.data)
//         })
//         setLoading(false);
//         setTitle("");

//         setCoverImage("");
//         setSongUrl("");

//        navigate(-1);

//       } catch (error) {
//         setErrorMsg(error.message);
//         setError(true);
//         setLoading(false);
//       }
//     };

//     saveSong();
//   };

//   useEffect(() => {
// //    handleSubmit();
//   }, []);

//   return (
//     <>
//       <h1>Song Upload</h1>

//       {error && errorMsg && <h3>{errorMsg}</h3>}

//       <h2>Song title</h2>
//       <input
//         value={title}
//         type="text"
//         onChange={(e) => {
//           setTitle(e.target.value);
//         }}
//       />

//       <h2>Song coverImage</h2>
//       <input
//         value={coverImage}
//         type="text"
//         onChange={(e) => {
//           setCoverImage(e.target.value);
//         }}
//       />

//       <h2>Song Url</h2>
//       <input
//         value={songUrl}
//         type="text"
//         onChange={(e) => {
//           setSongUrl(e.target.value);
//         }}
//       />

//       <button onClick={handleSubmit}>upload song</button>
//       {loading && <p>loading...</p>}
//       <Outlet />
//     </>
//   );
// }


















// // import { Box, Button, Input, VStack, Heading, Text } from "@chakra-ui/react";
// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link,Outlet,useNavigate } from "react-router-dom";
// import { client } from "../../api/index";
// // import ArtisteSong from "../../components/ArtisteSong";
// // import { playTrack,setTrackList } from "../../redux/slices/playerSlice";
// // import { AiOutlineLoading } from "react-icons/ai";
// // import { MusicPlayer } from "../../components/MusicPlayer";

// export default function SongUpload(){

//     const [title,setTitle] = useState("")
//     const [coverImage,setCoverImage] = useState("")
//     const [songUrl,setSongUrl] = useState("");
//     const [loading,setLoading] = useState(false);
//     const [error,setError] = useState(false);
//     const [errorMsg,setErrorMsg] = useState("");

//     const {user,token} = useSelector((state)=>state.user)
//     const navigate = useNavigate();

//     console.log("SongUpload");

//     const Submithandle = (e) => {
//         e.preventDefault();
      
//         const Save = async () => {
//           setLoading(true);
//           setError(false);
//           await client
//             .post(
//               "songs/create",
//               {
//                 title,
//                 coverImage,
//                 songUrl,
//               // user._id
//               },
//               {headers: {
//                   Authorization: `Bearer ${token}`,
//                   "Content-Type": "application/json",
//                 },}
//             )
//             .then((res) => {
//               console.log("task done successfully", res.data);
//               setLoading(false);
              
//               setTitle("");
//               setCoverImage("");
//               setSongUrl("");

//               navigate(-1);
//             })
//             .catch((e) => {
//               setErrorMsg(e)
//               setError(true);
//               setLoading(false);
//             });
//         };
      
//         Save();
//       };
//       useEffect(()=>{
//         Submithandle();
//       },[])

//     return (
//       <>
//       <h1>Song Upload</h1>

//       <h3>{error && errorMsg ? errorMsg : '' }</h3>

//       <h2>Song tile</h2>
//       <input
//       value={title}
//       type="text"
//       onChange={(e) => {
//       setTitle(e.target.value);
//       }}/>

//       <h2>Song coverImage</h2>
//       <input
//       value={coverImage}
//       type="text"
//       onChange={(e) => {
//       setCoverImage(e.target.value);
//       }}/>
      
//       <h2>Song Url</h2>
//       <input
//       value={songUrl}
//       type="text"
//       onChange={(e) => {
//       setSongUrl(e.target.value);
//       }}/>

//       <button onClick={Submithandle}>upload song</button>
//       {loading && <p>loading...</p>}
//       <Outlet/>
//     </>
//     );
// }













// // import { Box, Button, Input, VStack, Heading, Text } from "@chakra-ui/react";
// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link,Outlet,useNavigate } from "react-router-dom";
// import { client } from "../../api/index";
// // import ArtisteSong from "../../components/ArtisteSong";
// // import { playTrack,setTrackList } from "../../redux/slices/playerSlice";
// // import { AiOutlineLoading } from "react-icons/ai";
// // import { MusicPlayer } from "../../components/MusicPlayer";

// export default function SongUpload(){

//     const [title,setTitle] = useState("")
//     const [coverImage,setCoverImage] = useState("")
//     const [songUrl,setSongUrl] = useState("");
//     const [loading,setLoading] = useState(false);
//     const [error,setError] = useState(false);
//     const [errorMsg,setErrorMsg] = useState("");

//     const {user,token} = useSelector((state)=>state.user)
//     const navigate = useNavigate();

//     console.log("SongUpload");

//     const Submithandle = (e) => {
//         e.preventDefault();
      
//         const Save = async () => {
//           setLoading(true);
//           setError(false);
//           await client
//             .post(
//               "songs/create",
//               {
//                 title,
//                 coverImage,
//                 songUrl,
//               // user._id
//               },
//               {headers: {
//                   Authorization: `Bearer ${token}`,
//                   "Content-Type": "application/json",
//                 },}
//             )
//             .then((res) => {
//               console.log("task done successfully", res.data);
//               setLoading(false);
              
//               setTitle("");
//               setCoverImage("");
//               setSongUrl("");

//               navigate(-1);
//             })
//             .catch((e) => {
//               setErrorMsg(e)
//               setError(true);
//               setLoading(false);
//             });
//         };
      
//         Save();
//       };
//       useEffect(()=>{
//         Submithandle();
//       },[])

//     return (
//       <>
//       <h1>Song Upload</h1>

//       <h3>{error && errorMsg ? errorMsg : '' }</h3>

//       <h2>Song tile</h2>
//       <input
//       value={title}
//       type="text"
//       onChange={(e) => {
//       setTitle(e.target.value);
//       }}/>

//       <h2>Song coverImage</h2>
//       <input
//       value={coverImage}
//       type="text"
//       onChange={(e) => {
//       setCoverImage(e.target.value);
//       }}/>
      
//       <h2>Song Url</h2>
//       <input
//       value={songUrl}
//       type="text"
//       onChange={(e) => {
//       setSongUrl(e.target.value);
//       }}/>

//       <button onClick={Submithandle}>upload song</button>
//       {loading && <p>loading...</p>}
//       <Outlet/>
//     </>
//     );
// }












// import { Box, Button, Input, VStack, Heading, Text } from "@chakra-ui/react";
// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link,Outlet,useNavigate } from "react-router-dom";
// import { client } from "../api";
// import ArtisteSong from "../components/ArtisteSong";
// import { playTrack, setTrackList } from "../redux/slices/playerSlice";
// import { AiOutlineLoading } from "react-icons/ai";
// import { MusicPlayer } from "../components/MusicPlayer";

// export default function SongUpload(){

//     const [title,setTitle] = useState("")
//     const [coverImage,setCoverImage] = useState("")
//     const [songUrl,setSongUrl] = useState("");
//     const [loading,setLoading] = useState(false);
//     const [error,setError] = useState(false);

//     const {user,token} = useSelector((state)=>state.user)
//     const navigate = useNavigate();

//     const Submithandle = (e) => {
//         e.preventDefault();
      
//         const Save = async () => {
//           setLoading(true);
//           setError(false);
//           await client
//             .post(
//               "songs/create",
//               {
//                 title,
//                 coverImage,
//                 songUrl,
//               // user._id
//               },
//               {
//                 headers: {
//                   Authorization: `Bearer ${token}`,
//                   "Content-Type": "application/json",
//                 },
//               }
//             )
//             .then((res) => {
//               console.log("task done successfully", res.data);
//               setLoading(false);
//               setTitle("");
//               setCoverImage("");
//               setSongUrl("");
//               navigate(-1);
//             })
//             .catch((e) => {
//               setError(true);
//               setLoading(false);
//             });
//         };
      
//         Save();
//       };
//       useEffect(()=>{
//         Submithandle();
//       },[])

//     return (
//     <VStack spacing={4}>
//         <Box>
//         Song Title
//         <Input
//             value={title}
//             type="text"
//             onChange={(e) => {
//             setTitle(e.target.value);
//             }}
//         />
//         Song coverImage
//         <Input
//             value={coverImage}
//             type="text"
//             onChange={(e) => {
//             setCoverImage(e.target.value);
//             }}
//         />
//         Song songUrl
//         <Input
//             value={songUrl}
//             type="text"
//             onChange={(e) => {
//             setSongUrl(e.target.value);
//             }}
//         />
//         <Button onClick={Submithandle}>upload song</Button>
//         {loading && <p>loading...</p>}
//         </Box>
//         <Outlet/>
//     </VStack>
//     );
// }