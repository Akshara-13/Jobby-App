import {Component} from 'react'

import Cookies from 'js-cookie'

import {MdStar} from 'react-icons/md'

import Loader from 'react-loader-spinner'

import {IoLocationSharp, IoBagCheckSharp} from 'react-icons/io5'

import SimilarJobs from '../SimilarJobDetails'

import Header from '../Header'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

const Skills = props => {
  const {details} = props
  const {imageUrl, name} = details
  return (
    <li className="skill-list-element">
      <img src={imageUrl} alt={name} className="skill-image" />
      <h1 className="job-details-heading skill-heading">{name}</h1>
    </li>
  )
}

class JobItemDetails extends Component {
  state = {
    jobDetails: {},
    similarJobDetails: [],
    isLoading: false,
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getDetails()
  }

  getDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/jobs/${id}`
    console.log(url)
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok === true) {
      const data = await response.json()
      const updatedJobData = {
        companyLogoUrl: data.job_details.company_logo_url,
        companyWebsiteUrl: data.job_details.company_website_url,
        employmentType: data.job_details.employment_type,
        id: data.job_details.id,
        jobDescription: data.job_details.job_description,
        lifeAtCompanyDescription: data.job_details.life_at_company.description,
        imageUrl: data.job_details.life_at_company.image_url,
        location: data.job_details.location,
        packagePerAnnum: data.job_details.package_per_annum,
        rating: data.job_details.rating,
        skills: data.job_details.skills.map(each => ({
          imageUrl: each.image_url,
          name: each.name,
        })),
        title: data.job_details.title,
      }
      const updatedSmilarJobData = data.similar_jobs.map(each => ({
        companyLogoUrl: each.company_logo_url,
        employmentType: each.employment_type,
        id: each.id,
        jobDescription: each.job_description,
        location: each.location,
        rating: each.rating,
        title: each.title,
      }))
      this.setState({
        jobDetails: updatedJobData,
        apiStatus: apiStatusConstants.success,
        similarJobDetails: updatedSmilarJobData,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onClickBtn = () => {
    this.setState({apiStatus: apiStatusConstants.inProgress}, this.getDetails)
  }

  isLoading = () => (
    <div className="job-loading-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  isSuccess = () => {
    const {jobDetails, similarJobDetails} = this.state
    return (
      <div className="container">
        <Header />
        <div className="success-container">
          <div className="job-details-card">
            <div className="job-info-card">
              <img
                src={jobDetails.companyLogoUrl}
                alt=" job details company logo"
                className="job-details-image"
              />
              <div>
                <h1 className="job-details-heading">{jobDetails.title}</h1>
                <div className="rating-details-card">
                  <MdStar
                    color="#fbbf24"
                    style={{height: '20px', width: 'auto'}}
                  />
                  <p className="job-details-list-paragraph ">
                    {jobDetails.rating}
                  </p>
                </div>
              </div>
            </div>
            <div className="job-details-card-info ">
              <div className="details-job-card">
                <div className="card">
                  <IoLocationSharp color="white" height="100%" />
                  <p className="job-details-list-paragraph">
                    {jobDetails.location}
                  </p>
                </div>
                <div className="card">
                  <IoBagCheckSharp color="white" height="100%" />
                  <p className="job-details-list-paragraph ">
                    {jobDetails.employmentType}
                  </p>
                </div>
              </div>
              <p
                className="job-details-list-paragraph"
                style={{fontWeight: 'bold'}}
              >
                {jobDetails.packagePerAnnum}
              </p>
            </div>
            <hr className="job-details-hr-line" />
            <div className="card" style={{width: '100%', height: '10vh'}}>
              <h1 className="job-details-heading heading-element">
                Description
              </h1>
              <a href={jobDetails.companyWebsiteUrl}>Visit</a>
            </div>
            <p className="job-details-list-paragraph paragraph-element">
              {jobDetails.jobDescription}
            </p>
            <h1 className="job-details-heading heading-element">Skills</h1>
            <ul className="skills-container">
              {jobDetails.skills.map(each => (
                <Skills details={each} key={each.name} />
              ))}
            </ul>
            <h1 className="job-details-heading heading-element">
              Life at Company
            </h1>
            <div className="description-card">
              <p className="job-details-list-paragraph paragraph">
                {jobDetails.lifeAtCompanyDescription}
              </p>
              <img
                src={jobDetails.imageUrl}
                alt="life at company"
                className="description-image"
              />
            </div>
          </div>
          <h1 className="job-details-heading heading-element">Similar Jobs</h1>
          <ul className="similar-job-conatiner">
            {similarJobDetails.map(each => (
              <SimilarJobs details={each} key={each.id} />
            ))}
          </ul>
        </div>
      </div>
    )
  }

  isFailure = () => (
    <div className="failure-container">
      <Header />
      <div className="failure-card">
        <img
          src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
          alt="failure view"
          className="failure-image"
        />
        <h1 className="job-details-heading"> Oops! Something Went Wrong </h1>
        <p className="job-details-list-paragraph" style={{textAlign: 'center'}}>
          {' '}
          We cannot seem to find the page you are looking for
        </p>
        <button onClick={this.onClickBtn} className="failure-btn">
          Retry
        </button>
      </div>
    </div>
  )

  apiStatus = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.isSuccess()
      case apiStatusConstants.failure:
        return this.isFailure()
      case apiStatusConstants.inProgress:
        return this.isLoading()
      default:
        return null
    }
  }

  render() {
    return <>{this.apiStatus()}</>
  }
}
export default JobItemDetails
