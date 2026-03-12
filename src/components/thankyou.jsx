import { Link } from "react-router-dom";

function Thankyou() {
  return (
    <div> 
      <h1>Thank you for sharing your thoughts!</h1>
      
      
      <Link to="/journal">
        <button type="button">Want to write another entry?</button> 
      </Link> 
    </div>
  );
}

export default Thankyou;