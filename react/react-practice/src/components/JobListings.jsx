/*
JobListing.jsx (singular) displays one job card. It receives one job and shows its title, location, and other details.
JobListings.jsx (plural) displays the list of jobs. It uses .map() to create one <JobListing /> for each job.
*/


// an array from jobs.json
import jobs from "../jobs.json"  
import JobListing from "./JobListing"

const JobListings = () => {
  
  const recentJobs = jobs.slice(0, 3);  //jobs is the array, slice(0, 3) = get the first 3 jobs from the array. 

  return (
       
    <section className="bg-blue-50 px-4 py-10">
       {/* <!-- Browse Jobs -->  */}
      <div className="container-xl lg:container m-auto">
        <h2 className="text-3xl font-bold text-indigo-500 mb-6 text-center">
          Browse Jobs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {recentJobs.map((job) => (  //change from jobs to recent jobs so u only show recent 3
         <JobListing key={job.id} job={job} />  //!!passing the job object as a prop to JobListing component
         // BECAUSE MAP, MUST HAV EKEY, and KEY MUST BE UNIQUE VALUE
          ))}
        </div>
      </div>
    </section>
  )
}

export default JobListings