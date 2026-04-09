type Props = {
  rating: number;
}
const Rating = ({rating = 0}: Props) => {
  return (
    <div>
      <p>{rating.toFixed(1)}</p>
    </div>
  );
};

export default Rating;

// set a default value to props to prevent app crashing if rating is undefined.