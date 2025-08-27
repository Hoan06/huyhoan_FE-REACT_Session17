import React, { useState } from "react";

export default function Bai6() {
  const [text, setText] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };
  return (
    <div>
      <input type="text" onChange={handleChange} placeholder="Nhập ở đây" />
      <p>Số kí tự : {text.length}</p>
    </div>
  );
}
