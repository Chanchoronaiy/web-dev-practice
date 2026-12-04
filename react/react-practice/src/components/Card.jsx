
const Card = ({children, bg = "bg-gray-100"}) => {
  return (
    <div className={`${bg} p-6 rounded-lg shadow-md`}>  {/*!!* bg is a prop, default is bg-gray-100, but can be changed in HomeCard.jsx */}
      {children}
    </div>
  )
}

export default Card