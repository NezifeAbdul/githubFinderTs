
import { useState } from "react";
import { LuUserRoundPlus } from "react-icons/lu";
import Swal from "sweetalert2";
type SendKeyboardProps = {
  sendKeyboard: (value: string) => void;
}
const Search = ({ sendKeyboard }: SendKeyboardProps) => {
 const [keyboard, setKeyboard] = useState<string>("");


   const formSubmited = (e:React.FormEvent<HTMLFormElement>) => {
     e.preventDefault();
     const value = keyboard.replace(/\s+/g, '').trim().toLowerCase();
 
     if (!value) {
       Swal.fire({ title: "Please fill input!", icon: "warning" });
       return;
     }
     sendKeyboard(value);
     setKeyboard("");
   }
 
   return (
     <div className='search-con'>
       <form onSubmit={formSubmited} className="d-flex">
         <input
           type="text"
           value={keyboard}
           onChange={e => setKeyboard(e.target.value)}
           className="form-control me-2"
           placeholder="Enter username"
         />
         <button type="submit" className="btn btn-dark">
 
           <LuUserRoundPlus size={24} />
         </button>
       </form>
     </div>
   );
}

export default Search