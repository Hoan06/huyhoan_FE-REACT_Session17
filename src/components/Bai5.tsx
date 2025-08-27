import React, { useState } from "react";

export default function Bai5() {
  const [value, setValue] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };
  return (
    <div>
      <input
        onChange={handleChange}
        type="text"
        placeholder="Nhập ở đây ...."
      />
      <p>{value}</p>
    </div>
  );
}
