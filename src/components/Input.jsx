
import { useWeather } from "../context/Weather";

const Input = () => {
  const weather = useWeather();

  return (
    <input
      type="text"
      placeholder="Search here"
      onChange={(e) => weather.setSearchCity(e.target.value)}
    />
  );
};

export default Input;
