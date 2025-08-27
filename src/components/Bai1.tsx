import { useState } from "react";

export default function Bai1() {
  const [name, setName] = useState<string>("Nguyễn Văn A");
  return <div>{name}</div>;
}
