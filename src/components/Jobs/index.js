import {Component} from 'react'

import Cookies from 'js-cookie'

import {BsSearch} from 'react-icons/bs'

import Loader from 'react-loader-spinner'

import Header from '../Header'

import JobItem from '../JobItem'

import List from '../QueryList'

import Salarylist from '../SalaryList'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const emplyment = []

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

class Jobs extends Component {
  state = {
    searchValue: '',
    profileDetails: [],
    jobsList: [],
    search: '',
    isProfileAvailabel: true,
    employmentTypeValue: '',
    salaryValue: '',
    apiStatus: apiStatusConstants.initial,
    selected: false,
  }

  componentDidMount() {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    this.getProfile()
    this.getList()
  }

  getList = async () => {
    const {search, employmentTypeValue, salaryValue} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/jobs?search=${search}&employment_type=${employmentTypeValue}&minimum_package=${salaryValue}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    if (response.ok === true) {
      const data = await response.json()
      const updatedData = data.jobs.map(each => ({
        companyLogoUrl: each.company_logo_url,
        employmentType: each.employment_type,
        id: each.id,
        jobDescription: each.job_description,
        location: each.location,
        packagePerAnnum: each.package_per_annum,
        rating: each.rating,
        title: each.title,
      }))
      this.setState({
        jobsList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onChangeSearch = event => {
    this.setState({search: event.target.value})
  }

  onClickSearchBtn = () => {
    this.getList()
  }

  getProfile = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/profile'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      const updatedData = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }
      this.setState({profileDetails: updatedData})
    } else {
      this.setState({isProfileAvailabel: false})
    }
  }

  onClickEmployment = id => {
    const {employmentTypeValue} = this.state
    if (employmentTypeValue.length === 0) {
      emplyment.push(id)
      this.setState({employmentTypeValue: id}, this.getList)
    } else {
      const isSelected = emplyment.includes(id)
      console.log(isSelected, employmentTypeValue)
      if (isSelected === false) {
        this.setState(
          prevState => ({
            employmentTypeValue: [prevState.employmentTypeValue, id],
          }),
          this.getList,
        )
      } else {
        console.log('hi')
        const updatedList = emplyment.filter(each => each !== id)
        this.setState({employmentTypeValue: updatedList}, this.getList)
      }
    }
  }

  onSuccess = () => {
    const {jobsList} = this.state
    if (jobsList.length === 0) {
      return (
        <div className="no-jobs-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
            className="no-jobs-image"
          />
          <h1 className="heading">No Jobs Found</h1>
          <p className="para">We could not find any jobs. Try other filters.</p>
        </div>
      )
    }
    return (
      <ul className="jobs-list-container">
        {jobsList.map(each => (
          <JobItem details={each} key={each.id} />
        ))}
      </ul>
    )
  }

  onClickListRetryBnt = () => {
    this.getList()
  }

  onLoading = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  onFailure = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1> Oops! Something Went Wrong </h1>
      <p> We cannot seem to find the page you are looking for</p>
      <button type="button" onClick={this.onClickListRetryBnt}>
        Retry
      </button>
    </div>
  )

  onClickRetryBtn = () => {
    this.getProfile()
  }

  apiResult = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.onSuccess()
      case apiStatusConstants.failure:
        return this.onFailure()
      case apiStatusConstants.inProgress:
        return this.onLoading()
      default:
        return null
    }
  }

  onClickSalaryBtn = id => {
    this.setState({salaryValue: id}, this.getList)
  }

  profile = () => {
    const {isProfileAvailabel, profileDetails} = this.state
    return (
      <>
        {isProfileAvailabel === true ? (
          <div className="profile-card">
            <img
              src="https://assets.ccbp.in/frontend/react-js/male-avatar-img.png"
              alt="profile"
              className="profile-img"
            />
            <h1 className="profile-heading">{profileDetails.name}</h1>
            <p className="profile-paragraph">{profileDetails.shortBio}</p>
          </div>
        ) : (
          <button type="button" onClick={this.onClickRetryBtn}>
            Retry
          </button>
        )}
      </>
    )
  }

  render() {
    const {
      profileDetails,
      search,
      isProfileAvailabel,
      employmentTypeValue,
    } = this.state
    return (
      <>
        <div className="container-large">
          <Header />
          <div className="jobs-container">
            <div className="input-sm-container">
              <input
                type="search"
                value={search}
                onChange={this.onChangeSearch}
                className="input-element"
                placeholder="Search"
              />
              <button
                data-testid="searchButton"
                type="button"
                onClick={this.onClickSearchBtn}
                className="search-button"
              >
                <BsSearch color="white" />
              </button>
            </div>
            <div className="profile-container">
              {this.profile()}
              <hr className="horizontal-line" />
              <div className="select-card">
                <h1 className="checkbox-heading">Type of Employment</h1>
                <ul className="home-list-container">
                  {employmentTypesList.map(each => (
                    <List
                      details={each}
                      key={each.employmentTypeId}
                      value={each.employmentTypeId}
                      onClickEmployment={this.onClickEmployment}
                    />
                  ))}
                </ul>
              </div>
              <hr className="horizontal-line" />
              <div className="select-card">
                <Salarylist
                  details={salaryRangesList}
                  onClickSalaryBtn={this.onClickSalaryBtn}
                />
              </div>
            </div>
            <div className="jobs-card">
              <div className="input-lg-container">
                <input
                  type="search"
                  value={search}
                  onChange={this.onChangeSearch}
                  className="input-element"
                  placeholder="Search"
                />
                <button
                  data-testid="searchButton"
                  type="button"
                  onClick={this.onClickSearchBtn}
                  className="search-button"
                >
                  <BsSearch color="white" />
                </button>
              </div>
              {this.apiResult()}
            </div>
          </div>
        </div>
      </>
    )
  }
}
export default Jobs
