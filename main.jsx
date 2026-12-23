import { React  } from "react";
import ReactDom from "react-dom/cleint";
import App from "./App";
import "index.css";

ReactDom.createRoot(document.getElementbyId("root")).render(
    <React.StrictMode>
        <App/>
    </React.StrictMode>
);