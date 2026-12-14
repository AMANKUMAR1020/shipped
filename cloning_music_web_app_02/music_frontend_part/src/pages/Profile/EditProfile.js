import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { client } from '../../api';
import { setUser } from '../../redux/slices/userSlice';
import { AiOutlineLoading } from "react-icons/ai";
import { Outlet, useNavigate } from 'react-router-dom';
import MyNavbar from '../MyNavbar';
import Footer from '../Footer';
import { storage } from '../../firebase';
import { ref, getDownloadURL, uploadBytesResumable, deleteObject } from 'firebase/storage';


function EditProfile() {
  const { user, token } = useSelector((state) => state.user);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [updatedName, setUpdatedName] = useState(user.name);
  const [updatedImage, setUpdatedImage] = useState("");
  const [progresspercentimg, setProgresspercentimg] = useState(0);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validateFields = () => {
      if (!updatedName) {
        setError("All fields are required!");
        return false;
      } else {
        setError(null);
        return true;
      }
    };

    validateFields();

    try {
      setLoading(true);
      setError('');

      if (updatedImage === ""){
        setUpdatedImage(user.image);
      }

      const res = await client.put('users/myprofile',{
          updatedName,
          updatedImage,
        },{
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type":"application/json"},
          });

      console.log(res.data);
      dispatch(setUser(res.data));

      setSuccessMsg(' :) Update is successfull')

    } catch (e) {
      console.log(e);
      setError(e);
    }
    setLoading(false);
  };

  const handleSubmitImg = (e) => {
    e.preventDefault();
    console.log("handleSubmitImg")

    const file = e.target.files[0];
    console.log(file)
    
    if (!file) return;
    const storageRef = ref(storage, `avtar/${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
        setProgresspercentimg(progress);
      },
      (error) => {
        alert(error);
        setError(error)
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
          setUpdatedImage(downloadURL);
          console.log(downloadURL);
        });
      }
    );
  };

  if(loading){
    return <AiOutlineLoading className="AiOutlineLoading" size={36}/>
  //   <ClipLoader
  //   color='yellow'
  //   loading={loading}
  // cssOverride={{
  // display: "block",
  // margin: "0 auto",
  // borderColor: "yellow",
  // }}
  //   size={100}
  //   aria-label="Loading Spinner"
  //   data-testid="loader"/>
  }


  return (
    <>
    <MyNavbar/>
      <h1 className='headline1'>EditProfile</h1>
      <h3 className='headline2'>{user.username}</h3>
  
      <div className='Container'>
        <p className='headline3'>Artiste Name</p>
        <input
          className="input"
          type="text"
          value={updatedName}
          onChange={(e) => setUpdatedName(e.target.value)}
        />
      </div>
  
      <img
        src={user.image}
        alt={user.username}
        width="150px"
        height="150px"
        style={{ borderRadius: '50%' }}
      />
  
      <div className='Container'>
        <p className='headline3'>Change Image</p>
        {error && <p className='error'>{error.message}</p>}
        {successMsg && <p className='success'>{successMsg}</p>}

        <input
          type="file"
          accept="image/png, image/jpeg"
          onChange={handleSubmitImg}
          style={{ backgroundColor: 'lightgray', padding: '10px', borderRadius: '5px', marginBottom: '10px', width: '100%' }}
        />
        {
        updatedImage ? 
        <img src={updatedImage} alt={updatedImage} height={80} weight={80} />
        :  
        <div className="innerbar" style={{ width: `${progresspercentimg}%` }}>{progresspercentimg}%</div>
        }

      </div>
      <button className="btn-type2" onClick={handleSubmit}>Update</button>
      <button className="btn-type2" onClick={()=>{navigate(-1)}}>Back</button>
  
      {loading && <p><AiOutlineLoading className="AiOutlineLoading" size={36}/></p>}
      {/* {loading ? <p><AiOutlineLoading className="AiOutlineLoading" size={36}/></p> : <p></p>} */}

    <Outlet/>
    <Footer/>
    </>
  );
  
}

export default EditProfile;
















// import React, { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { client } from '../../api';
// import { setUser } from '../../redux/slices/userSlice';
// import { AiOutlineLoading } from "react-icons/ai";
// import { Outlet } from 'react-router-dom';
// import MyNavbar from '../MyNavbar';
// import Footer from '../Footer';
// import { storage } from '../../firebase';
// import { ref, getDownloadURL, uploadBytesResumable, deleteObject } from 'firebase/storage';


// function EditProfile() {
//   const { user, token } = useSelector((state) => state.user);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [updatedName, setUpdatedName] = useState(user.name);
//   const [updatedImage, setUpdatedImage] = useState("");
//   const [progresspercentimg, setProgresspercentimg] = useState(0);

//   const dispatch = useDispatch();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setLoading(true);
//       setError('');

//       const res = await client.put(
//         'users/myprofile',
//         {
//           updatedName,
//           updatedImage,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type":"application/json"
//           },
//         }
//       );

//       console.log(res.data);
//       dispatch(setUser(res.data));
//     } catch (e) {
//       console.log(e);
//       setError(e);
//     }
//     setLoading(false);
//   };

//   // useEffect(()=>{
    
//   // },[dispatch])

//   const handleSubmitImg = (e) => {
//     e.preventDefault();
//     console.log("handleSubmitImg")

//     const file = e.target.files[0];
//     console.log(file)
    
//     if (!file) return;
//     const storageRef = ref(storage, `avtar/${file.name}`);
//     const uploadTask = uploadBytesResumable(storageRef, file);

//     uploadTask.on(
//       'state_changed',
//       (snapshot) => {
//         const progress = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
//         setProgresspercentimg(progress);
//       },
//       (error) => {
//         alert(error);
//         setError(error)
//       },
//       () => {
//         getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
//           setUpdatedImage(downloadURL);
//           console.log(downloadURL);
//         });
//       }
//     );
//   };

//   if(loading){
//     return <AiOutlineLoading className="AiOutlineLoading" size={36}/>
//   }

//   return (
//     <>
//     <MyNavbar/>
//       <h1 className='headline1'>EditProfile</h1>
//       <h3 className='headline2'>{user.username}</h3>
  
//       <div className='Container'>
//         <p className='headline3'>Artiste Name</p>
//         <input
//           className="input"
//           type="text"
//           value={updatedName}
//           onChange={(e) => setUpdatedName(e.target.value)}
//         />
//       </div>
  
//       <img
//         src={user.image}
//         alt={user.username}
//         width="150px"
//         height="150px"
//         style={{ borderRadius: '50%' }}
//       />
  
//       <div className='Container'>
//         <p className='headline3'>Change Image</p>
//         {/* <input
//           type="text"
//           className="input"
//           value={updatedImage}
//           onChange={(e) => setUpdatedImage(e.target.value)}
//         /> */}
//         <input
//           type="file"
//           accept="image/png, image/jpeg"
//           onChange={handleSubmitImg}
//           style={{ backgroundColor: 'lightgray', padding: '10px', borderRadius: '5px', marginBottom: '10px', width: '100%' }}
//         />
//         {!updatedImage && (<div className="innerbar" style={{ width: `${progresspercentimg}%` }}>{progresspercentimg}%</div>)}
//         {updatedImage && <img src={updatedImage} alt="image" height={70} weight={80} />}

//       </div>
//       <button className="btn-type2" onClick={handleSubmit}>Update</button>
  
      
//       {loading ? <p><AiOutlineLoading className="AiOutlineLoading" size={36}/></p> : <p></p>}
//       {error && <p>{error}</p>}

//     <Outlet/>
//     <Footer/>
//     </>
//   );
  
// }

// export default EditProfile;
















// import React, { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { client } from '../../api';
// import { setUser } from '../../redux/slices/userSlice';
// import { AiOutlineLoading } from "react-icons/ai";


// function EditProfile() {
//   const { user, token } = useSelector((state) => state.user);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [updatedName, setUpdatedName] = useState(user.name);
//   const [updatedImage, setUpdatedImage] = useState(user.image);
//   const dispatch = useDispatch();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setLoading(true);
//       setError('');

//       const res = await client.put(
//         'users/myprofile',
//         {
//           updatedName,
//           updatedImage,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type":"application/json"
//           },
//         }
//       );

//       console.log(res.data);
//       dispatch(setUser(res.data));
//     } catch (e) {
//       console.log(e);
//       setError(e);
//     }
//     setLoading(false);
//   };

//   // useEffect(()=>{
    
//   // },[dispatch])

//   if(loading){
//     return 
//   }

//   return (
//     <>
//       <h1 className='headline1'>EditProfile</h1>
//       <h3 className='headline2'>{user.username}</h3>
  
//       <div className='Container'>
//         <p className='headline3'>Artiste Name</p>
//         <input
//           className="input"
//           type="text"
//           value={updatedName}
//           onChange={(e) => setUpdatedName(e.target.value)}
//         />
//       </div>
  
//       <img
//         src={user.image}
//         alt={user.username}
//         width="150px"
//         height="150px"
//         style={{ borderRadius: '50%' }}
//       />
  
//       <div className='Container'>
//         <p className='headline3'>Change Image</p>
//         <input
//           type="text"
//           className="input"
//           value={updatedImage}
//           onChange={(e) => setUpdatedImage(e.target.value)}
//         />
//       </div>
  
//       <button className="btn-type4" onClick={handleSubmit}>Update</button>
      
//       {loading ? <p><AiOutlineLoading className="AiOutlineLoading" size={36}/></p> : <p></p>}
//       {error && <p>{error}</p>}
//     </>
//   );
  
// }

// export default EditProfile;

















// import React, { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { client } from '../../api';
// import { setUser } from '../../redux/slices/userSlice';


// function EditProfile() {
//   const { user, token } = useSelector((state) => state.user);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [updatedName, setUpdatedName] = useState(user.name);
//   const [updatedImage, setUpdatedImage] = useState(user.image);
//   const dispatch = useDispatch();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setLoading(true);
//       setError('');

//       const res = await client.put(
//         'users/myprofile',
//         {
//           updatedName,
//           updatedImage,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type":"application/json"
//           },
//         }
//       );

//       console.log(res.data);
//       dispatch(setUser(res.data));
//     } catch (e) {
//       console.log(e);
//       setError(e);
//     }
//     setLoading(false);
//   };

//   // useEffect(()=>{
    
//   // },[dispatch])

//   return (
//     <>
//       <h1 style={{ color: 'blue' }}>EditProfile</h1>
//       <h3>{user.username}</h3>
  
//       <div>
//         <p>Artiste Name</p>
//         <input
//           type="text"
//           value={updatedName}
//           onChange={(e) => setUpdatedName(e.target.value)}
//           style={{ backgroundColor: 'lightgray', padding: '5px' }}
//         />
//       </div>
  
//       <img
//         src={user.image}
//         alt={user.username}
//         width="150px"
//         height="150px"
//         style={{ borderRadius: '50%' }}
//       />
  
//       <div>
//         <p>Change Image</p>
//         <input
//           type="text"
//           value={updatedImage}
//           onChange={(e) => setUpdatedImage(e.target.value)}
//           style={{ backgroundColor: 'lightgray', padding: '5px' }}
//         />
//       </div>
  
//       <button
//         onClick={handleSubmit}
//         style={{ backgroundColor: 'blue', color: 'white', padding: '10px' }}
//       >
//         Submit
//       </button>
//       {loading ? <p>Loading...</p> : <p></p>}
//       {error && <p>{error}</p>}
//     </>
//   );
  
// }

// export default EditProfile;
