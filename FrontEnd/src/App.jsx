import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <form
          action="http://localhost:8000/api/uploadfile"
          method="post"
          enctype="multipart/form-data"
        >
          <input type="file" name="avatar" />
          <input type="submit" value="submit" />
        </form>
      </div>
    </>
  );
}

export default App;
