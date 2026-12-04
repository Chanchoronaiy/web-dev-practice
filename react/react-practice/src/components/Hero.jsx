
const Hero = ( {title = "Become a React Dev", subtitle = "Find the React jobs that fit your skills and lifestyle"} ) => {    
  // !!! pass in props (could also use props, then props.title and props.subtitle below, ^ is default).  DONT FORGET {}

  return (
    <section className="bg-indigo-700 py-20 mb-4">
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center"
      >
        <div className="text-center">
          <h1
            className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl"
          >
            {title} {  /* !! instead of hardcoding, put the title from props (props.title), but chnages according to parameter*/}
          </h1>
          <p className="my-4 text-xl text-white">
            {subtitle} {  /*  harcoding->props.subtitle -> subtitle only because parameter */ }
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero