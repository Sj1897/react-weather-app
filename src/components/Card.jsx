import { useWeather } from "../context/Weather";

const Card = () => {
  const { data } = useWeather();

  if (!data) return <p>Search for a city</p>;

  return (
    <div className="card">
      <img src={data.current.condition.icon} alt="weather icon" />
      <h2>{data.current.temp_c} °C</h2>
      <h4>
        {data.location.name}, {data.location.region},{" "}
        {data.location.country}
      </h4>
      <p>{data.current.condition.text}</p>
    </div>
  );
};

export default Card;
