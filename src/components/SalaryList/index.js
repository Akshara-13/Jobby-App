import './index.css'

const Salary = props => {
  const {details, onClickSalary} = props
  const onClickRadio = () => {
    onClickSalary(details.salaryRangeId)
  }
  return (
    <li className="radio-list-ele">
      <input
        value={details.salaryRangeId}
        type="radio"
        id={details.salaryRangeId}
        onClick={onClickRadio}
        name="salary"
        className="radio"
      />
      <label htmlFor={details.salaryRangeId} className="radio-label">
        {details.label}
      </label>
    </li>
  )
}

const Salarylist = props => {
  const {details, onClickSalaryBtn} = props
  const onClickSalary = id => {
    onClickSalaryBtn(id)
  }
  return (
    <div>
      <h1 className="radio-heading">Salary Range</h1>
      <ul>
        {details.map(each => (
          <Salary
            details={each}
            key={each.salaryRangeId}
            onClickSalary={onClickSalary}
          />
        ))}
      </ul>
    </div>
  )
}
export default Salarylist
