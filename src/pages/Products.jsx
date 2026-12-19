import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

export default function Products() {
  return (
    <>
      <Header />
      <main className="container py-4">
        <h1 className="display-2">Products</h1>

        {/* Card 1 */}
        <div className="card mb-3">
          <div className="row g-0">
            <div className="col-md-4">
              <img
                src="https://placehold.co/300x300"
                className="img-fluid rounded-start"
                alt="Img300x300"
              />
            </div>

            <div className="col-md-8">
              <div className="card-body">
                <h5 className="card-title">Product 1</h5>

                <p className="card-text">
                  This is a wider card with supporting text below as a natural
                  lead-in to additional content. Lorem ipsum, dolor sit amet
                  consectetur adipisicing elit. Repellat quos non dolor.
                </p>

                <p className="card-text">
                  <small className="text-body-secondary">Price: $99.99</small>
                </p>
                <Link to="/product/1" className="btn btn-primary">
                  View Product
                </Link>
              </div>
            </div>
          </div>
        </div>
        {/* Card 2 */}
        <div className="card mb-3">
          <div className="row g-0">
            <div className="col-md-4">
              <img
                src="https://placehold.co/300x300"
                className="img-fluid rounded-start"
                alt="Img300x300"
              />
            </div>

            <div className="col-md-8">
              <div className="card-body">
                <h5 className="card-title">Product 2</h5>

                <p className="card-text">
                  This is a wider card with supporting text below as a natural
                  lead-in to additional content. Lorem ipsum, dolor sit amet
                  consectetur adipisicing elit. Repellat quos non dolor.
                </p>

                <p className="card-text">
                  <small className="text-body-secondary">Price: $129.99</small>
                </p>
                <Link to="/product/2" className="btn btn-primary">
                  View Product{" "}
                </Link>
              </div>
            </div>
          </div>
        </div>
        {/* Card 3 */}
        <div className="card mb-3">
          <div className="row g-0">
            <div className="col-md-4">
              <img
                src="https://placehold.co/300x300"
                className="img-fluid rounded-start"
                alt="Img300x300"
              />
            </div>

            <div className="col-md-8">
              <div className="card-body">
                <h5 className="card-title">Product 3</h5>

                <p className="card-text">
                  This is a wider card with supporting text below as a natural
                  lead-in to additional content. Lorem ipsum, dolor sit amet
                  consectetur adipisicing elit. Repellat quos non dolor.
                </p>

                <p className="card-text">
                  <small className="text-body-secondary">Price: $79.99</small>
                </p>
                <Link to="/product/3" className="btn btn-primary">
                  View Product{" "}
                </Link>
              </div>
            </div>
          </div>
        </div>
        {/* Card 4 */}
        <div className="card mb-3">
          <div className="row g-0">
            <div className="col-md-4">
              <img
                src="https://placehold.co/300x300"
                className="img-fluid rounded-start"
                alt="Img300x300"
              />
            </div>

            <div className="col-md-8">
              <div className="card-body">
                <h5 className="card-title">Product 4</h5>

                <p className="card-text">
                  This is a wider card with supporting text below as a natural
                  lead-in to additional content. Lorem ipsum, dolor sit amet
                  consectetur adipisicing elit. Repellat quos non dolor.
                </p>

                <p className="card-text">
                  <small className="text-body-secondary">Price: $49.99</small>
                </p>
                <Link to="/product/4" className="btn btn-primary">
                  View Product{" "}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
