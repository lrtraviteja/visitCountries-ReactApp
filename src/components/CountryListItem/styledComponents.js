import styled from 'styled-components'

export const ListItem = styled.li`
  height: 55px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #334155;
  margin: 0px;
  padding: 10px 40px;
`
export const CountryName = styled.p`
  font-family: 'Roboto';
  color: #f1f5f9;
`
export const VisitPara = styled.p`
  font-family: 'Roboto';
  color: #94a3b8;
  fontsize: 14px;
  padding: 8px;
  width: 80px;
  text-align: center;
`

export const VisitButton = styled.button`
  background-color: ${props => (props.isVisit ? 'transparent' : '#3b82f6')};
  color: ${props => (props.isVisit ? '#94a3b8' : '#ffffff')};
  font-family: 'Roboto';
  font-size: 14px;
  width: 80px;
  padding: 8px;
  border-radius: 5px;
  border: none;
  outline: none;
  cursor: pointer;
`
