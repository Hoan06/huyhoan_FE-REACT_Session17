import React, { useState } from "react";

export default function Bai7() {
  const [city, setCity] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCity(e.target.value);
  };
  return (
    <div>
      <p>Thành phố : {city}</p>
      <select value={city} onChange={handleChange} name="" id="">
        <option value="">Chọn thành phố</option>
        <option value="Hà nội">Hà nội</option>
        <option value="HCM">HCM</option>
        <option value="Thanh hóa">Thanh hóa</option>
        <option value="Hà tây">Hà tây</option>
      </select>
    </div>
  );
}
