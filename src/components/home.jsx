import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  function openJournal(){
    navigate("/journal");
  }

  return (
    <div>
      <h1>Hey! How's it going!</h1> 

      <button onClick={openJournal}> {/* ikkada i may use link kani , i used a function and called that functio it to button */}
        Wanna talk!
      </button>

    </div>
  );
}

export default Home;