import { ContainerWraper } from "./Container.styled";

type Props = {
  children: React.ReactNode;
}

export const Container = ({children}:Props) => {
  return (
    <ContainerWraper>
      {
        children
      }
    </ContainerWraper>
  );
};
