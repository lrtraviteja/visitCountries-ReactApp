import styled from 'styled-components'

export const VisitedCountryItem = styled.li`
  display: flex;
  flex-direction: column;
  width: 32%;
`

export const ItemBox = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 100%;
  margin-right: 15px;
  margin-bottom: 20px;
`
export const ThumbItem = styled.img`
  width: 95%;
`

export const NameBox = styled.div`
  display: flex;
  justify-content: space-between;
  background-color: #1f1f2f;
  min-width: 95%;
  padding: 10px;
`
export const NameOfItem = styled.p`
  font-family: 'Roboto';
  color: #cbd5e1;
`
export const DeleteButton = styled.button`
  border-radius: 3px;
  width: 80px;
  height: 30px;
  background-color: transparent;
  font-family: 'Roboto';
  color: #cbd5e1;
  border: 1px solid #ffffff;
  margin-top: 10px;
  cursor: pointer;
`
