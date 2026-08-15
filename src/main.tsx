// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";

// import App from "./App";
// import { CartProvider } from "@/context/CartContext";
// import "./index.css";

// createRoot(document.getElementById("root")!).render(
//   <StrictMode>
//     <BrowserRouter>
//       <CartProvider>
//         <App />
//       </CartProvider>
//     </BrowserRouter>
//   </StrictMode>,
// );


// import React from "react";
// import ReactDOM from "react-dom/client";

// import App from "./App";
// import QueryProvider from "./providers/QueryProvider";

// import "./index.css";

// ReactDOM.createRoot(
//   document.getElementById("root")!,
// ).render(
//   <React.StrictMode>
//     <QueryProvider>
//       <App />
//     </QueryProvider>
//   </React.StrictMode>,
// );










// import React from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";

// import App from "./App";
// import QueryProvider from "./providers/QueryProvider";

// import "./index.css";

// ReactDOM.createRoot(
//   document.getElementById("root")!,
// ).render(
//   <React.StrictMode>
//     <BrowserRouter>
//       <QueryProvider>
//         <App />
//       </QueryProvider>
//     </BrowserRouter>
//   </React.StrictMode>,
// );





import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import QueryProvider from "./providers/QueryProvider";
import { CartProvider } from "./context/CartContext";

import "./index.css";

ReactDOM.createRoot(
  document.getElementById("root")!,
).render(
  <React.StrictMode>
    <BrowserRouter>
      <QueryProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </QueryProvider>
    </BrowserRouter>
  </React.StrictMode>,
);