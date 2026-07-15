import React, { useEffect, useRef } from "react";

const ProductForm = ({ onSubmit, prefill }) => {
  const titleRef = useRef(null);
  const isEditMode = !!prefill;

  const handleSubmit = (e) => {
    e.preventDefault();

    const title = titleRef.current.value ?? "";
    console.log(title);
    onSubmit({ title });
  };

  useEffect(() => {
    if (prefill) titleRef.current.value = prefill.title;
  }, [prefill]);

  return (
    <form onSubmit={handleSubmit}>
      <input ref={titleRef} type="text" placeholder="Title" />

      <button type="submit">{isEditMode ? "Update" : "Create"}</button>
    </form>
  );
};

export default ProductForm;
