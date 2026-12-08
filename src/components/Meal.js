function Meal(props) {
    return (
        <div className="card">
            <img src={props.strMealThumb} alt={props.strMeal} />
            <h2>{props.strMeal }</h2>
        </div>
    )
}
export default Meal;