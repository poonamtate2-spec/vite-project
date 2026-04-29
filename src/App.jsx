
import styled from 'styled-components';

import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router-dom';

function Home() {
  return <h1 className='underline'>Home Page</h1>;
}

function Products() {
  return (
    <div>
      <h1 className='' >Products Page</h1>
      <nav style={{ marginBottom: '20px' }}>
        <Link to="/products/car">Cars</Link> |{" "}
        <Link to="/products/bike">Bikes</Link>
      </nav> 
      <Outlet /> 
    </div>
  );
}

function CarProducts() {
  return (
    <div>
      <h2>Cars</h2>
      <ul>
        <li>Audi</li>
        <li>BMW</li>
        <li>Volvo</li>
      </ul>
    </div>
  );
}

function BikeProducts() {
  return (
    <div>
      <h2>Bikes</h2>
      <ul>
        <li>Yamaha</li>
        <li>Suzuki</li>
        <li>Honda</li>
      </ul>
    </div>
  );
}

function Contact() {
  return <h1>Contact Page</h1>;
  <Button color="cyan">Save changes</Button>
}

const MyHeader = styled.h6`
  padding: 10px 20px;
  background-color: #007bff;
  color: white;
`;

export default  function App() {
  return (
    <>
      <MyHeader>Welcome!gg....</MyHeader>
        <nav>
        <Link to="/">Home</Link> |
        <Link to="/products">Products</Link> |
        <Link to="/contact">Contact</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />}>
          <Route path="car" element={<CarProducts />} />
          <Route path="bike" element={<BikeProducts />} />
        </Route>
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <hr>
</hr>
<div>
  <div className="bg-sky-50">1</div>
  <div className="bg-sky-100">2</div>
  <div className="bg-sky-200"></div>
  <div className="bg-sky-300"></div>
  <div className="bg-sky-400"></div>
  <div className="bg-sky-500"></div>
  <div className="bg-sky-600"></div>
  <div className="bg-sky-700"></div>
  <div className="bg-sky-800"></div>
  <div className="bg-sky-900"></div>
  <div className="bg-sky-950"></div>
</div>
    </>
  );
}


