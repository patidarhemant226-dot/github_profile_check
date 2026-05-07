// import React, { useState } from "react";
// import axios from "axios";
// import { useFormik } from "formik";

// function Basic2() {
//       const [userData, setUserData] = useState(null);
//       const [error, setError] = useState("");

//   const formik = useFormik({
//     initialValues: {
//       username: "",
//       password: "",
//     },
//               onSubmit: async (values) => {
//                 try {
//                   setError("");
//          const res = await axios.get(`https://api.github.com/users/${values.username}`);
//              setUserData(res.data);
//             }
//             catch (err) {
//                 setUserData(null);
//                 setError("User not found");
//           }
//       },
//   });

//   return (
//        <div>
//             <form onSubmit={formik.handleSubmit}>
//                  <input
//                   type="text"
//                     name="username"
//                    placeholder="username"
//                   value={formik.values.username}
//                     onChange={formik.handleChange}
//                 />

//         <input
//               type="password"
//                    name="password"
//                    placeholder="password"
//                    value={formik.values.password}
//                   onChange={formik.handleChange}
//         />

//         <button type="submit">Search</button>
//       </form>

//       {error && <p>{error}</p>}

//       {userData && (
//         <div>
//           <img src={userData.avatar_url} alt="avatar" width="150" />
//           <h3>{userData.name}</h3>
//           <p>Login: {userData.login}</p>
//           <p>Bio: {userData.bio}</p>
//           <p>Followers: {userData.followers}</p>
//           <p>Following: {userData.following}</p>
//           <p>Public Repos: {userData.public_repos}</p>
//           <p>
//             Profile: <a href={userData.html_url} target="_blank" rel="noreferrer">{userData.html_url}</a>
//                </p>
//                 </div>
//       )}
//          </div>
//   );
// }

// export default Basic2;