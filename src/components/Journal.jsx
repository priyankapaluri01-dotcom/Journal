import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link} from "react-router-dom";

function Journal() {

  const [text, setText] = useState("hghgh"); // text refers to the text people type , settext helps for updating info
  const navigate = useNavigate(); // teleport  , programmatic routing this works in a programmatic manner where we tell it where to go after any event happens 
  function saveJournal() {
    navigate("/thankyou"); //teleports to thank you page
  }

  return (
<div>

      <h1>Write your thoughts</h1>

      <textarea /*this is to play with user text thing */
        value={text} // here actually what user type gets stored 
        onChange={(e)=>setText(e.target.value)} //using a event listener inorder to make what has happeened to get stored 
        placeholder="Write your feelings!" // just like a note that user can type from here , it ghosts when user types 
      />

      <div className="actions">
    
 <Link to="/">
  <button type="button">Cancel</button> {/* so here i used link instead of navigate because user knows where he ends up when he clicks thus */}
</Link>


        <button onClick={() => navigate("/thankyou")}>  {/* I used navigate inside of link beacuse i want to save data before leaving so and also user doesnt know his destination that he ends in thank you page so used navigate instead of link  */}
          Save
        </button> {/* in this button , we should save before leaving so i used navigate here  */}

      </div>

    
    </div>
  )
}

export default Journal;