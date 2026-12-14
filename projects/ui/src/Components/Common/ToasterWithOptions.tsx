import { Toaster } from "react-hot-toast";

export const ToasterWithOptions = () => (
  <Toaster
    toastOptions={{
      duration: 3000,
      position: "bottom-right",
      // react-hot-toast styles its toasts with zero specificity, so the style
      // reset and the global text color would otherwise replace these.
      style: { padding: "8px 10px", color: "#363636", lineHeight: 1.3 },
    }}
  />
);
