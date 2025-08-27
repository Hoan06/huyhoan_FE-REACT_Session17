import React, { useState } from "react";

export default function Bai3() {
  const [color, setColor] = useState<string>("black");

  const handleChange = () => {
    setColor("red");
  };
  return (
    <div>
      <h1 style={{ color: color }}>Tiêu đề văn bản</h1>
      <button onClick={handleChange}>Thay đổi màu</button>
    </div>
  );
}
