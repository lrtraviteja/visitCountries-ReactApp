import {ListItem, CountryName, VisitPara, VisitButton} from './styledComponents'

const CountryListItem = props => {
  const {details, visit} = props
  const {isVisited, name} = details

  return (
    <ListItem>
      <CountryName>{name}</CountryName>
      {isVisited ? (
        <VisitPara>Visited</VisitPara>
      ) : (
        <VisitButton onClick={visit}>Visit</VisitButton>
      )}
    </ListItem>
  )
}

export default CountryListItem
