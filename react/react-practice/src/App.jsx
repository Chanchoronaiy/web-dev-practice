import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import HomeCard from "./components/HomeCard"
import JobJistings from "./components/JobListings"
import ViewAllJobs from "./components/ViewAllJobs"

const App = () => {
  return (
    <>
    <Navbar /> {/*(delted the code and move to Navbar.jsx) */}
    <Hero /> {/*(delted the code and move to Hero.jsx)   for title and subtitle */}
    {/* <Hero title = "test Title" subtitle = "Test subtitle" /> IF we want to add the default here, else in Hero.jsx */}
    <HomeCard /> {/*(delted the code and move to HomeCard.jsx)   FOR the deva and employer card*/}
    <JobJistings />
    <ViewAllJobs /> {/*  FOR the view all jobs button*/}

    </>
  )
}

export default App