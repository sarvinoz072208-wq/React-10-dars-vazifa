import { Link } from "react-router-dom";

const products = [
  { id: 1, name: "iPhone 15", price: "$999", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9", },
  { id: 2, name: "MacBook", price: "$1499", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfc5GQ62ll_GDkauggynNfKwRCEc9stZcGdA&s"},
  { id: 3, name: "AirPods", price: "$199", img: "https://www.google.com/imgres?q=airpods%20&imgurl=https%3A%2F%2Fhips.hearstapps.com%2Fhmg-prod%2Fimages%2Fbest-airpods-2025-6915d88779446.jpg%3Fcrop%3D0.5xw%3A1xh%3Bcenter%2Ctop%26resize%3D640%3A*&imgrefurl=https%3A%2F%2Fwww.goodhousekeeping.com%2Fuk%2Fproduct-reviews%2Ftech%2Fg60925822%2Fbest-airpods%2F&docid=F3cPSJzc8K11TM&tbnid=I500vfOpXO65ZM&vet=12ahUKEwj1poqRg8GUAxVfSfEDHUT6AHYQnPAOegQIJxAB..i&w=640&h=640&hcb=2&ved=2ahUKEwj1poqRg8GUAxVfSfEDHUT6AHYQnPAOegQIJxAB" },
  { id: 4, name: "Apple Watch", price: "$399", img: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d"},
  { id: 5, name: "iPad", price: "$799", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0"},
  { id: 6, name: "Keyboard", price: "$99", img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae" },
];

const Products = () => {
  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
      {products.map((p) => (
        <div key={p.id} style={{ border: "1px solid gray", padding: "10px" }}>
          <img src={p.img} width="150" />
          <h3>{p.name}</h3>
          <p>{p.price}</p>

       <Link to={`/products/${p.id}`}>
      Batafsil
       </Link>
        </div>
      ))}
    </div>
  );
};

export default Products;