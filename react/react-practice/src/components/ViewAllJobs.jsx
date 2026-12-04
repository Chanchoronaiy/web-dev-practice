

const ViewAllJobs = () => {
  return (
      <section className="m-auto max-w-lg my-10 px-6">
        <a
          // changes the browser address to /jobs, LATER use that address for a SEPERATE React page
          href="/jobs" 
          className="block bg-black text-white text-center py-4 px-6 rounded-xl hover:bg-gray-700"
          >View All Jobs</a
        >
    </section>
  )
}

export default ViewAllJobs