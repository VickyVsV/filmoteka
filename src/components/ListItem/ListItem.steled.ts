import styled from "styled-components";

export const ListItemGrid = styled.li`
  @media (min-width: 1200px) {
    color: ${(props)=>props.theme.colors.colorBg};
    background-color: var(--color-surface);
    border-radius: var(--radius);
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    transition: background-color var(--transition-fast);
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.4);

    :hover {
      background-color: var(--color-hover);
    }
  }
`; 

export const ListItemPoster = styled.img`
  @media (min-width: 1200px) {
    width: 100%;
    height: auto;
    object-fit: cover;
  }
`;

export const ListItemInfo = styled.div`
  @media (min-width: 1200px) {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
`;

export const ListItemTitle = styled.h2`
  @media (min-width: 1200px) {
    font-size: 16px;
    font-weight: 600;
    color: var(--color-text-primary);
    margin: 0;
    line-height: 1.3;
    height: 2.6em; 
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

export const ListItemRating = styled.p`
  @media (min-width: 1200px) {
    font-size: 0.9rem;
    color: var(--color-rating);
    font-weight: bold;
  }
`;



/* export const ListItemGrid = styled.li`
  @media (min-width: 1200px) {
    background-color: ${({ theme }) => theme.colors.colorSurface};
    border-radius: ${({ theme }) => theme.radius};
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    transition: background-color ${({ theme }) => theme.colorBg};
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.4);

    :hover {
      background-color: ${({ theme }) => theme.colors.colorHover};
    }
  }
`; */

