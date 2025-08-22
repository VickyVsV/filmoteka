import styled from "styled-components";

export const ListGrid = styled.ul`
  @media (min-width: 1200px) {
    /* width: 1200px; */
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 24px;
    padding: 0;
    list-style: none;
    margin-top: 32px;
  }
`;
