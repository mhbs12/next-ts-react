import Footer from "@/components/footer";
import Menu from "@/components/menu"
import User from "@/components/user"

const userName = "EU"
const Home = () => {
  return(
    <div>
      <User name={userName}><p>Teste do children</p></User>
      <Menu/><br />
      <h1>Ola</h1>
      <Footer />
    </div>
  )
};

export default Home