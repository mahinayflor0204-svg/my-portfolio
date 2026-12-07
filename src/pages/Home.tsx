import { Link } from "react-router-dom";

function Home (){
  return (

    <main>
      <p>Welcome to my Portfolio</p>
      <h1>Flormarie R. Mahinay</h1>
      <h2>Information Technology Student</h2>

      <p>
        I am passionate about learning technology and discovering how websites
        and applications are created. I enjoy gaining new knowledge and
        challenging myself to become better in the field of IT.
      </p>

      <Link to = "/projects"> View my Recent Projects </Link>
    </main>
  );
}

export default Home;