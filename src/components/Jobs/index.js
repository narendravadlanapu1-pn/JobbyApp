import { Component } from 'react'
import { BsSearch } from 'react-icons/bs'
import Cookies from 'js-cookie'
import { ThreeDots } from 'react-loader-spinner'
import { Link } from 'react-router-dom'
import Header from '../Header'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class JobsRoute extends Component {
  state = {
    jobsList: [],
    searchInput: '',
    employmentTypes: [],
    salaryRange: '',
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getJobsData()
  }

  getJobsData = async () => {
    this.setState({ apiStatus: apiStatusConstants.inProgress })
    const { employmentTypes, salaryRange, searchInput } = this.state
    const jwtToken = Cookies.get('jwt_token')

    const employmentTypeQuery = employmentTypes.join(',')
    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentTypeQuery}&minimum_package=${salaryRange}&search=${searchInput}`

    const options = {
      method: 'GET',
      headers: { Authorization: `Bearer ${jwtToken}` },
    }

    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const data = await response.json()
      const updatedJobs = data.jobs.map(each => ({
        id: each.id,
        title: each.title,
        companyLogoUrl: each.company_logo_url,
        employmentType: each.employment_type,
        location: each.location,
        packagePerAnnum: each.package_per_annum,
        rating: each.rating,
        jobDescription: each.job_description,
      }))
      this.setState({
        jobsList: updatedJobs,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({ apiStatus: apiStatusConstants.failure })
    }
  }

  onChangeSearchInput = event => {
    this.setState({ searchInput: event.target.value })
  }

  onClickSearch = () => {
    this.getJobsData()
  }

  onKeyDownSearch = event => {
    if (event.key === 'Enter') {
      this.getJobsData()
    }
  }

  onSelectEmploymentType = event => {
    const { employmentTypes } = this.state
    const { value, checked } = event.target

    if (checked) {
      this.setState(
        { employmentTypes: [...employmentTypes, value] },
        this.getJobsData
      )
    } else {
      const updated = employmentTypes.filter(each => each !== value)
      this.setState({ employmentTypes: updated }, this.getJobsData)
    }
  }

  onSelectSalary = event => {
    this.setState({ salaryRange: event.target.value }, this.getJobsData)
  }

  renderJobCard = job => (
    <Link to={`/jobs/${job.id}`} className="job-link" key={job.id}>
      <li className="job-card">
        <div className="job-header">
          <img
            src={job.companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />
          <div>
            <h3 className="job-title">{job.title}</h3>
            <p>⭐ {job.rating}</p>
          </div>
        </div>

        <div className="job-info">
          <p>{job.location}</p>
          <p>{job.employmentType}</p>
          <p>{job.packagePerAnnum}</p>
        </div>

        <hr />
        <p className="job-description">{job.jobDescription}</p>
      </li>
    </Link>
  )

  renderJobsList = () => {
    const { jobsList } = this.state
    if (jobsList.length === 0) {
      return (
        <div className="no-jobs">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
            className="no-jobs-img"
          />
          <h1>No Jobs Found</h1>
          <p>We could not find any jobs. Try other filters.</p>
        </div>
      )
    }
    return <ul className="job-list">{jobsList.map(this.renderJobCard)}</ul>
  }

  renderFailureView = () => (
    <div className="failure-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-img"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for.</p>
      <button type="button" onClick={this.getJobsData}>
        Retry
      </button>
    </div>
  )

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <ThreeDots height="50" width="50" color="#ffffff" ariaLabel="loading" />
    </div>
  )

  renderContent = () => {
    const { apiStatus } = this.state
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      case apiStatusConstants.success:
        return this.renderJobsList()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    const { searchInput } = this.state

    return (
      <>
        <Header />
        <div className="jobs-container">
          {/* LEFT FILTER SECTION */}
          <div className="profile-section">
            <div className="profile-card">
              <img
                src="https://assets.ccbp.in/frontend/react-js/profile-img.png"
                alt="profile"
                className="profile-logo"
              />
              <h1 className="name">Rahul Attuluri</h1>
              <p className="details">
                Lead Software Developer and AI-ML Expert
              </p>
            </div>

            <hr className="line" />

            <h1 className="filter-title">Type of Employment</h1>
            <div className="checkbox-group">
              {['FULLTIME', 'PARTTIME', 'FREELANCE', 'INTERNSHIP'].map(type => (
                <label key={type}>
                  <input
                    type="checkbox"
                    value={type}
                    onChange={this.onSelectEmploymentType}
                  />{' '}
                  {type}
                </label>
              ))}
            </div>

            <hr className="line" />

            <h1 className="filter-title">Salary Range</h1>
            {[1000000, 2000000, 3000000, 4000000].map(value => (
              <label key={value}>
                <input
                  type="radio"
                  name="salaryRange"
                  value={value}
                  onChange={this.onSelectSalary}
                />{' '}
                {value / 100000} LPA and above
              </label>
            ))}
          </div>

          {/* RIGHT JOBS SECTION */}
          <div className="job-section">
            <div className="search-container">
              <input
                type="search"
                placeholder="Search for jobs"
                className="search-box"
                onChange={this.onChangeSearchInput}
                onKeyDown={this.onKeyDownSearch}
                value={searchInput}
              />
              <button
                type="button"
                className="search-btn"
                data-testid="searchButton"
                onClick={this.onClickSearch}
              >
                <BsSearch />
              </button>
            </div>

            {this.renderContent()}
          </div>
        </div>
      </>
    )
  }
}

export default JobsRoute
