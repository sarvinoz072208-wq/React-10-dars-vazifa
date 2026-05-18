import { useParams, useNavigate } from "react-router-dom";

const products = [
  { id: 1, name: "iPhone 15", price: "$999", desc: "Apple phone",detail: "Sony brendining eng yangi flagman quloqchin modeli. Industriya yetakchisi sifatidagi shovqindan himoyalovchi texnologiya, 30 soatlik batareya ishlash muddati va kristall toza ovoz sifati.", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"},
  { id: 2, name: "MacBook", price: "$1499", desc: "Apple laptop", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfc5GQ62ll_GDkauggynNfKwRCEc9stZcGdA&s" },
  { id: 3, name: "AirPods", price: "$199", desc: "Wireless earbuds", img: "https://www.google.com/imgres?q=airpods%20&imgurl=https%3A%2F%2Fhips.hearstapps.com%2Fhmg-prod%2Fimages%2Fbest-airpods-2025-6915d88779446.jpg%3Fcrop%3D0.5xw%3A1xh%3Bcenter%2Ctop%26resize%3D640%3A*&imgrefurl=https%3A%2F%2Fwww.goodhousekeeping.com%2Fuk%2Fproduct-reviews%2Ftech%2Fg60925822%2Fbest-airpods%2F&docid=F3cPSJzc8K11TM&tbnid=I500vfOpXO65ZM&vet=12ahUKEwj1poqRg8GUAxVfSfEDHUT6AHYQnPAOegQIJxAB..i&w=640&h=640&hcb=2&ved=2ahUKEwj1poqRg8GUAxVfSfEDHUT6AHYQnPAOegQIJxAB" },
  { id: 4, name: "Apple Watch", price: "$399", desc: "Smart watch", img: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d" },
  { id: 5, name: "iPad", price: "$799", desc: "Tablet device", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0" },
  { id: 6, name: "Keyboard", price: "$99", desc: "Mechanical keyboard", img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae" },
];

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === Number(id));

  if (!product) return <h2>Mahsulot topilmadi</h2>;

  return (
    <>   
     <div style={{ padding: "20px" }}>
      <div style={{ display: "flex", gap: "30px", alignItems: "flex-start" }}>
        <img
          src={product.img}
          width="300"
          style={{ borderRadius: "10px" }} />

        <div>
          <h1 style={{ fontSize: "48px", fontWeight: "bold" }}>
            {product.name}
          </h1>

          <p style={{ fontSize: "36px", fontWeight: "bold", color: "blue" }}>
            {product.price}
          </p>

          <p style={{ fontSize: "28px", color: "black", fontWeight: "bold" }}>
            {product.desc}
          </p>

          <p style={{ fontSize: "20px", color: "gray" }}>
            {product.detail}
          </p>
          <div style={{ marginTop: "30px" }}>
  <h2 style={{ fontSize: "28px", marginBottom: "15px" }}>
    Texnik xususiyatlar
  </h2>

  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
    
    <div>
      <strong>Brend:</strong> Sony
    </div>

    <div>
      <strong>Batareya:</strong> 30 soat
    </div>

    <div>
      <strong>Ulanish:</strong> Bluetooth 5.2
    </div>

    <div>
      <strong>Og'irligi:</strong> 250 g
    </div>

  </div>
</div>
        </div>

      </div>

    </div>


       <div style={{ marginTop: "20px", display: "flex", gap: "15px", justifyContent: "center" }}>

      <button
       onClick={() => alert("Savatga qo'shildi")}
       style={{
       padding: "10px 20px",
       background: "green",
       color: "white",
       border: "none",
       borderRadius: "8px",
       cursor: "pointer"
       }} >
        🛒 Savatga qo'shish
       </button>

       <button
        onClick={() => navigate("/products")}
       style={{
       padding: "10px 20px",
       background: "gray",
       color: "white",
       border: "none",
       borderRadius: "8px",
       cursor: "pointer"
      }} >
      ⬅ Orqaga qaytish    
      </button>
        </div>
    </>
  );
};

export default ProductDetail;