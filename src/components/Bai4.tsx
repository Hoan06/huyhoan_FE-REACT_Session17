import React, { useState } from "react";

export default function Bai4() {
  const [show, setShow] = useState<boolean>(false);
  const handleClick = () => {
    setShow(!show);
  };
  return (
    <div>
      <button onClick={handleClick}>{show ? "Ẩn" : "Hiện"}</button>
      <p>{show ? "Tiêu đề văn bản" : ""}</p>
    </div>
  );
}
