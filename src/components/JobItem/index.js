import {Link} from 'react-router-dom'

import {MdStar} from 'react-icons/md'

import {IoLocationSharp, IoBagCheckSharp} from 'react-icons/io5'

import './index.css'

const JobItem = props => {
  const {details} = props
  return (
    <Link to={`/jobs/${details.id}`}>
      <li className="job-list">
        <div>
          <div className="job-logo-container">
            <img
              src={details.companyLogoUrl}
              alt="company logo"
              className="job-list-logo"
            />
            <div>
              <h1 className="job-heading">{details.title}</h1>
              <div className="rating-card">
                <MdStar
                  color="#fbbf24"
                  style={{height: '20px', width: 'auto'}}
                />
                <p className="job-list-paragraph">{details.rating}</p>
              </div>
            </div>
          </div>
          <div className="job-info">
            <div className="details-card">
              <div className="location-card">
                <IoLocationSharp color="white" height="100%" />
                <p className="job-list-paragraph paragraph-info">
                  {details.location}
                </p>
              </div>
              <div className="employmenttype-card">
                <IoBagCheckSharp color="white" height="100%" />
                <p className="job-list-paragraph paragraph-info">
                  {details.employmentType}
                </p>
              </div>
            </div>
            <p className="job-list-paragraph" style={{fontWeight: 'bold'}}>
              {details.packagePerAnnum}
            </p>
          </div>
          <hr className="job-hr-line" />
          <h1 className="job-heading">Description</h1>
          <p className="job-list-paragraph paragraph">
            {details.jobDescription}
          </p>
        </div>
      </li>
    </Link>
  )
}
export default JobItem
