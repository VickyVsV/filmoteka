import { Footer } from "../Footer/Footer";
import { Header } from "../Header/Header";
import { Container } from "../Container/Container";
import { Outlet } from "react-router-dom";

export const Layout = () => {
  return (
    <>
      <Header />
      <Container>
        <Outlet />
      </Container>
      <Footer />
    </>
  );
};
