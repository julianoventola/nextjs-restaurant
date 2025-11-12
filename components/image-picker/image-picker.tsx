"use client"
import { type ChangeEvent, useRef, useState } from "react";
import classes from "./image-picker.module.css";
import Image from "next/image";

function ImagePicker({ label, name }: { label: string, name: string }) {
  const [pickImage, setPickImage] = useState<string | null>(null)
  const imageInputRef = useRef<HTMLInputElement | null>(null)

  function handlePickClick() {
    imageInputRef.current?.click()
  }

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = (event.target as HTMLInputElement).files
    if (file && !file[0] || !file) {
      setPickImage(null);
      return
    }

    if (file[0].size > 10240) {
      alert("image too big!")
      setPickImage(null);
      return
    }

    const fileReader = new FileReader()
    fileReader.onload = () => {
      setPickImage(fileReader.result as string)
    }
    fileReader.readAsDataURL(file[0])
  }
  return (
    <>
      <div className={classes.picker}>
        <label htmlFor={name}>{label}</label>
        <div className={classes.controls}>
          <div className={classes.preview}>
            {!pickImage && <p>No image picked yet.</p>}
            {pickImage && <Image src={pickImage!} alt="selected image" fill />}
          </div>
          <input required onChange={handleImageChange} ref={imageInputRef} className={classes.input} type="file" name={name} id={name} accept="image/png, image/jpeg" />
          <button onClick={handlePickClick} className={classes.button} type="button">Pick an Image</button>
        </div>
      </div>
    </>
  );
}

export default ImagePicker;