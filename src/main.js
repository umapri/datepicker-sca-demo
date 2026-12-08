// The whole app: one page with one date picker.
// Written with React.createElement (no JSX) so the project needs no build plugins,
// which keeps the dependency tree focused on the date picker.

import { createElement as h, useState } from "react";
import { createRoot } from "react-dom/client";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./styles.css";

function App() {
  const [date, setDate] = useState(new Date());

  return h(
    "main",
    { className: "card" },
    h("h1", null, "Pick a date"),
    h(DatePicker, {
      selected: date,
      onChange: setDate,
      inline: true,
    }),
    h(
      "p",
      { className: "result" },
      "You picked: ",
      h("strong", null, date ? date.toDateString() : "nothing yet")
    )
  );
}

createRoot(document.getElementById("root")).render(h(App));
