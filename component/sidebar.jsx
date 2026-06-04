"use client";

import style from "../app/portfolio/style.module.css";
import { useSearchParams } from "next/navigation";
import Image from "next/image";

export default function Sidebar() {

  const searchParams = useSearchParams();
  const userData = searchParams.get("user");

  if (!userData) {
    return <h1>No User Data Found</h1>;
  }

  const user = JSON.parse(
    decodeURIComponent(userData)
  );

  console.log(user);
console.log(user.photo);
  return (
    <div className={style.sidebar}>

      <div className={style["sidebar-header"]}>
        <Image
          src={user.photo}
          alt={user.name}
          width={250}
          height={250}
        />
      </div>

      <div className={style["sidebar-content"]}>
        <h2>Name : {user.name}</h2>
        <p>Skill : {user.skill}</p>
      </div>
      <div className={style["sidebar-content"]}>
      <a href="shop.js">Shop Page</a>
      </div>

    </div>
  );
}