import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import Cookies from 'js-cookie'
import {ThreeDots} from 'react-loader-spinner'
import './index.css'

const JobDetails = () => {
  const {id} = useParams()
  const [job, setJob] = useState(null)
  const [similarJobs, setSimilarJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    getJobDetails()
    // eslint-disable-next-line
  }, [])

  const getJobDetails = async () => {
    setLoading(true)
    setError(false)
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/jobs/${id}`

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok) {
      const updatedJob = {
        id: data.job_details.id,
        title: data.job_details.title,
        rating: data.job_details.rating,
        companyLogoUrl: data.job_details.company_logo_url,
        employmentType: data.job_details.employment_type,
        jobDescription: data.job_details.job_description,
        location: data.job_details.location,
        packagePerAnnum: data.job_details.package_per_annum,
        lifeAtCompany: data.job_details.life_at_company,
        skills: data.job_details.skills,
      }

      const updatedSimilar = data.similar_jobs.map(each => ({
        id: each.id,
        title: each.title,
        rating: each.rating,
        companyLogoUrl: each.company_logo_url,
        employmentType: each.employment_type,
        jobDescription: each.job_description,
        location: each.location,
      }))

      setJob(updatedJob)
      setSimilarJobs(updatedSimilar)
      setLoading(false)
    } else {
      setError(true)
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="loader-container" data-testid="loader">
        <ThreeDots height="50" width="50" color="#ffffff" ariaLabel="three-dots-loading" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="failure-view">
        <img
          src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
          alt="failure view"
          className="failure-img"
        />
        <h1>Oops! Something Went Wrong</h1>
        <button type="button" onClick={getJobDetails} className="retry-btn">
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="job-details-page">
      <div className="job-details-card">
        <div className="job-header">
          <img src={job.companyLogoUrl} alt="company logo" className="company-logo" />
          <div>
            <h1 className="job-title">{job.title}</h1>
            <p>⭐ {job.rating}</p>
          </div>
        </div>

        <div className="job-meta">
          <p>{job.location}</p>
          <p>{job.employmentType}</p>
          <p className="package">{job.packagePerAnnum}</p>
        </div>

        <hr className="line" />

        <div className="description-section">
          <h1>Description</h1>
          <p>{job.jobDescription}</p>
        </div>

        <div className="skills-section">
          <h1>Skills</h1>
          <ul className="skills-list">
            {job.skills.map(each => (
              <li key={each.name} className="skill-item">
                <img src={each.image_url} alt={each.name} className="skill-icon" />
                <p>{each.name}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="life-section">
          <h1>Life at Company</h1>
          <div className="life-content">
            <p>{job.lifeAtCompany.description}</p>
            <img
              src={job.lifeAtCompany.image_url}
              alt="life at company"
              className="life-img"
            />
          </div>
        </div>
      </div>

      <h1>Similar Jobs</h1>
      <ul className="similar-jobs">
        {similarJobs.map(each => (
          <li key={each.id} className="similar-job-card">
            <img
              src={each.companyLogoUrl}
              alt="similar job company logo"
              className="company-logo"
            />
            <h1>{each.title}</h1>
            <p>⭐ {each.rating}</p>
            <p>{each.location}</p>
            <p>{each.employmentType}</p>
            <p>{each.jobDescription}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default JobDetails
