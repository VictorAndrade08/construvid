import Link from "next/link";

export default function Features() {
  return (
    <>
      {/*Start Feature One*/}
      <section className="feauture-one">
        <div className="container">
          <div className="row">
            {/*Start Feature One Single*/}
            <div
              className="col-xl-4 col-lg-4 wow fadeInLeft"
              data-wow-delay="0ms"
              data-wow-duration="1500ms"
            >
              <div className="feauture-one__single">
                <div className="feauture-one__single-text">
                  <p>EXPLORA LA FUNCIÓN</p>
                  <h2>
                    <a href="#">Innovación en Vidrio</a>
                  </h2>
                </div>

                <div className="feauture-one__single-bottom">
                  <div className="btn-box">
                    <a href="#">
                      <span className="icon-plus"></span>
                    </a>
                  </div>

                  <div className="icon-box">
                    <span className="icon-solution"></span>
                  </div>
                </div>
              </div>
            </div>

            {/*Start Feature One Single*/}
            <div
              className="col-xl-4 col-lg-4 wow fadeInRight"
              data-wow-delay="100ms"
              data-wow-duration="1500ms"
            >
              <div className="feauture-one__single">
                <div className="feauture-one__single-text">
                  <p>EXPLORA LA FUNCIÓN</p>
                  <h2>
                    <a href="#">Ingeniería en Aluminio</a>
                  </h2>
                </div>

                <div className="feauture-one__single-bottom">
                  <div className="btn-box">
                    <a href="#">
                      <span className="icon-plus"></span>
                    </a>
                  </div>

                  <div className="icon-box">
                    <span className="icon-blueprint"></span>
                  </div>
                </div>
              </div>
            </div>

            {/*Start Feature One Single*/}
            <div
              className="col-xl-4 col-lg-4 wow fadeInLeft"
              data-wow-delay="200ms"
              data-wow-duration="1500ms"
            >
              <div className="feauture-one__single">
                <div className="feauture-one__single-text">
                  <p>EXPLORA LA FUNCIÓN</p>
                  <h2>
                    <a href="#">Espacios con Estilo</a>
                  </h2>
                </div>

                <div className="feauture-one__single-bottom">
                  <div className="btn-box">
                    <a href="#">
                      <span className="icon-plus"></span>
                    </a>
                  </div>

                  <div className="icon-box">
                    <span className="icon-office-building"></span>
                  </div>
                </div>
              </div>
            </div>
            {/*End Feature One Single*/}
          </div>
        </div>
      </section>
      {/*End Feature One*/}
    </>
  );
}
