import { useEffect, useState } from "react";

export default function App() {
  const [status, setStatus] = useState("memeriksa...");

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => setStatus(data.database))
      .catch(() => setStatus("API tidak bisa dihubungi"));
  }, []);

  return <h1>Status database: {status}</h1>;
}