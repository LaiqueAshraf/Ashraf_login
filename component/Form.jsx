import style from "../app/portfolio/style.module.css";

export default function Form() {

  return (

    <div className={style["col-md-6"]}>

      <div className={style.form}>

        <form>

          <div className={style.form}>

            <div className={style["form-group"]}>

              <input
                type="text"
                className={style.formcontrol}
                placeholder="Your Name"
              />

            </div>

            <div className={style["form-group"]}>

              <input
                type="email"
                className={style.formcontrol}
                placeholder="Your Email"
              />

            </div>

          </div>

          <div className={style["form-group"]}>

            <input
              type="text"
              className={style.formcontrol}
              placeholder="Subject"
            />

          </div>

          <div className={style["form-group"]}>

            <textarea
              className={style.formcontrol}
              rows={5}
              placeholder="Message"
            />

          </div>

          <button
            className={style.btn}
            type="submit"
          >
            Send Message
          </button>

        </form>

      </div>

    </div>
  );
}