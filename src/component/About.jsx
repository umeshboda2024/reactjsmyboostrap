import { BsGraphUpArrow } from "react-icons/bs";
import { IoPeopleOutline } from "react-icons/io5";
function About() {
  return (
    <div>
      <section id="about" className="mt-5 py-5 bg-white">
        <div
          className="container aos-init aos-animate"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div className="row align-items-stretch gy-5">
            <div
              className="col-6 aos-init aos-animate"
              data-aos="fade-right"
              data-aos-delay="200"
            >
              <div className="image-section ">
                <div className="primary-image flex-grow-1">
                  <img
                    src="https://bootstrapmade.com/content/demo/Landio/assets/img/about/about-14.webp"
                    alt="#"
                    className="img-fluid rounded shadow"
                  />
                </div>
                <div className="col-6 d-flex gap-1 mt-4">
                  <img
                    src="https://bootstrapmade.com/content/demo/Landio/assets/img/about/about-3.webp"
                    alt=""
                    className="img-fluid rounded shadow-sm"
                  />
                  <img
                    src="https://bootstrapmade.com/content/demo/Landio/assets/img/about/about-7.webp"
                    alt=""
                    className="img-fluid rounded shadow-sm"
                  />
                </div>
              </div>
            </div>
            <div className="col-6 d-flex flex-column justify-content-start text-start">
              <div className="mb-3">
                <span className="badge bg-primary text- px-3 py-2 shadow-sm rounded fs-5">
                  Who We Are
                </span>
                <h2 className="fw-bold mb-3 mt-4">
                  {" "}
                  Building tomorrow's solutions with proven expertise and
                  innovation
                </h2>
                <p className="text-muted fs-6 mb-4 mt-4">
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                  accusantium doloremque laudantium, totam rem aperiam eaque
                  ipsa quae ab illo inventore veritatis et quasi architecto
                  beatae vitae dicta sunt.
                </p>
              </div>
              <div className="d-flex  gap-3 mt-4">
                <div
                  className="p-3 bg-primary rounded border shadow-sm d-flex align-items-center justify-content-center"
                  style={{ width: "60px", height: "60px", lineHeight: "" }}
                >
                  <BsGraphUpArrow  color="white"/>
                </div>
                <div >
                  <h4 className="fw-bold mb-3">Strategic Growth</h4>
                  <p className="text-muted mb-0">
                    Excepteur sint occaecat cupidatat non proident sunt in culpa
                    qui officia deserunt mollit anim id est laborum.
                  </p>
                </div>
              </div>
              <div className="d-flex gap-3 mt-4">
                <div
                  className="p-3 bg-primary rounded border shadow-sm d-flex align-items-center justify-content-center"
                  style={{ width: "60px", height: "60px" }}
                >
                  <IoPeopleOutline size={30} color="white" />
                </div>
                <div>
                  <h4 className="fw-bold">Expert Team</h4>
                  <p className="text-muted mb-0">
                    Ut enim ad minim veniam quis nostrud exercitation ullamco
                    laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                </div>
              </div>
              <div className="d-flex gap-3 mt-5">
                <span className="badge bg-primary  py-3 shadow-sm rounded fs-5">
                  Learn more about us
                </span>
                <p className="">
                  call us directly <br />
                <span  className="fw-bold">+1 (555) 234-5678 </span>
                </p>
              </div>
            </div>
          </div>
          <div className="d-flex  gap-5 mt-5 justify-content-start align-item-center p-3 bg-light rounded border shadow-sm">
            <div className="px-5 py-4">
              <h1 className="text-primary">480+</h1>
              <p>Successful Projects</p>
            </div>
            <div className="px-5 py-4">
              <h1  className="text-primary">99.8%</h1>
              <p>Customer Satisfaction</p>
            </div>
            <div className="px-5 py-4">
              <h1  className="text-primary">65+</h1>
              <p>Team Members</p>
            </div>
            <div className="px-5 py-4">
              <h1  className="text-primary">24/7</h1>
              <p>Customer Support</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


export default About;
