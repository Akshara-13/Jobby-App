import './index.css'

import {MdStar} from 'react-icons/md'

import {IoLocationSharp, IoBagCheckSharp} from 'react-icons/io5'

const SimilarJobs = props => {
  const {details} = props
  return (
    <li className="similar-job-list-element">
      <div className="similar-job-info-card">
        <img
          src={details.companyLogoUrl}
          alt="similar job company logo"
          className="similar-job-details-image"
        />
        <div>
          <h1 className="similar-job-heading" style={{marginTop: '0px'}}>
            {details.title}
          </h1>
          <div className="similar-rating-card">
            <MdStar color="#fbbf24" style={{height: '20px', width: 'auto'}} />
            <p className="similar-job-paragraph">{details.rating}</p>
          </div>
        </div>
      </div>
      <h1 className="similar-job-heading">Description</h1>
      <p className="similar-job-paragraph similar-paragraph">
        {details.jobDescription}
      </p>
      <div className="similar-details-card">
        <div className="similar-card ">
          <IoLocationSharp color="white" height="100%" />
          <p className="similar-job-paragraph">{details.location}</p>
        </div>
        <div className="similar-card ">
          <IoBagCheckSharp color="white" height="100%" />
          <p className="similar-job-paragraph">{details.employmentType}</p>
        </div>
      </div>
    </li>
  )
}
export default SimilarJobs
