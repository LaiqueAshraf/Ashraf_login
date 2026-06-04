"use client";
import style from "./style.module.css";
import { useState } from "react";
import { useRouter } from "next/navigation";
import photo from "../public/review-3.jpg"


export default function Home() {

  const router = useRouter();

  const [usersName, setUsersName] = useState("");
  const [usersPas, setUsersPas] = useState("");

  const user = [{
    name: "Laique",
    password: "12345",
    skill: "js",
    photo : "/profile_images/ashraf.png"
  },
  {
    name: "Sameer",
    password: "12345",
    skill: "js",
    photo: "/sameer.png"
  },
  {
    name: "Nadeem",
    password: "12345",
    skill: "js",
    photo: "/nadeem.png"
  }];

  function userInfo() {

   const validUser = user.find(
    (u) =>
      u.name === usersName &&
      u.password === usersPas
  );

  // if (validUser) {
  //     // router.push(`/portfolio?username=${usersName}`);
  //     router.push(`/portfolio?username=${usersName}&skill=js`);
  if (validUser) {const userData = encodeURIComponent(JSON.stringify(validUser));
          router.push(`/portfolio?user=${userData}`);}

   else {
      alert("Wrong username or password");
    }
  }
  return (

    <div className={style.container}>

      <div className={style.leftsection}>
        <div className={style.content}>
          <h1>Welcome to the world of Fakebooks</h1>
          <h4>users: Laique , Sameer , Nadeem, pass : 12345</h4>
        </div>
      </div>
      

      <div className={style.rightsection}>
        <div className={style.loginbox}>

          <h2>Login to Fakebooks</h2>

          <input
            placeholder="Enter name"
            type="text"
            onChange={(e) => setUsersName(e.target.value)}
          />

          <input
            placeholder="Enter password"
            type="password"
            onChange={(e) => setUsersPas(e.target.value)}
          />

          <button onClick={userInfo}>
            Submit
          </button>

        </div>
      </div>  
    </div>
  );
}
