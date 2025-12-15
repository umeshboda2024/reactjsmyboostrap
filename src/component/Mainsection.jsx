import Button from "react-bootstrap/Button";
import { FaStar } from "react-icons/fa";
import { FaTrophy } from "react-icons/fa";
import { IoPeopleOutline } from "react-icons/io5";
import { TbWorld } from "react-icons/tb";
function Mainsection() {
  return (
    <div>
      <section className="bg-light py-5 text-center mt-5">
        <span className="badge bg-light text-primary px-3 py-3 shadow-sm rounded-pill fs-5">
          <FaStar color="#FFD700" /> Award Winning Agency
        </span>
        <div className="mt-5  ">
          <h1
            className="fw-bold mx-auto"
            style={{ maxWidth: "500px", lineHeight: "1.4" }}
          >
            Transforming Ideas Into Digital Reality
          </h1>
          <p
            className="mx-auto mt-3 fs-5 text-muted"
            style={{ maxWidth: "700px", lineHeight: "1.6" }}
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation.
          </p>
        </div>
        <div className="mt-4">
          <Button variant="primary" size="lg" className="me-3 shadow-sm">
            Get Started Today
          </Button>
          <Button variant="outline-dark" size="lg" className="shadow-sm">
            View Our Work
          </Button>
        </div>
        <div className="d-flex justify-content-center mt-5 flex-wrap gap-4">
          <div className="p-4 bg-white rounded shadow-sm d-flex align-items-center gap-3 ">
            <div
              className="p-3 bg-light rounded border shadow-sm d-flex align-items-center justify-content-center"
              style={{ width: "60px", height: "60px" }}
            >
              <FaTrophy size={30} color="#FFD700" />
            </div>
            <div>
              <h3 className="fw-bold text-primary">85+</h3>
              <p className="mb-0">Awards Won</p>
            </div>
          </div>
          <div className="p-4 bg-white rounded shadow-sm d-flex align-items-center gap-3">
            <div
              className="p-3 bg-light rounded border shadow-sm d-flex align-items-center justify-content-center"
              style={{ width: "60px", height: "60px" }}
            >
              <IoPeopleOutline size={30} color="#28a745" />
            </div>
            <div>
              <h3 className="fw-bold text-success align-items-center gap-3">
                500+
              </h3>
              <p className="mb-0">Happy Clients</p>
            </div>
          </div>
          <div className="p-4 bg-white rounded shadow-sm d-flex align-items-center gap-3">
            <div
              className="p-3 bg-light rounded border shadow-sm d-flex align-items-center justify-content-center"
              style={{ width: "60px", height: "60px" }}
            >
              <TbWorld size={30} color="#dc3545" />
            </div>
            <div>
              <h3 className="fw-bold text-danger">25+</h3>
              <p className="mb-0">Countries</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Mainsection;
