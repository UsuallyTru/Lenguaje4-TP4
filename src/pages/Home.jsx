import { useRef, useState } from "react";
import "../App.css";

export default function Home() {
  const inputRef = useRef(null);
  const [previewSrc, setPreviewSrc] = useState("");
  const [infoText, setInfoText] = useState("");
  const [errorText, setErrorText] = useState("");

  function formatBytes(bytes) {
    const units = ["B", "KB", "MB", "GB"];
    let i = 0, n = bytes;
    while (n >= 1024 && i < units.length - 1) { n /= 1024; i++; }
    return `${n.toFixed(1)} ${units[i]}`;
  }

  function resetPreview() {
    setPreviewSrc("");
    setInfoText("");
    setErrorText("");
    if (inputRef.current) inputRef.current.value = "";
  }

  function isImageFile(file) {
    if (!file) return false;
    if (file.type && file.type.startsWith("image/")) return true;
    return /\.(png|jpe?g|gif|webp|bmp|svg)$/i.test(file.name);
  }

  function handleChange(e) {
    setErrorText("");
    const file = e.target.files?.[0];
    if (!file) { resetPreview(); return; }

    if (!isImageFile(file)) {
      resetPreview();
      setErrorText("El archivo debe ser una imagen válida (png, jpg, webp, etc.).");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setPreviewSrc(reader.result);
      setInfoText(`${file.name} — ${formatBytes(file.size)} — ${file.type || "tipo desconocido"}`);
    };
    reader.onerror = () => {
      resetPreview();
      setErrorText("No se pudo leer el archivo. Probá de nuevo.");
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="centered">
      <main className="card shell">
        <h1>Subir imagen y mostrarla</h1>
        <p>
          Elegí un archivo de imagen. El contenido se lee con la <b>File API</b> y se muestra abajo.
        </p>

        <div className="row">
          <label htmlFor="fileInput">Archivo:</label>
          <input
            id="fileInput"
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleChange}
          />
          <button className="btn" type="button" onClick={resetPreview}>
            Limpiar
          </button>
        </div>

        <p className="error" role="alert" aria-live="polite">
          {errorText}
        </p>

        <figure>
          {previewSrc && (
            <img
              src={previewSrc}
              alt="Vista previa de la imagen seleccionada"
              id="preview"
            />
          )}
          <figcaption>{infoText}</figcaption>
        </figure>
      </main>
    </div>
  );
}

