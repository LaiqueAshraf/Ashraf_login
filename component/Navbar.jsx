import style from "../app/portfolio/style.module.css";
import { useSearchParams } from "next/navigation";

export default function Navbar() {
  const searchParams = useSearchParams();
  const userData = searchParams.get("user");
  if (!userData) {
    return <h1>No User Data Found</h1>;
  }

  const user = JSON.parse(
    decodeURIComponent(userData)
  );

  return (
     <div className={"header"} id={"header"}>
                    <div className={"content-inner"}>
                        <p>I'm</p>
                        <h1>{user.name}</h1>
                        <h2></h2>
                        <div className={"typed-text"}>Web Designer, Web Developer, Front End Developer, Apps Developer, Graphic Designer</div>
                    </div>
                </div>
)
}
