import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import Dashboard from './pages/Dashboard';

import AuthLayout from './pages/Profile/AuthLayout';
import Login from './pages/Profile/Login';
import Register from './pages/Profile/Register';
// import SongList from './pages/SongList';
import SongUpload from './pages/Profile/SongUpload';
import Profile from './pages/Profile/Profile';
import ArtistesPage from './pages/ArtistesPage';
import EditProfile from './pages/Profile/EditProfile';
import ArtistePage from './pages/Users/ArtistePage';
import PlaylistPage from './pages/PlaylistPage';
import CreatePlaylist from './pages/Profile/CreatePlaylist';
import PlaylistId from './pages/Users/PlaylistId';
import EditPlaylist from './pages/Profile/EditPlaylist';

// import Delete from './pages/Delete';
import './App.css';

export default function App() {
  return (
    <>
      <Routes>
        <Route index element={<HomePage />}/>

        <Route path='/dash' element={<Dashboard/>}/>

        <Route path="/auth" element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />}/>
        </Route>

        {/* myprofile */}
        <Route path="/profile" element={<Profile />}/>
        <Route path="/createsong" element={<SongUpload />}/>
        <Route path="/createplaylist" element={<CreatePlaylist/>}/>
        <Route path="/editplaylist/:id" element={<EditPlaylist/>}/>
        <Route path="/edit" element={<EditProfile />}/>

        {/* artistes */}
        <Route path='/artistes' element={<ArtistesPage />}/>
        <Route path='/artistes/:id' element={<ArtistePage />}/>
        
        {/* playlist */}
        <Route path='/playlist' element={<PlaylistPage/>}/>
        <Route path='/playlist/:id' element={<PlaylistId/>}/>

{/*

        <Route path='/artistes' element={<ArtistesPage />}>
          <Route path=':id' element={<ArtistePage />} />
        </Route>
        
        <Route path='/artistes/:id' element={<ArtistePage />}/>

        <Route path="/playlist" element={<Playlist/>}>
          <Route path="create" element={<CreatePlaylist/>} />
        </Route>
        
        <Route path="/song" element={<SongList />}>
          <Route path="upload" element={<SongUpload />} />
        </Route>

        <Route path='/delete' element={<Delete/>}/> */}

      </Routes>
    </>
  );
}















// import {Routes,Route} from 'react-router-dom'
// import AuthLayout from './pages/AuthLayout'
// import Login from './pages/Login'
// import HomePage from './pages/HomePage'
// import Register from './pages/Register'
// import SongList from './pages/SongList'
// import SongUpload from './pages/SongUpload'
// import Profile from './pages/Profile'
// import './App.css';
// import ArtistesPage from './pages/ArtistesPage'
// import ArtistePage from './pages/ArtistePage'

// export default function App() {
//   return (<>
//   <Routes>
//     <Route index element={<HomePage/>}/>
      
//       <Route path='/song' element={<SongList/>}>
//         {/* <Route path='upload' element={<SongUpload/>}/> */}
//       </Route>
      

//       <Route path='/profile' element={<Profile/>}>
//         <Route path='upload' element={<SongUpload/>}/>
//       </Route>

//       <Route path='/artistes' element={<ArtistesPage/>}>
//         <Route path='/:id' element={<ArtistePage/>}/>
//       </Route> 
//       <Route path='/auth' element={<AuthLayout/>}>
//         <Route path='login' element={<Login/>}/>
//         <Route path='register' element={<Register/>}/>
//       </Route>
//   </Routes>
//   </>);
// }