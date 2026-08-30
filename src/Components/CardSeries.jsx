import styles from './Netflix.module.css';


function CardSeries(props) {
  const {
    id,
    img_url,
    name,
    description,
    genre,
    cast,
    rating,
    watch_url,
  } = props.data;

  const ratingClass = rating >= 8.5 ? styles.super_hit : styles.average;
  

  return (
    <li key={id}>
      <div className= {styles.box}>
        <img src={img_url} alt={name} />

        <div className = {styles['card-content']}>
          <h2>{name}</h2>
          <h3>Ratings⭐ : <span className = {`${styles.rating} ${ratingClass}`}>{rating}</span></h3>
          <p>Summary: {description}</p>
          <p>Genre: {genre.join(", ")}</p>
          <p>Cast: {cast.join(", ")}</p>
          <a href={watch_url} target="_blank" rel="noopener noreferrer">
            <button className = {` ${styles.button} ${ratingClass}`}>Watch Now</button>
          </a>
        </div>
      </div>
    </li>
  );
}

export default CardSeries;