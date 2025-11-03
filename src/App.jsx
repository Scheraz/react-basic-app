import { useEffect, useState } from 'react'

const url = 'https://www.course-api.com/react-tours-project'

const App = () => {
  const [tours, setTour] = useState([])
  const [readMore, setReadMore] = useState(false)
  useEffect(() => {
    const fetchPlace = async () => {
      const res = await fetch(url)
      const data = await res.json()
      console.log(data)
      setTour(data)
    }
    fetchPlace()
  }, [])

  function handleClick(id) {
    const newTours = tours.filter((tour) => tour.id !== id)
    setTour(newTours)
  }

  return (
    <main>
      <section>
        <div className="title">
          <h2>Our Tours</h2>
          <div className="title-underline"></div>
        </div>
        <div className="tours">
          {tours.map((tour) => {
            const { id, name, info, image, price } = tour
            return (
              <article key={id} className="single-tour">
                <img src={image} alt={name} className="img" />
                <span className="tour-price">${price}</span>
                <div className="tour-info">
                  <h5>{name}</h5>
                  <p>
                    {readMore ? info : info.substring(0, 200)}
                    <button
                      className="info-btn"
                      onClick={() => setReadMore(!readMore)}
                    >
                      read more..
                    </button>
                  </p>
                  <button
                    className="delete-btn btn-block btn"
                    onClick={() => handleClick(id)}
                  >
                    {' '}
                    Not Interested
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </main>
  )
}
export default App
