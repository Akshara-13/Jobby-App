import './index.css'

const List = props => {
  const {details, onClickEmployment, value, isClicked} = props
  const onClickBtn = () => {
    onClickEmployment(details.employmentTypeId)
  }
  return (
    <li className="list-ele">
      <input
        type="checkbox"
        id={details.employmentTypeId}
        value={value}
        onClick={onClickBtn}
        className="checkbox"
      />
      <label htmlFor={details.employmentTypeId} className="label">
        {details.label}
      </label>
    </li>
  )
}

export default List
