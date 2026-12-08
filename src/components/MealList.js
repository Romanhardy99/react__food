import Meal from './Meal';

function MealList(props) {
    // console.log("MealList");
    return (
        <div className="category-list">
            {
                props.meals.map
                (
                    meal =>
                    {
                        <Meal key={meal.idMeal} {...meal} />
                    }
                )
            }
        </div>
    )
}
export default MealList;