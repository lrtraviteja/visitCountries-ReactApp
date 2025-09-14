import {
  VisitedCountryItem,
  ItemBox,
  ThumbItem,
  NameBox,
  NameOfItem,
  DeleteButton,
} from './styledComponents'

const CountryVisitItem = props => {
  const {details, remove} = props
  const {name, imageUrl} = details

  return (
    <VisitedCountryItem>
      <ItemBox>
        <ThumbItem src={imageUrl} alt="thumbnail" />
        <NameBox>
          <NameOfItem>{name}</NameOfItem>
          <DeleteButton onClick={remove}>Remove</DeleteButton>
        </NameBox>
      </ItemBox>
    </VisitedCountryItem>
  )
}

export default CountryVisitItem
