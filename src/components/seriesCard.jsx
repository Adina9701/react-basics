export const SeriesCard = (props) => {
  return (
    <li key={props.curEl.id}>
      <div>
        <h3>{props.curEl.name}</h3>
        <h6>{props.curEl.genre[0]}</h6>
        <img src={props.curEl.img_url} alt={props.curEl.name} />
        <p>summary</p>
      </div>
    </li>
  );
};
