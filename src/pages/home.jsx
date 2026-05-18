import { Link } from "react-router-dom";

const Home = () => {
    return (
       <><div
       style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%"
       }}>
        <h1 style={{textAlign: "center", color: "#bc52b8"}}>Zamonaviy savdo platformasiga <br />
            xush kelibsiz</h1>
        <p style={{textAlign: "center", fontSize: "20px",color: "gray"}}>Eng yaxshi mahsulotlarni eng yaxshi narxlarda toping. React Router <br /> 
        DOM bilan qurilgan tezkor va qulay tajriba.</p>
        <Link to="/products" style={{
          marginTop: "20px",
          padding: "15px 30px",
          backgroundColor: "blue",
          color: "#fff",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer"
        }}>Mahsulotlarni ko'rish</Link>

      <div style={{
        display: "flex",
        gap: "70px",
         marginTop: "50px",
        }}>
         <div style={{border: "1px solid #ddd", padding: "20px", borderRadius: "10px", width: "250px"}}>
         <h2>Mahsulotlar</h2>
       <p>Bizning keng assortimentimizdan <br /> o'zingizga mosini toping.</p>
       <Link to="/products" style={{
          marginTop: "20px",
          padding: "10px 25px",
          color:"blue",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer"
        }}>Ko'rish</Link> 
        </div>

            <div style={{border: "1px solid #ddd", padding: "20px", borderRadius: "10px", width: "250px"}}>
            <h2>Biz haqimizda</h2>
            <p>Jamoamiz va kompaniyamiz tarixi haqida <br /> bilib oling.</p>
       <Link to="/about" style={{
          marginTop: "20px",
          padding: "10px 25px",
          color: "blue",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer"
        }}> Batafsil</Link> 
         </div>
        

        
        <div style={{border: "1px solid #ddd", padding: "20px", borderRadius: "10px", width: "250px"}}>
         <h2>Aloqa</h2>
           <p>Savollaringiz bormi? Biz bilan bog'laning, <br /> javob beramiz.
          </p>
       <Link to="/contact" style={{
          marginTop: "20px",
          padding: "10px 25px",
          color: "blue",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer"
        }}>Batafsil</Link>    
        </div>
        </div>
       </div>
       </>
    )
}
export default Home;