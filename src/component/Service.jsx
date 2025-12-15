
import React from "react";
import { HiCheckCircle } from "react-icons/hi";
import { FaRocket } from "react-icons/fa";
import { Button } from "react-bootstrap";


function Service() {
  return (
    <div >
        <div className="text-center">
             <h2 className="services-title" >Services</h2>
             <p  className="mx-auto mt-3 fs-5 text-muted"
            style={{ maxWidth: "1000px", lineHeight: "1.6" }}>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem aperiam</p>
        </div>
        <div>
          <div className="container">
            <div className="col-6 p-3 bg-light rounded border shadow-sm text-center "
              >
                <div className="fs-1 bg-primary text-white rounded d-inline-flex align-items-center justify-content-center mb-3" style={{ width: "70px", height: "70px" }} >
                  <FaRocket color="white"  />
                </div>
              <h2>Automated Workflows</h2>
              <p className="mx-auto mt-3 text-muted"
            style={{ maxWidth: "400px", lineHeight: "1.6" }}>Streamline your business processes with intelligent automation that saves time and reduces human error. Perfect for scaling teams.</p>
            <div class="highlight-item mt-5">
                   <HiCheckCircle color="blue "  />
                    <span>24/7 Processing</span>
                  </div>
            <div class="highlight-item mt-2">
                    <HiCheckCircle color="blue" />
                    <span>Smart Analytics</span>
                  </div>
            <div class="highlight-item mt-2">
                    <HiCheckCircle color="blue "/>
                    <span>Easy Integration</span>
                  </div>
            <div className="mt-5">
                 <Button variant="primary" size="lg" className="me-3 shadow-sm">
            Get Started Free
          </Button>
            </div>            
            </div>
          </div>
        </div>
    </div>
  );
}

export default Service;