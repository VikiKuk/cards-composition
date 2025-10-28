/* https://getbootstrap.com/docs/4.3/components/card/ */

export function Card({ imageSrc, imageAlt = "Image", children, className }) {

  return (
    <div className={`card ${className || ""}`} style={{ width: "18rem" }}>
      {imageSrc && <img src={imageSrc} className="card-img-top" alt={imageAlt} />}
      <div className="card-body">{children}</div>
    </div>
  );
}