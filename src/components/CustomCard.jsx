import seriesData from "../api/seriesData.json";
import { SeriesCard } from "./seriesCard";
export const CustomCard = () => {
  return (
    <>
      <ul>
        {seriesData.map((curEl) => {
          return <SeriesCard curEl={curEl} key={curEl.id} />;
        })}
      </ul>
    </>
  );
};
