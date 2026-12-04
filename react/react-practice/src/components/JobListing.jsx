/*
JobListing.jsx (singular) displays one job card. It receives one job and shows its title, location, and other details.
JobListings.jsx (plural) displays the list of jobs. It uses .map() to create one <JobListing /> for each job.
*/

// for use state
import {useState} from "react";

const JobListing = ({ job }) => {

  const [showFullDescription, setShowFullDescription] = useState(false); // false DEFAULT set to true when user clicks button
  // ^^ 1st is the name of the STATE, second is name of FUNCTION to update the state. should be 'set' + name of state.

  let description = job.description //job that is being passed on for each one of these.
  if (!showFullDescription){
    description = description.substring(0, 90) + "..."; //if showFullDescription is false, then only show the first 90 + "..." 
  }

  return (
  <div className="bg-white rounded-xl shadow-md relative" key={job.id}>
      <div className="p-4">
        <div className="mb-6">
          <div className="text-gray-600 my-2">{job.type}</div> {/* !!REPLACED THE HARDCODED JOB TYPE W JOB.TYPE FROM JSON FILE */}
            <h3 className="text-xl font-bold">{job.title}</h3> {/* !!REPLACED HARDCODED JOB TITLE w JOB.TITLE FROM JSON */}
          </div>

          {/*---decription-----*/}
          <div className = 'mb-5'>
                            {/* changed the hardcodr to job.description from the json file */}
            {description}  {/* !!!REPLCAED job.description with description because now we USE STATE, and want the cutoff}*/}
          </div>
          {/*----------*/}

          {/*----button to revel full desc---*/}
          <button
            className="text-indigo-500 hover:text-indigo-600 mb-4"
            onClick={ () => setShowFullDescription( (prevState) => !prevState )} //!!!when user clicks button, set the state to the opposite of what it is now.
                      // !!if call set full description w/out ()=>, it will run immediately without even clicking on it, so RUN function by ()=>
          >
            {showFullDescription ? "Show Less" : "Read More"} {/* if showFullDescription true, TEXT "Show Less", else show "Read More" */}
          </button>
          {/*------------------*/}

          <h3 className = 'text-indigo-500 mb-2'>
          {job.salary} / Year </h3> 
          {/* !!!! look at json and see the fomrat */}

          <div className='border border-gray-100 mb-5' />
          <div className = 'flex flex-col lg:flex-row justify-between mb-4'>
            <div className = 'text-orange-700 mb-3'>
              <i className = 'fa-solid'
              fa-location-dot text-lg ></i>
              {job.location}
            </div>

            <a 
            href = {`/job/${job.id}`}  //*!!!this line /job/ means we are linking to the job detail page with the job's ID 
            className = 'h-[36px] bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-center text-sm'
            >
              Read More
              </a>
            </div>
          </div>
        </div>


  )
}

export default JobListing