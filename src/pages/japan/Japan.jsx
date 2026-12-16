import JapanCuisine from "./JapanCuisine";
import JapanFestival from "./JapanFestival";
import JapanLandmark from "./JapanLandmark";
import JapanSeasons from "./JapanSeasons";
import JapanSummary from "./JapanSummary";
import "../../styles/japan/Japan.css";
import "../../styles/japan/Japan-responsive.css";

function Japan() {
  return (
    <div className="japan-page">
      <JapanSummary />

      <main className="japan-content">
        <JapanSeasons />
        <hr />
        <JapanLandmark />
        <hr />
        <JapanCuisine />
        <hr />
        <JapanFestival />
      </main>
    </div>
  );
}

export default Japan;
