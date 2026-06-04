"use client";

import style from "./style.module.css";
import Image from "next/image";
import Sidebar from "../../component/sidebar";
import Navbar from "../../component/Navbar";

import { useSearchParams } from "next/navigation";
export default function Portfolio() {
  const searchParams = useSearchParams();
  const userData = searchParams.get("user");
  const user = JSON.parse(decodeURIComponent(userData));
  return (
    <div className={style.wrapper}>

      <Sidebar />

      <div className={style.content}>
        <Navbar />

       
        <div className={style.about} id="about">

          <div className={style["content-inner"]}>

            <div className={style["content-header"]}>
              <h2>About Me</h2>
            </div>

            <div className={style["row"]}>

              <div className={style["col-md-6"]}>
                <Image
                  src="/portfolio-1.jpg"
                  alt="About Image"
                  width={400}
                  height={400} />
              </div>

              <div className={style["col-md-6"]}>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Sed eu suscipit orci.
                </p>

                <btn className={style.btn} href="#">
                  Hire Me
                </btn>
              </div>
            </div>

            {/* Skills */}
            <div className={style.row}>

              <div className={style["col-md-6"]}>
                <div className={style.skills}>

                  <div className={style["skill-name"]}>
                    <p>Design</p>
                    <p>85%</p>
                  </div>

                  <div className={style.progress}>
                    <div
                      className={style["progress-bar"]}
                      role="progressbar"
                    ></div>
                  </div>

                  <div className={style["skill-name"]}>
                    <p>SEO</p>
                    <p>95%</p>
                  </div>

                </div>
              </div>

              <div className={style["col-md-6"]}>
                <div className={style.skills}>

                  <div className={style["skill-name"]}>
                    <p>Development</p>
                    <p>90%</p>
                  </div>

                  <div className={style.progress}>
                    <div
                      className={style["progress-bar"]}
                      role="progressbar"
                    ></div>
                  </div>

                  <div className={style["skill-name"]}>
                    <p>Marketing</p>
                    <p>85%</p>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Education Section */}
        <div className={style.education} id="education">

          <div className={style["content-inner"]}>

            <div className={style["content-header"]}>
              <h2>Education</h2>
            </div>

            <div className={style.row}>

              <div className={style["col-md-6"]}>
                <div className={style["edu-col"]}>
                  <span>01-Jan-2020 to 31-Dec-2050</span>
                  <h3>Master Degree</h3>
                </div>
              </div>

              <div className={style["col-md-6"]}>
                <div className={style["edu-col"]}>
                  <span>01-Jan-2020 to 31-Dec-2050</span>
                  <h3>Bachelor Degree</h3>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}